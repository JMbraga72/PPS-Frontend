import { useEffect, useState } from "react";
import { DocumentFilters } from "../../../models/DocumentFilters";
import { getFilteredDocuments } from "../helpers/document-page-helper-functions";
import DocumentData from "../../../models/DocumentData";
import Checkbox from "../../../common/Checkbox";
import TableRow from "../../../common/TableRow";
import { useAppDispatch } from "../../../hooks";
import {
  updateDocument,
  updateDocuments,
} from "../../../redux/slices/documentsSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store/app.redux.store";

interface DocumentTableProps {
  documents: DocumentData[];
  currentFilter: DocumentFilters;
  pageDocuments: DocumentData[];
}

const DocumentTable = ({ documents, currentFilter, pageDocuments }: DocumentTableProps) => {
  const dispatch = useAppDispatch();

  const { documentsState, clientConfig, setupApi } = useSelector(
    (state: RootState) => ({
      documentsState: state.documents,
      clientConfig: state.clientConfig,
      setupApi: state.setupApi,
    }),
  );

  const filteredDocuments = getFilteredDocuments(documents, currentFilter);
  const [globalChecked, setGlobalChecked] = useState(false);
  
  // Checkbox is checked only if all items in the page are selected
  const allCheckedOnPage = pageDocuments.length > 0 && pageDocuments.every(doc => doc.isChecked);

  const onDataChange = (newData: DocumentData) => {
    dispatch(updateDocument(newData));
  };

  // Update isChecked for current page documents, keep others unchanged
  const onGlobalCheckedChange = () => {
    const newChecked = !allCheckedOnPage;
    setGlobalChecked(newChecked);
    // Update only the documents on the current page
    const updatedDocs: DocumentData[] = documents.map((doc) => {
      const pageDoc = pageDocuments.find(
        (pd: DocumentData) => pd.document_name === doc.document_name && pd.version === doc.version
      );
      if (pageDoc) {
        return { ...doc, isChecked: newChecked };
      }
      return doc;
    });
    dispatch(updateDocuments(updatedDocs));
  };

  return (
    <div className="my-2">
      <div className="overflow-x-auto border border-[#DCDCDC] md:overflow-x-hidden md:rounded-2xl">
        <table className="w-full divide-y text-center">
          <thead className="bg-black font-semibold text-white">
            <tr>
              <th className="px-1 py-2 sm:px-2">
                <Checkbox
                  checked={allCheckedOnPage}
                  onChange={onGlobalCheckedChange}
                />
              </th>
              <th className="px-1 py-2 text-left text-sm md:px-2 md:text-base">
                Document Name
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">
                Version
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">
                Raw Data
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">Topic</th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">
                Summary
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">Tags</th>
              <th></th>
              <th className="w-[50px]"></th>
            </tr>
          </thead>
          <tbody>
            {pageDocuments.map((document: DocumentData) => (
              <TableRow
                key={`key-${document.document_name}-${document.version}`}
                data={{
                  ...document,
                  tags: document.tags ? [...document.tags] : [],
                }}
                setData={onDataChange}
                documentsState={documentsState}
                setupApi={setupApi}
                clientConfig={clientConfig}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentTable;
