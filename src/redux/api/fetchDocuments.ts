import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";

export interface FetchDocumentsRequest {
  url: string;
  body: any;
  callback?: (success: boolean) => void;
}

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments", // action type
  async ({ url, body, callback }: FetchDocumentsRequest, thunkApi) => {
    console.log("Sending:", body);

    try {
      const response: FetchDocumentsResponse = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      callback?.(true);

      return response;
    } catch (error: any) {
      callback?.(false);
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
