import DocumentData from "../../models/DocumentData";
import { DocumentTag } from "../../models/DocumentTag";

export interface FetchDocumentsResponse {
  id: string;
  token: string;
  auth_flag: string;
  session_flag: string;
  allAgentsMessages: string;
  TagsReferenceDataFrontend: DocumentTag[];
  KnowledgeAssistantInformationFrontend: DocumentData[];
}
