import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../slices/documentsSlice";
import tagsReducer from "../slices/tagsSlice";
import documentsApiReducer from "../api/documents/documentsApiReducer";

export const appStore = configureStore({
  reducer: {
    documentsApi: documentsApiReducer,
    documents: documentsReducer,
    tags: tagsReducer,
  },
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
