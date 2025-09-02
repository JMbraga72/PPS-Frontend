import { useRef, useState } from "react";
import { IoMdClose as CloseIcon } from "react-icons/io";
import Button from "../common/Button";
import { DocumentTag } from "../models/DocumentTag";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store/app.redux.store";

const NAME_MAX_LENGTH = 50;
const DESC_MAX_LENGTH = 250;

const enabledClassName =
  "w-[100px] rounded-3xl bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold";
const disabledClassName =
  "w-[100px] cursor-not-allowed rounded-3xl bg-[#6C6C6C] px-4 py-2 text-white";

interface AddNewTagModalProps {
  saveNewTag: (newTag: DocumentTag) => void;
  onClose: () => void;
}

const AddNewTagModal = ({ saveNewTag, onClose }: AddNewTagModalProps) => {
  const documentsApi = useSelector((state: RootState) => state.documents);

  const inputNameRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");

  const enabledBtn = name.length > 0 && description.length > 0;

  const onNameChange = (event: any) => {
    setError("");
    setName(event.target.value);
  };

  const onDescriptionChange = (event: any) => {
    setError("");
    setDescription(event.target.value.trim());
  };

  const onAddClick = () => {
    if (!enabledBtn) {
      return;
    }

    const newTag: DocumentTag = {
      name,
      description,
    };

    // Create new Tag
    const existingTags: string[] =
      documentsApi.data?.TagsReferenceDataFrontend.map((t) => t.name) ?? [];

    if (existingTags?.includes(newTag.name)) {
      inputNameRef.current?.focus();
      setError("This tag already exists!");
      return;
    }

    // Associate this tag to the current Document
    saveNewTag(newTag);

    onClose();
  };

  const nameInputClassname = `my-2 h-10 w-full rounded-xl border border-[#DCDCDC] p-2 focus:outline-none focus:ring-1 focus:ring-[${error ? "#DC2626" : "#298F6D"}]`;

  return (
    <div
      id="createTagDialog"
      className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50"
    >
      <div className="w-[70vw] rounded-xl border bg-white p-8 shadow-lg md:w-[50vw]">
        <div className="flex w-full justify-between">
          <p className="text-2xl font-normal">New Tag</p>
          <CloseIcon className="size-7 cursor-pointer" onClick={onClose} />
        </div>

        <div className="mt-4">
          <p className="text-xl font-normal">Name</p>
          <input
            ref={inputNameRef}
            className={nameInputClassname}
            type="text"
            maxLength={NAME_MAX_LENGTH}
            onChange={onNameChange}
          />
          <div className="flex justify-end">
            <p>
              {name.length}/{NAME_MAX_LENGTH}
            </p>
          </div>
        </div>

        <div className="mb-4 flex flex-col">
          <p className="text-xl font-normal">Description</p>
          <textarea
            className="my-2 w-full rounded-xl border border-[#DCDCDC] p-2 focus:outline-none focus:ring-1 focus:ring-[#298F6D]"
            rows={4}
            onChange={onDescriptionChange}
            maxLength={DESC_MAX_LENGTH}
          />
          <div className="flex justify-end">
            <p>
              {description.length}/{DESC_MAX_LENGTH}
            </p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="text-red-600">{error}</div>
          <Button
            className={enabledBtn ? enabledClassName : disabledClassName}
            onClick={onAddClick}
            label="Add"
          />
        </div>
      </div>
    </div>
  );
};

export default AddNewTagModal;
