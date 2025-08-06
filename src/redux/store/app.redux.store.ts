import { configureStore } from "@reduxjs/toolkit";
import tagsReducer from "../slices/tagsSlice";
import documentsReducer from "../slices/documentsSlice";
import clientConfigReducer from "../slices/clientConfigSlice";
import setupApiReducer from "../slices/setupApiSlice";

export const appStore = configureStore({
  reducer: {
    setupApi: setupApiReducer,
    documents: documentsReducer,
    clientConfig: clientConfigReducer,
    tags: tagsReducer,
  },
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
