import { ChangeEvent, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store/app.redux.store";
import CircularProgress from "@mui/material/CircularProgress";
import DocumentTable from "./DocumentTable";
import Pagination from "@mui/material/Pagination";
import DocumentData from "../../../models/DocumentData";
import { DocumentFilters } from "../../../models/DocumentFilters";

const MAX_DOCUMENTS_PER_PAGE = 10;

interface DocumentsDataProps {
  documents: DocumentData[];
  currentFilter: DocumentFilters;
}

const DocumentsData = ({ documents, currentFilter }: DocumentsDataProps) => {
  const { documentsState, setupApi } = useSelector((state: RootState) => ({
    documentsState: state.documents,
    setupApi: state.setupApi,
  }));

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const nrOfPages = Math.max(1, Math.ceil(documents.length / MAX_DOCUMENTS_PER_PAGE));

  useEffect(() => {
    setLoading(setupApi.loading || documentsState.loading);
  }, [setupApi.loading, documentsState.loading]);

  const onPageChange = (_: ChangeEvent<any>, page: number) => {
    setPage(page);
  };

  const start = (page - 1) * MAX_DOCUMENTS_PER_PAGE;
  const end = start + MAX_DOCUMENTS_PER_PAGE;
  const pageDocuments = documents.slice(start, end);

  return (
    <>
      {loading && (
        <div className="m-8 flex justify-center">
          <CircularProgress color="success" />
        </div>
      )}

      {!loading && documents && (
        <DocumentTable
          documents={documents} // Pass full array
          currentFilter={currentFilter}
          pageDocuments={pageDocuments} // Pass current page docs
        />
      )}

      <Pagination
        className="self-center"
        count={nrOfPages}
        page={page}
        onChange={onPageChange}
        showFirstButton
        showLastButton
      />
    </>
  );
};

export default DocumentsData;
