import { useState } from "react";
import { Feedback, MessageFeedback } from "../models/Feedback";
import {
  AiOutlineLike,
  AiOutlineDislike,
  AiFillLike,
  AiFillDislike,
} from "react-icons/ai";
import { MsgFeedbackRequest } from "../models/requests/MsgFeedbackRequest";

interface FeedbackComponentProps {
  messageId: string;
  feedbackApi: string;
}

const FeedbackComponent = ({
  messageId,
  feedbackApi,
}: FeedbackComponentProps) => {
  const [messageFeedback, setMessageFeedback] = useState<MessageFeedback>({});

  const sendFeedbackToBackend = async (
    messageId: string,
    feedback: Feedback | null,
  ) => {
    const body: MsgFeedbackRequest = {
      messageId,
      feedback,
    };

    try {
      await fetch(feedbackApi, {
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
      const current = prev[messageId];

      let updatedType: Feedback | null = null;

      if (current === type) {
        updatedType = null; // Deselect if already selected
      } else {
        updatedType = type; // Set the new type
      }
      // Send to backend
      sendFeedbackToBackend(messageId, updatedType);
      return { ...prev, [messageId]: updatedType };
    });
  };

  return (
    <div className="flex">
      <button
        onClick={() => handleFeedback(messageId, Feedback.Like)}
        className="mr-1 flex h-5 w-5 items-center justify-center text-black hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300"
      >
        {messageFeedback[messageId] === Feedback.Like ? (
          <AiFillLike className="h-5 w-5" />
        ) : (
          <AiOutlineLike className="h-5 w-5" />
        )}
      </button>
      <button
        onClick={() => handleFeedback(messageId, Feedback.Dislike)}
        className="mr-2 flex h-5 w-5 items-center justify-center text-black hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300"
      >
        {messageFeedback[messageId] === Feedback.Dislike ? (
          <AiFillDislike className="h-5 w-5" />
        ) : (
          <AiOutlineDislike className="h-5 w-5" />
        )}
      </button>
    </div>
  );
};

export default FeedbackComponent;
