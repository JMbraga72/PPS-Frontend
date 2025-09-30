import { useState } from "react";
import { Feedback, MessageFeedback } from "../models/Feedback";
import {
  AiOutlineLike,
  AiOutlineDislike,
  AiFillLike,
  AiFillDislike,
} from "react-icons/ai";
import { MsgFeedbackRequest } from "../models/requests/MsgFeedbackRequest";
import { BACKEND_URL } from "../constants";
import { Message } from "./ChatComponent";
import { useMsal } from "@azure/msal-react";

interface FeedbackComponentProps {
  sessionId: string;
  message: Message;
  userEmail: string;
  token: string;
}

const FeedbackComponent = ({ sessionId, message, userEmail, token }: FeedbackComponentProps) => {
  const [messageFeedback, setMessageFeedback] = useState<MessageFeedback>({});

  const { messageId, orch_config_id, orch_config_key } = message;

  // const sendFeedbackToBackend = async (
  //   messageId: string,
  //   feedback: Feedback | null
  // ) => {
  //   if (!orch_config_id || !orch_config_key) {
  //     return;
  //   }

  //   const body: MsgFeedbackRequest = {
  //     session_id: sessionId,
  //     feedback,
  //     message_id: messageId,
  //     orch_config_id,
  //     orch_config_key,
  //   };

  //   try {
  //     await fetch(`${BACKEND_URL}/feedback`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(body),
  //     });
  //   } catch (error) {
  //     console.error("Error sending feedback:", error);
  //   }
  // };
  const sendFeedbackToBackend = async (
    messageId: string,
    feedback: Feedback | null
  ) => {
    if (!orch_config_id || !orch_config_key) {
      return;
    }

    const formData = new FormData();
    formData.append("user_email", userEmail);
    formData.append("session_id", sessionId);
    formData.append("feedback", feedback ?? "");
    formData.append("message_id", messageId);
    formData.append("orch_config_id", orch_config_id);
    formData.append("orch_config_key", orch_config_key);

    try {
      await fetch(`${BACKEND_URL}/feedback`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData, 
      });
    } catch (error) {
      console.error("Error sending feedback:", error);
    }
  };


  const handleFeedback = (messageId: string, type: Feedback) => {
    setMessageFeedback((prev: MessageFeedback) => {
      // Do not allow changes once feedback is set
      if (prev[messageId]) return prev;

      // Send feedback
      sendFeedbackToBackend(messageId, type);
      return { ...prev, [messageId]: type };
    });
  };

  const feedback = messageFeedback[messageId];

  return (
    <div className="flex">
      {feedback === Feedback.Like && (
        <AiFillLike className="mr-2 h-5 w-5 text-black dark:text-white" />
      )}

      {feedback === Feedback.Dislike && (
        <AiFillDislike className="mr-2 h-5 w-5 text-black dark:text-white" />
      )}

      {!feedback && (
        <>
          <button
            onClick={() => handleFeedback(messageId, Feedback.Like)}
            className="mr-1 flex h-5 w-5 items-center justify-center text-black hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300"
          >
            <AiOutlineLike className="h-5 w-5" />
          </button>
          <button
            onClick={() => handleFeedback(messageId, Feedback.Dislike)}
            className="mr-2 flex h-5 w-5 items-center justify-center text-black hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300"
          >
            <AiOutlineDislike className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
};

export default FeedbackComponent;
