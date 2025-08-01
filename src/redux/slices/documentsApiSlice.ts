import { createSlice } from "@reduxjs/toolkit";
import { fetchDocuments } from "../api/fetchDocuments";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";
import DocumentData from "../../models/DocumentData";
import { sendDocumentsToBackend } from "../api/sendDocumentsToBackend";

export interface DocumentsSliceState {
  data: FetchDocumentsResponse | null;
  loading: boolean;
  error: any | null;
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
      isChecked: false,
    }));

  state.data = data;
};

const rejected = (state: any, action: any) => {
  state.loading = false;
  state.error = action.error.message || "Failed to fetch posts";
};

const documentsSlice = createSlice({
  name: "documentsApi",
  initialState,
  reducers: {},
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

export default documentsSlice.reducer;
