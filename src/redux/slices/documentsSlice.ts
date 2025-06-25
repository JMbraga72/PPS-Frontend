import { createSlice } from "@reduxjs/toolkit";
import DocumentData from "../../models/DocumentData";
import UpdateAllDocumentsPayload from "../models/UpdateAllDocumentsPayload";
import UpdateDocumentPayload from "../models/UpdateDocumentPayload";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";
import { initialTagsState } from "./tagsSlice";

export interface DocumentsState {
  documents: DocumentData[];
}

const initialState: DocumentData[] = [
  {
    isChecked: false,
    id: "document-name-1",
    documentName: "First - Document Name",
    version: "v1",
    transcription: "1st Transcription",
    topic: "1st Topic",
    summary: "1st Summary",
    tags: [initialTagsState[0], initialTagsState[1]],
    isApproved: APPROVED_DOCUMENT,
  },
  {
    isChecked: false,
    id: "document-name-2",
    documentName: "Second Document Name",
    version: "v2",
    transcription: "2nd Transcription",
    topic: "2nd Topic",
    summary: "2nd Summary",
    tags: [initialTagsState[1], initialTagsState[2]],
    isApproved: NOT_APPROVED_DOCUMENT,
  },
  {
    isChecked: false,
    id: "document-name-3",
    documentName: "3th Document Name",
    version: "v3",
    transcription: "3th Transcription",
    topic: "3th Topic",
    summary: "3th Summary",
    tags: [initialTagsState[3]],
    isApproved: NOT_APPROVED_DOCUMENT,
  },
];

export const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    updateAllDocuments: (
      _: DocumentData[],
      { payload }: UpdateAllDocumentsPayload,
    ) => {
      return payload;
    },
    updateDocument: (
      state: DocumentData[],
      { payload }: UpdateDocumentPayload,
    ) => {
      const documentIndex = state.findIndex(
        (docData: DocumentData) => docData.id === payload.id,
      );

      if (documentIndex < 0) {
        return;
      }

      state[documentIndex] = payload;
    },
  },
});

export const { updateAllDocuments, updateDocument } = documentsSlice.actions;

export default documentsSlice.reducer;
