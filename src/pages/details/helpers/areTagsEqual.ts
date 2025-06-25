import { DocumentTag } from "../../../models/DocumentTag";

const areTagsEqual = (
  documentTags: DocumentTag[],
  selectedTags: DocumentTag[],
) => {
  if (documentTags.length !== selectedTags.length) {
    return false;
  }

  const documentTagIds = documentTags.map((t) => t.id);
  const selectedTagIds = selectedTags.map((t) => t.id);

  var areEqual = true;

  documentTagIds.forEach((id: string) => {
    if (!selectedTagIds.includes(id)) {
      areEqual = false;
      return;
    }
  });

  return areEqual;
};

export default areTagsEqual;
