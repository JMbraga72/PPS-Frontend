import { createSlice } from "@reduxjs/toolkit";
import { fetchDocuments } from "../api/fetchDocuments";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";

interface DocumentsSliceState {
  data: FetchDocumentsResponse | null;
  loading: boolean;
  error: any | null;
}

const initialState: DocumentsSliceState = {
  data: null,
  loading: false,
  error: null,
};

const documentsSlice = createSlice({
  name: "documentsApi",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch posts";
      });
  },
});

export default documentsSlice.reducer;
