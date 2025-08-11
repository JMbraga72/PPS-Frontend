import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchDocuments } from "../api/fetchDocuments";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";
import DocumentData from "../../models/DocumentData";
import { sendDocumentsToBackend } from "../api/sendDocumentsToBackend";
import { ERROR_MESSAGE } from "../../messages/error-message";

export interface DocumentsSliceState {
  data: FetchDocumentsResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: DocumentsSliceState = {
  data: null,
  loading: false,
  error: null,
};

const pending = (state: any) => {
  state.loading = true;
  state.error = null;
};

const fulfilled = (state: any, action: any) => {
  state.loading = false;
  state.error = null;

  const data: FetchDocumentsResponse = action.payload.data;

  data.KnowledgeAssistantInformationFrontend =
    data.KnowledgeAssistantInformationFrontend.map((d: DocumentData) => ({
      ...d,
      status: +d.status,
      isChecked: false,
    }));

  state.data = data;
};

const rejected = (state: any, action: any) => {
  state.loading = false;
  state.error = ERROR_MESSAGE;
};

const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    updateDocuments(
      state: DocumentsSliceState,
      action: PayloadAction<DocumentData[]>,
    ) {
      if (state.data) {
        state.data.KnowledgeAssistantInformationFrontend = action.payload;
      }
    },
    updateDocument(
      state: DocumentsSliceState,
      action: PayloadAction<DocumentData>,
    ) {
      const document = action.payload;

      if (state.data) {
        state.data.KnowledgeAssistantInformationFrontend =
          state.data.KnowledgeAssistantInformationFrontend.map((d) =>
            d.document_name === document.document_name &&
            d.version === document.version
              ? document
              : d,
          );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocuments.pending, pending)
      .addCase(fetchDocuments.fulfilled, fulfilled)
      .addCase(fetchDocuments.rejected, rejected)
      .addCase(sendDocumentsToBackend.pending, pending)
      .addCase(sendDocumentsToBackend.fulfilled, fulfilled)
      .addCase(sendDocumentsToBackend.rejected, rejected);
  },
});

export const { updateDocuments, updateDocument } = documentsSlice.actions;

export default documentsSlice.reducer;
