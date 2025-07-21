import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchClientConfig = createAsyncThunk(
  "fetchClientConfig",
  async () => {
    const response = await axios.get("./client.config.json");
    return response.data;
  },
);
