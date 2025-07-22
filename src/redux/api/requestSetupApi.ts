import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { SetupApiResponse } from "../models/SetupApiResponse";

export interface SetupApiRequest {
  url: string;
  setupApiConfigId: string;
  setupApiConfigKey: string;
}

export const requestSetupApi = createAsyncThunk(
  "setup/api",
  async (
    { url, setupApiConfigId, setupApiConfigKey }: SetupApiRequest,
    thunkApi,
  ) => {
    try {
      const body: any = {
        setup_api_config_id: setupApiConfigId,
        setup_api_config_key: setupApiConfigKey,
      };

      const response: any = await axios.post(url, body, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*",
        },
      });

      const pluginData: SetupApiResponse = response.data;

      return pluginData;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  },
);
