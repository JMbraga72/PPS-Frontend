interface DocumentData {
  id: string;
  documentName: string;
  version: number;
  tenantId: string;
  topic: string;
  summarization: string;
  expertId: string;
  expertTags: string;
  documentInformation: string;
  status: string;
  expertFlag: string;
  knowledgeSource: string;
  processed: string;
  tags: string[];
  timestamp: string;
  isApproved: number;
  isChecked: boolean;
}

export default DocumentData;
