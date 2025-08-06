import { createSlice } from "@reduxjs/toolkit";
import { requestSetupApi } from "../api/requestSetupApi";
import { SetupApiResponse } from "../models/SetupApiResponse";
import { ERROR_MESSAGE } from "../../messages/error-message";

export interface SetupApiState {
  data: SetupApiResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: SetupApiState = {
  data: null,
  loading: false,
  error: null,
};

const setupApiSlice = createSlice({
  name: "setupApi",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(requestSetupApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestSetupApi.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(requestSetupApi.rejected, (state) => {
        state.loading = false;
        state.error = ERROR_MESSAGE;
      });
  },
});

export default setupApiSlice.reducer;
