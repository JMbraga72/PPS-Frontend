import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DocumentFilters } from "../../../models/DocumentFilters";
import {
  DocumentsState,
  updateAllDocuments,
  updateDocument,
} from "../../../redux/slices/documentsSlice";
import { getFilteredDocuments } from "../helpers/document-page-helper-functions";
import DocumentData from "../../../models/DocumentData";
import Checkbox from "../../../common/Checkbox";
import TableRow from "../../../common/TableRow";

interface DocumentTableProps {
  currentFilter: DocumentFilters;
}

const DocumentTable = ({ currentFilter }: DocumentTableProps) => {
  const documents = useSelector((state: DocumentsState) => state.documents);

  const filteredDocuments = getFilteredDocuments(documents, currentFilter);

  const dispatch = useDispatch();

  const [globalChecked, setGlobalChecked] = useState(false);

  const onDataChange = (newData: DocumentData) => {
    dispatch(updateDocument(newData));
  };

  const onGlobalCheckedChange = () => {
    setGlobalChecked((prevChecked: boolean) => !prevChecked);
  };

  useEffect(() => {
    const updatedDocs: DocumentData[] = documents.map((data) => ({
      ...data,
      isChecked: globalChecked,
    }));

    dispatch(updateAllDocuments(updatedDocs));
  }, [globalChecked]);

  return (
    <div className="my-2 overflow-x-auto">
      <div className="border border-[#DCDCDC] md:overflow-x-hidden md:rounded-2xl">
        <table className="min-w-full divide-y text-center">
          <thead className="bg-black font-semibold text-white">
            <tr>
              <th className="px-1 py-2 sm:px-2">
                <Checkbox
                  checked={globalChecked}
                  setChecked={onGlobalCheckedChange}
                />
              </th>
              <th className="px-1 py-2 text-left text-sm md:px-2 md:text-base">
                Document Name
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">
                Version
              </th>
              <th className="px-1 py-2 text-sm md:px-2 md:text-base">
                Transcription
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
            {filteredDocuments.map((document: DocumentData) => (
              <TableRow
                key={document.id}
                data={document}
                setData={onDataChange}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentTable;
