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
    <div className="overflow-x-auto w-full">
      <div className="overflow-hidden border border-[#DCDCDC] rounded-[20px]">
        <table className="font-roboto min-w-full text-center">
          <thead className="bg-black text-white font-semibold text-xl">
            <tr>
              <th className="py-2 px-4">
                <Checkbox
                  checked={globalChecked}
                  setChecked={onGlobalCheckedChange}
                />
              </th>
              <th className="py-2 text-left">Document Name</th>
              <th className="py-2">Version</th>
              <th className="py-2">Transcription</th>
              <th className="py-2">Topic</th>
              <th className="py-2">Summary</th>
              <th className="py-2">Tags</th>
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
