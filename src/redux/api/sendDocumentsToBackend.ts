import axios from "axios";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const sendDocumentsToBackend = createAsyncThunk(
  "documents/sendDocuments",
  async ({ url, body }: any, thunkApi) => {
    try {
      debugger;

      const response: FetchDocumentsResponse = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
