import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../slices/documentsSlice";
import tagsReducer from "../slices/tagsSlice";
import documentsApiReducer from "../slices/documentsApiSlice";
import clientConfigReducer from "../slices/clientConfigSlice";
import setupApiReducer from "../slices/setupApiSlice";

export const appStore = configureStore({
  reducer: {
    setupApi: setupApiReducer,
    documentsApi: documentsApiReducer,
    clientConfig: clientConfigReducer,
    documents: documentsReducer,
    tags: tagsReducer,
  },
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
