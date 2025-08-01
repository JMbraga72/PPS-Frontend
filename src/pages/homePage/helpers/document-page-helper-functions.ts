import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../../models/DocumentApprove";
import DocumentData from "../../../models/DocumentData";
import { DocumentFilters } from "../../../models/DocumentFilters";

const getFilteredDocuments = (
  documents: DocumentData[],
  currentFilter: DocumentFilters,
): DocumentData[] => {
  if (currentFilter === DocumentFilters.All) {
    return documents;
  }

  return currentFilter === DocumentFilters.APPROVED
    ? documents.filter((d) => d.status === APPROVED_DOCUMENT)
    : documents.filter((d) => d.status === NOT_APPROVED_DOCUMENT || !d.status);
};

const getFormattedTimestamp = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

export { getFilteredDocuments, getFormattedTimestamp };
