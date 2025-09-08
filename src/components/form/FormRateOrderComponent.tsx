import { FiSend } from "react-icons/fi";
import { Message } from "../../models/Message";
import { PluginMeta } from "../../models/requests/PluginApi";
import { useState } from "react";
import RatingComponent from "./RatingComponent";
import { getQuestionsModified } from "./helpers";
import { Question } from "../../models/Question";
import { UserAnswer } from "../../models/UserAnswer";

interface FormRateOrderComponentProps {
  message: Message;
  activedPlugin: PluginMeta | null;
  sessionId: string;
  token: string;
  selectedLanguage: string;
}

const FormRateOrderComponent = ({
  message,
  activedPlugin,
  sessionId,
  token,
  selectedLanguage,
}: FormRateOrderComponentProps) => {
  const formData = message.form_data ?? {};

  const title = message.form_data?.text ?? "No title";

  const questions = getQuestionsModified(formData.form_output.questions);

  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    questions.map((_: any) => ({ id: "", response: "" }))
  );

  const [error, setError] = useState("");

  const disabled: boolean = userAnswers.some((a) => !a);

  const buttonClassName = `h-8 w-8 rounded-full ${disabled ? "bg-neutral-700" : "bg-black"} text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300`;

  const setRatingAnswer = (id: string, index: number, rate: string) => {
    setUserAnswers((prev) => {
      const result = [...prev];
      result[index] = { id, response: rate };
      return result;
    });
  };

  const onSendClick = () => {
    if (disabled) {
      return;
    }

    const hasDuplicateRates = () =>
      new Set(userAnswers).size !== userAnswers.length;

    if (hasDuplicateRates()) {
      setError("Duplicated Values");
      return;
    }

    setError("");
  };

  return (
    <div className="flex flex-col m-2 rounded-3xl shadow-md border p-2">
      <p className="self-start m-2">
        <b>{title}</b>
      </p>

      <div className="flex flex-col px-4">
        {questions.map(({ id, question }: Question, index: number) => (
          <div key={"div" + question} className="flex gap-2">
            <p>{question}</p>
            <RatingComponent
              id={id}
              index={index}
              setAnswer={setRatingAnswer}
            />
          </div>
        ))}
      </div>

      <div className={`flex m-2 ${error ? "justify-between" : "justify-end"}`}>
        {error ? <p className="text-[#d32f2f] px-2">{error}</p> : null}
        <button className={buttonClassName} disabled={disabled}>
          <FiSend
            className={"h-5 w-7 rotate-45 rounded-full"}
            onClick={onSendClick}
          />
        </button>
      </div>
    </div>
  );
};

export default FormRateOrderComponent;
