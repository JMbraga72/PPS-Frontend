interface DocumentData {
  id: string;
  document_name: string;
  version: number;
  tenant_id: string;
  topic: string;
  summarization: string;
  expertId: string;
  expert_tags: string;
  document_information: string;
  status: string;
  expert_flag: string;
  knowledge_source: string;
  processed: string;
  tags: string[];
  timestamp: string;
  isApproved: number;
  isChecked: boolean;
}

export default DocumentData;
