import { createSlice } from "@reduxjs/toolkit";
import DocumentData from "../../models/DocumentData";
import UpdateAllDocumentsPayload from "../models/UpdateAllDocumentsPayload";
import UpdateDocumentPayload from "../models/UpdateDocumentPayload";

export interface DocumentsState {
  documents: DocumentData[];
}

const initialState: DocumentData[] = [
  {
    isChecked: false,
    id: "document-name-1",
    documentName: "First - Document Name",
    version: "V1",
    transcription: "1st Transcription",
    topic: "1st Topic",
    summary: "1st Summary",
    tags: ["Tags"],
  },
  {
    isChecked: false,
    id: "document-name-2",
    documentName: "Sencond Document Name",
    version: "V2",
    transcription: "2nd Transcription",
    topic: "2nd Topic",
    summary: "2nd Summary",
    tags: ["Tags"],
  },
  {
    isChecked: false,
    id: "document-name-3",
    documentName: "3th Document Name",
    version: "V3",
    transcription: "3th Transcription",
    topic: "3th Topic",
    summary: "3th Summary",
    tags: ["Tags"],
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
