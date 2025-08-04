import { Feedback } from "../Feedback";

export interface MsgFeedbackRequest {
  session_id: string;
  message_id: string;
  feedback: Feedback | null;
  orch_config_id: string;
  orch_config_key: string;
}
