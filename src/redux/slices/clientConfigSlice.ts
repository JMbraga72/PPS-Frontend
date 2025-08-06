import { createSlice } from "@reduxjs/toolkit";
import { ClientConfigPayload } from "../models/ClientConfigPayload";
import { fetchClientConfig } from "../api/fetchClientConfig";
import { ERROR_MESSAGE } from "../../messages/error-message";

export interface ClientConfigState {
  data: any;
  error: string | null;
}

const initialState: ClientConfigState = {
  data: null,
  error: null,
};

export const clientConfigSlice = createSlice({
  name: "clientConfig",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      fetchClientConfig.fulfilled,
      (state: ClientConfigState, action: ClientConfigPayload) => {
        state.data = action.payload;
      },
    );
    builder.addCase(fetchClientConfig.rejected, (state, _) => {
      state.data = null;
      state.error = ERROR_MESSAGE;
    });
  },
});

export default clientConfigSlice.reducer;
