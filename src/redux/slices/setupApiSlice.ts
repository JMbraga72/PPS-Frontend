import { createSlice } from "@reduxjs/toolkit";
import { requestSetupApi } from "../api/requestSetupApi";
import { SetupApiResponse } from "../models/SetupApiResponse";

export interface SetupApiState {
  data: SetupApiResponse | null;
  loading: boolean;
  error: any;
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
      .addCase(requestSetupApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch posts";
      });
  },
});

export default setupApiSlice.reducer;
