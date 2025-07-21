import { createSlice } from "@reduxjs/toolkit";
import { ClientConfigPayload } from "../models/ClientConfigPayload";
import { fetchClientConfig } from "../api/clientConfig/fetchClientConfig";

export interface ClientConfigState {
  data: any;
}

const initialState: ClientConfigState = {
  data: null,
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
      state.data = { error: "Failed to fetch client config " };
    });
  },
});

export default clientConfigSlice.reducer;
