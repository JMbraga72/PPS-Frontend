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
  status: number;
  expert_flag: string;
  expert_forum_flag: string;
  knowledge_source: string;
  processed: string;
  tags: string[];
  timestamp: string;
  isChecked: boolean;
}

export default DocumentData;
