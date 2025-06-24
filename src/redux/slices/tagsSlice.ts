import { createSlice } from "@reduxjs/toolkit";
import { DocumentTag } from "../../models/DocumentTag";
import AddNewTagPayload from "../models/AddNewTagPayload";

export interface TagsState {
  tags: DocumentTag[];
}

const initialState: DocumentTag[] = [
  {
    name: "Tag1",
    description: "A description for Tag1",
  },
  {
    name: "Tag2",
    description: "A description for Tag2",
  },
  {
    name: "Tag3",
    description: "A description for Tag3",
  },
  {
    name: "Tag4",
    description: "A description for Tag4",
  },
  {
    name: "Tag5",
    description: "A description for Tag5",
  },
];

export const tagsSlice = createSlice({
  name: "tags",
  initialState,
  reducers: {
    addNewTag: (state: DocumentTag[], { payload }: AddNewTagPayload) => {
      return [...state, payload];
    },
  },
});

export const { addNewTag } = tagsSlice.actions;

export default tagsSlice.reducer;
