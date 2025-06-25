import { DocumentTag } from "./DocumentTag";

interface DocumentData {
  id: string;
  documentName: string;
  version: string;
  transcription: string;
  topic: string;
  summary: string;
  tags: DocumentTag[];
  isChecked: boolean;
  isApproved: number;
}

export default DocumentData;
