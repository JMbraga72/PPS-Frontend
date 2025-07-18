import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchDocumentsResponse } from "../../models/FetchDocumentsResponse";

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments", // action type
  async (url: string, thunkApi) => {
    try {
      const response: FetchDocumentsResponse = await axios.get(url);
      return response;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
