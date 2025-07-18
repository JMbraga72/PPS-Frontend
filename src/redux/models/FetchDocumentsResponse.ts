import DocumentData from "../../models/DocumentData";
import { DocumentTag } from "../../models/DocumentTag";

export interface FetchDocumentsResponse {
  id: string;
  token: string;
  authFlag: string;
  sessionFlag: string;
  allAgentsMessages: string;
  tagsReferenceDataFrontend: DocumentTag[];
  knowledgeAssistantInformationFrontend: DocumentData[];
}
