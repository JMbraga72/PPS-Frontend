interface DocumentData {
  id: string;
  documentName: string;
  version: string;
  transcription: string;
  topic: string;
  summary: string;
  tags: string[];
  isChecked: boolean;
  isApproved: number;
}

export default DocumentData;
