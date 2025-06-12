import { useSelector } from "react-redux";
import { DocumentsState } from "../redux/slices/documentsSlice";
import DocumentData from "../models/DocumentData";
import { useState } from "react";

interface DocumentEditTableProps {
  id: string;
}

const DocumentEditTable = ({ id }: DocumentEditTableProps) => {
  const documentToEdit: DocumentData | undefined = useSelector(
    (state: DocumentsState) => state.documents.find((doc) => doc.id === id),
  );

  const [tags, setTags] = useState(documentToEdit?.tags ?? "");

  const onTagsChange = (event: any) => {
    setTags(event.target.value);
  };

  return (
    documentToEdit && (
      <div className="mt-4 w-full overflow-x-auto">
        <div className="overflow-hidden rounded-2xl border border-[#DCDCDC]">
          <table className="min-w-full text-left">
            <thead>
              <tr>
                <th className="w-[10%] bg-black px-4 py-2 font-normal text-white">
                  Document Name
                </th>
                <th className="px-4">{documentToEdit.documentName}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Version
                </td>
                <td className="px-4">
                  {documentToEdit.version} - (Automatically incremented, once
                  the user presses the button)
                </td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Transcript
                </td>
                <td className="px-4">{documentToEdit.transcription}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">Topic</td>
                <td className="px-4">{documentToEdit.topic}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Summary
                </td>
                <td className="px-4">{documentToEdit.summary}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">Tags</td>
                <td className="px-4">
                  <input
                    className="rounded border border-[#DCDCDC] p-1 focus:border-[#298F6D] focus:outline-none"
                    type="text"
                    value={tags}
                    onChange={onTagsChange}
                  ></input>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    )
  );
};

export default DocumentEditTable;
