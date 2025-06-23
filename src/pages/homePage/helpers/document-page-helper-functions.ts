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
    ? documents.filter((d) => d.isApproved === APPROVED_DOCUMENT)
    : documents.filter((d) => d.isApproved === NOT_APPROVED_DOCUMENT);
};

export { getFilteredDocuments };
