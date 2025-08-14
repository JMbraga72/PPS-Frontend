import { FiSend } from "react-icons/fi";
import { Message } from "../models/Message";
import { useState } from "react";
import { PluginMeta } from "../models/requests/PluginApi";
import { BACKEND_URL } from "../constants";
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

  const onSubmitClick = async () => {
    if (!activedPlugin) {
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
    formData.append("form_input", JSON.stringify(answers));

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
function getFormattedTimestamp(): string | Blob {
  throw new Error("Function not implemented.");
}
