import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { SetupApiResponse } from "../models/SetupApiResponse";

export interface SetupApiRequest {
  url: string;
  setupApiConfigId: string;
  setupApiConfigKey: string;
  token: string;
  userEmail?: string;
}

export const requestSetupApi = createAsyncThunk(
  "setup/api",
  async (
    { url, setupApiConfigId, setupApiConfigKey, token, userEmail }: SetupApiRequest,
    thunkApi,
  ) => {
    try {
      const body: any = {
        setup_api_config_id: setupApiConfigId,
        setup_api_config_key: setupApiConfigKey,
        user_email: userEmail || "",
      };

      const response: any = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*",
          "Authorization": `Bearer ${token}`,
        },
      });

      const pluginData: SetupApiResponse = response.data;

      return pluginData;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
