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

interface FeedbackComponentProps {
  messageId: string;
}

const FeedbackComponent = ({ messageId }: FeedbackComponentProps) => {
  const [messageFeedback, setMessageFeedback] = useState<MessageFeedback>({});

  const sendFeedbackToBackend = async (
    messageId: string,
    feedback: Feedback | null
  ) => {
    const body: MsgFeedbackRequest = {
      messageId,
      feedback,
    };

    try {
      await fetch(`${BACKEND_URL}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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
