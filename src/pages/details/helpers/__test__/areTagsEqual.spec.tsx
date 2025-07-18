import areTagsEqual from "../areTagsEqual";

test("selected tags and document tags should be the same", () => {
  const documentTags: string[] = ["AI_Applications", "Adaptability"];
  const selectedTags: string[] = ["AI_Applications", "Adaptability"];

  expect(areTagsEqual(documentTags, selectedTags)).toBeTruthy();
});

test("selected tags and document tags are not the same", () => {
  const documentTags: string[] = ["AI_Applications", "Adaptability"];
  const selectedTags: string[] = ["AI_Applications"];

  expect(areTagsEqual(documentTags, selectedTags)).toBeFalsy();
});

test("selected tags has more tags than documents, should not be the same", () => {
  const documentTags: string[] = ["AI_Applications", "Adaptability"];

  const selectedTags: string[] = [
    "Brand_Management",
    "AI_Applications",
    "Adaptability",
  ];

  expect(areTagsEqual(documentTags, selectedTags)).toBeFalsy();
});
