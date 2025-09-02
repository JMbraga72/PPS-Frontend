import axios from "axios";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const sendDocumentsToBackend = createAsyncThunk(
  "documents/sendDocuments",
  async ({ url, body, callback }: any, thunkApi) => {
    try {
      const response: FetchDocumentsResponse = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      callback(true);

      return response;
    } catch (error: any) {
      callback(false);
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
