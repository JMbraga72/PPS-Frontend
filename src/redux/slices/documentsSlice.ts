import { createSlice } from "@reduxjs/toolkit";
import DocumentData from "../../models/DocumentData";
import UpdateAllDocumentsPayload from "../models/UpdateAllDocumentsPayload";
import UpdateDocumentPayload from "../models/UpdateDocumentPayload";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";

export interface DocumentsState {
  documents: DocumentData[];
}

const initialState: DocumentData[] = [
  {
    tenantId: "",
    documentName: "1.02 Side Hustle_Expert Questionaire Form#0",
    topic: "Evaluating Side Hustle Ideas",
    summarization:
      "Key factors for validating a side hustle idea include the time available to dedicate to it, its potential to generate income, and its scalability. The evaluation process mirrors that of a startup, involving strategy evaluation with market analysis, financial modeling, and assessing the ability to scale.",
    version: 0,
    expertId: "",
    expertTags: "",
    documentInformation:
      "Question: What are the key factors you consider when validating whether a side hustle idea is worth pursuing? Can you share your process for evaluation? \n Answer: The factors to be considered are as follows: Time available to spend on the side hustle, Ability to generate income, Ability to scale. The process for evaluation would be the same process that one would follow in evaluating a startup: Strategy evaluation (including market analysis), Financial model, Ability to scale.",
    status: "",
    expertFlag: "",
    knowledgeSource: "",
    processed: "",
    tags: ["Business_Entrepreneurship", "Financial", "Personal_Cashflow"],
    id: "5ef392ac-efad-4f8c-a1e4-0bc09aa333b0",
    timestamp: "2025-07-16 15:30:44",
    isApproved: APPROVED_DOCUMENT,
    isChecked: false,
  },
  {
    tenantId: "",
    documentName: "1.02 Side Hustle_Expert Questionaire Form#1",
    topic: "Successful Side Hustlers' Traits",
    summarization:
      "Successful side hustlers often exhibit an entrepreneurial mindset, capable of managing multiple tasks simultaneously. They are curious, sometimes dissatisfied with their current situation, ambitious, and recognize the value of their primary job in supporting their side hustle development.",
    version: 0,
    expertId: "",
    expertTags: "",
    documentInformation:
      "Question: From your experience, what common patterns or behaviours do you see in successful side hustlers? \n Answer: They have the mindset of an entrepreneur. They typically are able to juggle a number of aspects at the same time. They are curious, maybe even dissatisfied with their status quo. They are ambitious and do see the value of their job that allows them to build out their side hustle",
    status: "",
    expertFlag: "",
    knowledgeSource: "",
    processed: "",
    tags: [
      "Business_Entrepreneurship",
      "Personal_Growth_Experiences",
      "Skills_Development_Certifications",
    ],
    id: "80531b0e-c76c-4215-b208-817b51e69224",
    timestamp: "2025-07-16 15:30:46",
    isApproved: NOT_APPROVED_DOCUMENT,
    isChecked: false,
  },
];

export const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    updateAllDocuments: (
      _: DocumentData[],
      { payload }: UpdateAllDocumentsPayload,
    ) => {
      return payload;
    },
    updateDocument: (
      state: DocumentData[],
      { payload }: UpdateDocumentPayload,
    ) => {
      const documentIndex = state.findIndex(
        (docData: DocumentData) => docData.id === payload.id,
      );

      if (documentIndex < 0) {
        return;
      }

      state[documentIndex] = payload;
    },
  },
});

export const { updateAllDocuments, updateDocument } = documentsSlice.actions;

export default documentsSlice.reducer;
