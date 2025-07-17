import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments",
  async (url: string) => {
    const response: any = await axios.get(url);
    return response.data;
  },
);
