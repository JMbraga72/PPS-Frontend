import DocumentData from "../../models/DocumentData";

export default interface UpdateAllDocumentsPayload {
  payload: DocumentData[];
  type: string;
}
