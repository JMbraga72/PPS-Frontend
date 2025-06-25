import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { TagsState } from "../../../redux/slices/tagsSlice";
import { DocumentTag } from "../../../models/DocumentTag";

interface TagsInputProps {
  tags: DocumentTag[];
}

const TagsInput = ({ tags }: TagsInputProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const documentTags = useSelector((state: TagsState) => state.tags);

  const [showSelectTagsModal, setShowSelectTagsModal] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>(
    tags.map((t) => t.name),
  );

  const toggleOption = (value: string) => {
    setSelectedTags((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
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
            {selectedTags
              .filter((tag) => selectedTags.includes(tag))
              .join(", ")}
          </div>
        </div>

        {showSelectTagsModal && (
          <div className="absolute z-10 ml-4 mt-[250px] rounded border border-gray-300 bg-white shadow-lg">
            {documentTags.map((tag: DocumentTag) => (
              <label
                key={tag.id}
                className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
              >
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag.name)}
                  onChange={() => toggleOption(tag.name)}
                  className="mr-2"
                />
                {tag.name}
              </label>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TagsInput;
