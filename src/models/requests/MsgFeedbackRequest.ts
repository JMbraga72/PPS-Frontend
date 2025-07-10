import { Feedback } from "../Feedback";

export interface MsgFeedbackRequest {
  messageId: string;
  feedback: Feedback | null;
}
