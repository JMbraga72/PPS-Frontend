import { configureStore } from "@reduxjs/toolkit";
import documentsReducer from "../slices/documentsSlice";

export const appStore = configureStore({
  reducer: {
    documents: documentsReducer,
  },
});
