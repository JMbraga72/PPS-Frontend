import { createSlice } from "@reduxjs/toolkit";
import DocumentData from "../../models/DocumentData";
import UpdateAllDocumentsPayload from "../models/UpdateAllDocumentsPayload";
import UpdateDocumentPayload from "../models/UpdateDocumentPayload";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";

export interface DocumentsState {
  documents: DocumentData[];
}

const initialState: DocumentData[] = [];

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
