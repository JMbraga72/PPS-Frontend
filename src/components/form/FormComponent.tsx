import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { Message } from "../../models/Message";
import { getQuestionsModified, processUserAnswers } from "./helpers";
import { Question } from "../../models/Question";
import RadioGroupComponent from "./RadioGroupComponent";
import { UserAnswer } from "../../models/UserAnswer";

interface FormComponentProps {
  message: Message;
  onSendClick: (formInput: string) => void;
}

const FormComponent = ({ message, onSendClick }: FormComponentProps) => {
  const formData = message.form_data ?? {};

  const title = formData.text ?? "No title";

  const questions: Question[] = getQuestionsModified(
    formData.form_output.questions
  );

  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    questions.map((_: any) => ({ id: "", question: "", response: "" }))
  );

  const disabled: boolean = userAnswers.some(
    (userAnswer) => !userAnswer.response
  );

  const [dataHasBeenSent, setDataHasBeenSent] = useState(false);

  const onInputChange = (
    id: string,
    question: string,
    index: number,
    value: string
  ) => {
    setUserAnswers((prev) => {
      const toRet = [...prev];
      toRet[index] = { id, question, response: value };
      return toRet;
    });
  };

  const onSubmitClick = async () => {
    if (disabled) {
      return;
    }

    const formInput = JSON.stringify(processUserAnswers(userAnswers));

    onSendClick(formInput);
    setDataHasBeenSent(true);
  };

  const buttonClassName = `h-8 w-8 rounded-full ${disabled ? "bg-neutral-700" : "bg-black"} text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300`;

  return (
    <div className="flex flex-col m-2 rounded-3xl shadow-md border p-2 items-start">
      <p className="m-2">
        <b>{title}</b>
      </p>

      {questions.map(({ id, question, answers }: Question, index: number) => {
        return (
          <div
            className="text-left my-2 mx-3 flex flex-col gap-1"
            key={"div" + question}
          >
            <p>
              {index + 1}. {question}
            </p>

            {answers.length === 0 && (
              <textarea
                className="border p-1"
                onChange={(e) =>
                  onInputChange(id, question, index, e.target.value)
                }
              />
            )}

            {answers.length > 0 && (
              <RadioGroupComponent
                key={`question-${id}`}
                id={id}
                questionIndex={index}
                question={question}
                answers={answers}
                onChange={onInputChange}
              />
            )}
          </div>
        );
      })}

      <div className="flex self-end m-2">
        {!dataHasBeenSent && (
          <button className={buttonClassName} disabled={disabled}>
            <FiSend
              className={"h-5 w-7 rotate-45 rounded-full"}
              onClick={onSubmitClick}
            />
          </button>
        )}
        {dataHasBeenSent && <p>Submitted!</p>}
      </div>
    </div>
  );
};

export default FormComponent;
