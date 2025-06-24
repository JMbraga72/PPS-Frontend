import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../slices/documentsSlice";
import tagsReducer from "../slices/tagsSlice";

export const appStore = configureStore({
  reducer: {
    documents: documentsReducer,
    tags: tagsReducer,
  },
});
