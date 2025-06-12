import DocumentData from "../../models/DocumentData";

export default interface UpdateDocumentPayload {
  payload: DocumentData;
  type: string;
}
