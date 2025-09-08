export interface Message {
  id: string;
  message_id: string; // ID da Mensagem
  text: string;
  files: File[];
  images: string[];
  sender: "user" | "bot" | "websocket";
  agent?: string;
  output_type: string;
  form_data?: any;
  orch_config_id: string | undefined;
  orch_config_key: string | undefined;
}
