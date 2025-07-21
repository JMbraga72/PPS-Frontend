import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchDocumentsResponse } from "../../models/FetchDocumentsResponse";

export interface FetchDocumentsRequest {
  url: string;
  token: string;
}

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments", // action type
  async ({ url, token }: FetchDocumentsRequest, thunkApi) => {
    try {
      const response: FetchDocumentsResponse = await axios.post(
        url,
        {},
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "Access-Control-Allow-Origin": "*",
            Authorization: "Bearer " + token,
          },
        },
      );

      return response;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
