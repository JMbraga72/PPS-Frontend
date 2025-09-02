import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Checkbox from "../../../common/Checkbox";
import { RootState } from "../../../redux/store/app.redux.store";
import { DocumentTag } from "../../../models/DocumentTag";

interface TagsInputProps {
  newTagsToCreate: DocumentTag[];
  selectedTags: string[];
  setSelectedTags: Dispatch<SetStateAction<string[]>>;
}

const TagsInput = ({
  newTagsToCreate,
  selectedTags,
  setSelectedTags,
}: TagsInputProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const documentsData = useSelector((state: RootState) => state.documents);

  const tags = documentsData.data?.TagsReferenceDataFrontend ?? [];
  const documentTags = [...tags, ...newTagsToCreate].map((t) => t.name).sort();

  const [showSelectTagsModal, setShowSelectTagsModal] = useState(false);

  const toggleOption = (tag: string) => {
    setSelectedTags((prev) => {
      const alreadyExists = prev.includes(tag);

      const nextTags = alreadyExists
        ? prev.filter((v) => v !== tag)
        : [...prev, tag];

      return nextTags;
    });
  };

  const handleClickOutside = (event: any) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowSelectTagsModal(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center" ref={dropdownRef}>
      <div className="flex items-center">
        <div
          onClick={() => setShowSelectTagsModal((prev) => !prev)}
          className="cursor-pointer rounded border border-gray-300 bg-white px-4 py-2"
        >
          {"Select tags"}
        </div>
        <div className="flex flex-col px-2 md:flex-row">
          {selectedTags.join(", ")}
        </div>
      </div>

      {showSelectTagsModal && (
        <div
          className={`absolute z-10 ml-4 mt-[260px] h-[200px] overflow-auto rounded border border-gray-300 bg-white shadow-lg`}
        >
          {documentTags.map((tag: string) => (
            <label
              key={tag}
              className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
            >
              <Checkbox
                checked={selectedTags.includes(tag)}
                onChange={() => toggleOption(tag)}
              />
              <p className="ml-2">{tag}</p>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagsInput;
