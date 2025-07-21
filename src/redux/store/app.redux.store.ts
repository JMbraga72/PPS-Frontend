import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../slices/documentsSlice";
import tagsReducer from "../slices/tagsSlice";
import documentsApiReducer from "../api/documents/documentsApiReducer";
import clientConfigReducer from "../slices/clientConfigSlice";

export const appStore = configureStore({
  reducer: {
    documentsApi: documentsApiReducer,
    clientConfig: clientConfigReducer,
    documents: documentsReducer,
    tags: tagsReducer,
  },
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
