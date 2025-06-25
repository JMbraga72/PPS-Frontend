import { createSlice } from "@reduxjs/toolkit";
import { DocumentTag } from "../../models/DocumentTag";
import AddNewTagPayload from "../models/AddNewTagPayload";

export interface TagsState {
  tags: DocumentTag[];
}

export const initialTagsState: DocumentTag[] = [
  {
    id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
    tenantId: "",
    name: "AI_Applications",
    description: "Use of AI in summarizing and data extraction",
    timestamp: "2025-06-24 13:15:09",
    rid: "ybsGAJCIXnBlBQAAAAAAAA==",
    self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
    eTag: "510019ef-0000-0e00-0000-685a96ca0000",
    attachments: "attachments/",
    ts: 1750767306,
  },
  {
    id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
    tenantId: "",
    name: "Adaptability",
    description:
      "The ability to adjust to new conditions and changes in the workplace",
    timestamp: "2025-06-24 13:14:28",
    rid: "ybsGAJCIXnBNBQAAAAAAAA==",
    self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
    eTag: "5100feec-0000-0e00-0000-685a96a10000",
    attachments: "attachments/",
    ts: 1750767265,
  },
  {
    id: "5b934878-dfac-4691-a535-bc462efe1025",
    tenantId: "",
    name: "Brand_Management",
    description: "The process of managing and developing a brand",
    timestamp: "2025-06-24 13:14:13",
    rid: "ybsGAJCIXnA9BQAAAAAAAA==",
    self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnA9BQAAAAAAAA==/",
    eTag: "51004eec-0000-0e00-0000-685a96930000",
    attachments: "attachments/",
    ts: 1750767251,
  },
  {
    id: "0fc09b89-980e-4ca3-9216-cb37ec4ba1a0",
    tenantId: "",
    name: "Business_Entrepreneurship",
    description:
      "The support offered to subscribers in building, growing and navigating their businesses and entrepreneurial pursuits",
    rid: "ybsGAJCIXnCWBAAAAAAAAA==",
    self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnCWBAAAAAAAAA==/",
    eTag: "4a00845d-0000-0e00-0000-685924cb0000",
    attachments: "attachments/",
    ts: 1750672587,
  },
  {
    id: "1f816ac2-6150-4626-8202-063c4472cede",
    tenantId: "",
    name: "Career_Choices",
    description:
      "Deciding on a career path based on personal and professional goals",
    timestamp: "2025-06-24 13:14:23",
    rid: "ybsGAJCIXnBFBQAAAAAAAA==",
    self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBFBQAAAAAAAA==/",
    eTag: "5100c4ec-0000-0e00-0000-685a969c0000",
    attachments: "attachments/",
    ts: 1750767260,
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
