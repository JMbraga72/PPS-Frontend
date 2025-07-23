import { createSlice } from "@reduxjs/toolkit";
import { DocumentTag } from "../../models/DocumentTag";
import AddNewTagPayload from "../models/AddNewTagPayload";

export interface TagsState {
  tags: DocumentTag[];
}

export const initialTagsState: DocumentTag[] = [
  {
    name: "Business_Entrepreneurship",
    description:
      "The support offered to subscribers in building, growing and navigating their businesses and entrepreneurial pursuits",
  },
  {
    name: "Skills_Development_Certifications",
    description:
      "The continuous growth of our subscribers’ capabilities through learning, upskilling, and adapting to stay relevant and fulfilled in a changing world",
  },
  {
    name: "Personal_Branding_Networking",
    description:
      "Our subscribers’ professional presentations and the meaningful professional relationships they are able to cultivate through connection.",
  },
  {
    name: "Leadership_Mentoring",
    description:
      "The growth and guidance achieved through leadership and mentorship from others",
  },
  {
    name: "Financial",
    description: "The financial part of the job.",
  },
];

export const tagsSlice = createSlice({
  name: "tags",
  initialState: initialTagsState,
  reducers: {
    addNewTag: (state: DocumentTag[], { payload }: AddNewTagPayload) => {
      return [...state, payload];
    },
  },
});

export const { addNewTag } = tagsSlice.actions;

export default tagsSlice.reducer;
