import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { TagsState } from "../../../redux/slices/tagsSlice";
import { DocumentTag } from "../../../models/DocumentTag";
import Checkbox from "../../../common/Checkbox";

interface TagsInputProps {
  selectedTags: DocumentTag[];
  setSelectedTags: Dispatch<SetStateAction<DocumentTag[]>>;
}

const TagsInput = ({ selectedTags, setSelectedTags }: TagsInputProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const documentTags = useSelector((state: TagsState) => state.tags);

  const [showSelectTagsModal, setShowSelectTagsModal] = useState(false);

  const marginTop = documentTags.length * 54;

  const toggleOption = (tag: DocumentTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((v) => v !== tag) : [...prev, tag],
    );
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
    <>
      <div className="flex items-center" ref={dropdownRef}>
        <div className="flex items-center">
          <div
            onClick={() => setShowSelectTagsModal((prev) => !prev)}
            className="cursor-pointer rounded border border-gray-300 bg-white px-4 py-2"
          >
            {"Select tags"}
          </div>
          <div className="flex flex-col px-2 md:flex-row">
            {documentTags
              .filter((tag) => selectedTags.includes(tag))
              .map((tag) => tag.name)
              .join(", ")}
          </div>
        </div>

        {showSelectTagsModal && (
          <div
            className={`absolute z-10 ml-4 mt-[${marginTop}px] rounded border border-gray-300 bg-white shadow-lg`}
          >
            {documentTags.map((tag: DocumentTag) => (
              <label
                key={tag.id}
                className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
              >
                <Checkbox
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleOption(tag)}
                />
                <p className="ml-2">{tag.name}</p>
              </label>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const mapToTagName = (tags: DocumentTag[]) => tags.map((t) => t.name);

export default TagsInput;
