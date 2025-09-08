import { FiSend } from "react-icons/fi";
import { Message } from "../../models/Message";
import { useState } from "react";
import RatingComponent from "./RatingComponent";
import { getQuestionsModified, processUserAnswers } from "./helpers";
import { Question } from "../../models/Question";
import { UserAnswer } from "../../models/UserAnswer";

interface FormRateOrderComponentProps {
  message: Message;
  onSendClick: (formInput: string) => void;
}

const FormRateOrderComponent = ({
  message,
  onSendClick,
}: FormRateOrderComponentProps) => {
  const formData = message.form_data ?? {};

  const title = message.form_data?.text ?? "No title";

  const questions = getQuestionsModified(formData.form_output.questions);

  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    questions.map((_: any) => ({ id: "", question: "", response: "" }))
  );

  const [error, setError] = useState("");

  const disabled: boolean = userAnswers.some(
    (userAnswer) => !userAnswer.response
  );

  const [dataHasBeenSent, setDataHasBeenSent] = useState(false);

  const buttonClassName = `h-8 w-8 rounded-full ${disabled ? "bg-neutral-700" : "bg-black"} text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300`;

  const setRatingAnswer = (
    id: string,
    question: string,
    index: number,
    rate: string
  ) => {
    setUserAnswers((prev) => {
      const result = [...prev];
      result[index] = { id, question, response: rate };
      return result;
    });
  };

  const onSubmitClick = () => {
    if (disabled) {
      return;
    }

    const hasDuplicateRates = () =>
      new Set(userAnswers).size !== userAnswers.length;

    if (hasDuplicateRates()) {
      setError(
        "There is answers with same order. Please select distinct answers."
      );
      return;
    }

    setError("");

    const formInput = JSON.stringify(processUserAnswers(userAnswers));

    onSendClick(formInput);
    setDataHasBeenSent(true);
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
              question={question}
              index={index}
              setAnswer={setRatingAnswer}
            />
          </div>
        ))}
      </div>

      <div className={`flex m-2 ${error ? "justify-between" : "self-end"}`}>
        {error ? <p className="text-[#d32f2f] px-2">{error}</p> : null}
        {!dataHasBeenSent && (
          <button className={buttonClassName} disabled={disabled}>
            <FiSend
              className={"h-5 w-7 rotate-45 rounded-full"}
              onClick={onSubmitClick}
            />
          </button>
        )}
        {dataHasBeenSent && <p>Form data has been sent!</p>}
      </div>
    </div>
  );
};

export default FormRateOrderComponent;
