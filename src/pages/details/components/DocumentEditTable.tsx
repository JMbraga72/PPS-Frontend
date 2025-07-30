import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { IoMdAdd as AddIcon } from "react-icons/io";
import DocumentData from "../../../models/DocumentData";
import AddNewTagModal from "../../../components/AddNewTagModal";
import { toast } from "react-toastify";
import { NEW_TAG_HAS_BEEN_CREATED_SUCCESS_MESSAGE } from "../../../messages/toast-messages";
import { DocumentTag } from "../../../models/DocumentTag";
import TagsInput from "./TagsInput";
import { useSelector } from "react-redux";
import { sendDocumentsToBackend } from "../../../redux/api/sendDocumentsToBackend";
import { RootState } from "../../../redux/store/app.redux.store";
import { useMsal } from "@azure/msal-react";
import { getFormattedTimestamp } from "../../homePage/helpers/document-page-helper-functions";
import { useAppDispatch } from "../../../hooks";

interface DocumentEditTableProps {
  document: DocumentData;
  selectedTags: string[];
  setSelectedTags: Dispatch<SetStateAction<string[]>>;
}

const DocumentEditTable = ({
  document,
  selectedTags,
  setSelectedTags,
}: DocumentEditTableProps) => {
  const { accounts } = useMsal();
  const dispatch = useAppDispatch();

  const [newTagsToCreate, setNewTagsToCreate] = useState<DocumentTag[]>([]);

  const [showAddNewTagModal, setAddCreateNewTagModal] = useState(false);

  const onCloseClick = () => {
    setAddCreateNewTagModal(false);
  };

  const onAddTagClick = () => {
    setAddCreateNewTagModal(true);
  };

  const addNewSelectedTag = (newTag: DocumentTag) => {
    setSelectedTags((prev) => [...prev, newTag.name]);
    setNewTagsToCreate((prev) => [...prev, newTag]);

    toast.success(NEW_TAG_HAS_BEEN_CREATED_SUCCESS_MESSAGE);
  };

  return (
    <>
      {document && (
        <div className="z-1 mt-4 overflow-x-auto rounded-2xl border border-[#DCDCDC]">
          <table className="min-w-full table-auto text-left">
            <thead>
              <tr>
                <th className="w-[10%] bg-black px-4 py-2 font-normal text-white">
                  Document Name
                </th>
                <th className="px-4">{document.document_name}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Version
                </td>
                <td className="px-4">{document.version}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Transcript
                </td>
                <td className="px-4">{"-"}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">Topic</td>
                <td className="px-4">{document.topic}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">
                  Summary
                </td>
                <td className="px-4">{document.summarization}</td>
              </tr>
              <tr className="border-b border-t border-[#DCDCDC]">
                <td className="w-[20%] bg-black px-4 py-2 text-white">Tags</td>
                <td className="flex items-center justify-between px-4 py-1">
                  <TagsInput
                    newTagsToCreate={newTagsToCreate}
                    selectedTags={selectedTags}
                    setSelectedTags={setSelectedTags}
                  />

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
      )}

      {showAddNewTagModal && (
        <AddNewTagModal saveNewTag={addNewSelectedTag} onClose={onCloseClick} />
      )}
    </>
  );
};

export default DocumentEditTable;
