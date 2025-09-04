import { FiSend } from "react-icons/fi";
import { Message } from "../../models/Message";
import { useState } from "react";
import { PluginMeta } from "../../models/requests/PluginApi";
import { BACKEND_URL } from "../../constants";
import axios from "axios";

interface FormComponentProps {
  message: Message;
  activedPlugin: PluginMeta | null;
  sessionId: string;
  token: string;
  selectedLanguage: string;
}

const FormComponent = ({
  message,
  activedPlugin,
  sessionId,
  token,
  selectedLanguage,
}: FormComponentProps) => {
  const formData = message.form_data ?? {};

  const title = message.form_data?.text ?? "No title";

  const questions = formData.form_output.questions ?? [];

  const [userAnswers, setUserAnswers] = useState<string[]>(
    questions.map((_: any) => "")
  );

  const disabled: boolean = userAnswers.some((a) => !a);

  const onInputChange = (value: string, index: number) => {
    setUserAnswers((prev) => {
      const toRet = [...prev];
      toRet[index] = value;
      return toRet;
    });
  };

  const onSubmitClick = async () => {
    if (!activedPlugin || disabled) {
      return;
    }

    const formData = new FormData();

    formData.append("session_id", sessionId);
    formData.append("token", token);
    formData.append("language", selectedLanguage);
    formData.append("body", "");
    formData.append("timestamp", getFormattedTimestamp());
    formData.append(
      "orch_config_id",
      activedPlugin?.PluginKeys.orch_config_id ?? ""
    );
    formData.append(
      "orch_config_key",
      activedPlugin?.PluginKeys.orch_config_key ?? ""
    );
    formData.append("form_input", JSON.stringify(userAnswers));

    try {
      const response = await axios.post(`${BACKEND_URL}/message`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*", // WARNING -> THIS MUST HAVE THE URL/message OF THE ORCHESTRATOR. ELSE IT MIGHT BE PRONE TO ERRORS.
        },
        timeout: 10000000,
      });
    } catch (error) {
      console.error("Error on Posting to /message:", error);
    }
  };

  const buttonClassName = `h-8 w-8 rounded-full ${disabled ? "bg-neutral-700" : "bg-black"} text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300`;

  return (
    <div className="flex flex-col m-2 rounded-3xl shadow-md border p-2">
      <p className="self-start m-2">
        <b>{title}</b>
      </p>
      {questions.map(({ question, answers }: any, index: number) => {
        return (
          <div
            className="text-left my-2 mx-3 flex flex-col gap-1"
            key={"div" + question}
          >
            <p>{question}</p>

            {answers.length === 0 && (
              <textarea
                className="border p-1"
                onChange={(e) => onInputChange(e.target.value, index)}
              />
            )}

            {answers.length > 0 && (
              <div className="flex flex-col">
                {answers.map((answer: string) => (
                  <div className="flex gap-2">
                    <input type="radio" value={answer} />
                    <label>{answer}</label>
                  </div>
                ))}
              </div>
            )}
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
function getFormattedTimestamp(): string | Blob {
  throw new Error("Function not implemented.");
}
