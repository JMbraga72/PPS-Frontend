import { useEffect, useState } from "react";
import Checkbox from "./Checkbox";
import TableRow from "./TableRow";
import DocumentData from "../models/DocumentData";

const DocumentTable = () => {
  const [globalChecked, setGlobalChecked] = useState(false);

  const [documentData, setDocumentData] = useState<DocumentData[]>([
    {
      isChecked: false,
      id: "document-name-1",
      documentName: "Document Name",
      version: "Version",
      transcription: "Transcription",
      topic: "Topic",
      summary: "Summary",
      tags: ["Tags"],
    },
    {
      isChecked: false,
      id: "document-name-2",
      documentName: "Document Name",
      version: "Version",
      transcription: "Transcription",
      topic: "Topic",
      summary: "Summary",
      tags: ["Tags"],
    },
    {
      isChecked: false,
      id: "document-name-3",
      documentName: "Document Name",
      version: "Version",
      transcription: "Transcription",
      topic: "Topic",
      summary: "Summary",
      tags: ["Tags"],
    },
  ]);

  const onDataChange = (newData: DocumentData) => {
    setDocumentData((prevDocumentData: DocumentData[]) => {
      return prevDocumentData.map((data) => {
        return data.id !== newData.id ? data : { ...data, ...newData };
      });
    });
  };

  const onGlobalCheckedChange = () => {
    setGlobalChecked((prevChecked: boolean) => !prevChecked);
  };

  useEffect(() => {
    setDocumentData((prevDocumentData: DocumentData[]) => {
      return prevDocumentData.map((data) => ({
        ...data,
        isChecked: globalChecked,
      }));
    });
  }, [globalChecked]);

  return (
    <div className="overflow-x-auto">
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
            {documentData.map((document: DocumentData) => (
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
