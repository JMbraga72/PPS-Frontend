import { FiSend } from "react-icons/fi";
import { Message } from "../models/Message";
import { useState } from "react";

interface FormComponentProps {
  message: Message;
}

const FormComponent = ({ message }: FormComponentProps) => {
  const questions: string[] = message.form_output ?? [];

  const [answers, setAnswers] = useState<string[]>(questions.map((_) => ""));

  const disabled: boolean = answers.some((a) => !a);

  const onInputChange = (value: string, index: number) => {
    setAnswers((prev) => {
      const toRet = [...prev];
      toRet[index] = value;
      return toRet;
    });
  };

  const buttonClassName = `h-8 w-8 rounded-full ${disabled ? "bg-neutral-700" : "bg-black"} text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300`;

  return (
    <div className="flex flex-col m-2 rounded-3xl shadow-md border p-2">
      {questions.map((question, index) => {
        return (
          <div className="text-left my-2 mx-3 flex flex-col gap-1">
            {question}
            <textarea
              className="border p-1"
              onChange={(e) => onInputChange(e.target.value, index)}
            />
          </div>
        );
      })}

      <div className="flex justify-end m-2">
        <button className={buttonClassName} disabled={disabled}>
          <FiSend className={"h-5 w-7 rotate-45 rounded-full"} />
        </button>
      </div>
    </div>
  );
};

export default FormComponent;
