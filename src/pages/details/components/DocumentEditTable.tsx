import { useState } from "react";
import { IoMdAdd as AddIcon } from "react-icons/io";
import { useSelector } from "react-redux";
import { DocumentsState } from "../../../redux/slices/documentsSlice";
import DocumentData from "../../../models/DocumentData";
import { TagsState } from "../../../redux/slices/tagsSlice";
import { DocumentTag } from "../../../models/DocumentTag";
import AddNewTagModal from "../../../components/AddNewTagModal";

interface DocumentEditTableProps {
  id: string;
}

const DocumentEditTable = ({ id }: DocumentEditTableProps) => {
  const documentTags = useSelector((state: TagsState) => state.tags);

  const documentToEdit: DocumentData | undefined = useSelector(
    (state: DocumentsState) => state.documents.find((doc) => doc.id === id),
  );

  const [showAddNewTagModal, setAddCreateNewTagModal] = useState(false);

  const onCloseClick = () => {
    setAddCreateNewTagModal(false);
  };

  const onAddTagClick = () => {
    setAddCreateNewTagModal(true);
  };

  return (
    <>
      {documentToEdit && (
        <div className="z-1 mt-4 w-full overflow-x-auto">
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
                  <td className="px-4">{documentToEdit.version}</td>
                </tr>
                <tr className="border-b border-t border-[#DCDCDC]">
                  <td className="w-[20%] bg-black px-4 py-2 text-white">
                    Transcript
                  </td>
                  <td className="px-4">{documentToEdit.transcription}</td>
                </tr>
                <tr className="border-b border-t border-[#DCDCDC]">
                  <td className="w-[20%] bg-black px-4 py-2 text-white">
                    Topic
                  </td>
                  <td className="px-4">{documentToEdit.topic}</td>
                </tr>
                <tr className="border-b border-t border-[#DCDCDC]">
                  <td className="w-[20%] bg-black px-4 py-2 text-white">
                    Summary
                  </td>
                  <td className="px-4">{documentToEdit.summary}</td>
                </tr>
                <tr className="border-b border-t border-[#DCDCDC]">
                  <td className="w-[20%] bg-black px-4 py-2 text-white">
                    Tags
                  </td>
                  <td className="flex items-center justify-between px-4 py-1">
                    <select
                      id="tags"
                      className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={""}>Choose your Tags</option>
                      {documentTags.map((tag: DocumentTag) => (
                        <option key={`tag-${tag.name}`} value={tag.name}>
                          {tag.name}
                        </option>
                      ))}
                    </select>

                    <button
                      className="group rounded-full bg-[#298F6D] p-2 transition-all"
                      aria-label="Add"
                      onClick={onAddTagClick}
                    >
                      <AddIcon className="h-5 w-5 font-normal text-white transition-transform group-hover:scale-110" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      {showAddNewTagModal && <AddNewTagModal onClose={onCloseClick} />}
    </>
  );
};

export default DocumentEditTable;
