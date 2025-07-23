const areTagsEqual = (documentTags: string[], selectedTags: string[]) => {
  if (documentTags.length !== selectedTags.length) {
    return false;
  }

  var areEqual = true;

  documentTags.forEach((tagName: string) => {
    if (!selectedTags.includes(tagName)) {
      areEqual = false;
      return;
    }
  });

  return areEqual;
};

export default areTagsEqual;
