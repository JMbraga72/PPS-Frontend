import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchDocumentsResponse } from "../models/FetchDocumentsResponse";

export interface FetchDocumentsRequest {
  url: string;
  body: any;
}

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments", // action type
  async ({ url, body }: FetchDocumentsRequest, thunkApi) => {
    try {
      const response: FetchDocumentsResponse = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*",
        },
      });

      return response;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
