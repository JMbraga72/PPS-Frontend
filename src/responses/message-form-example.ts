export const formResponseExample = {
  id: "1d2581ba-2d12-47ec-8d7a-9fcea199c527-ConversationalAIConfig",
  token: "",
  auth_flag: "AUTHENTICATION_SUCCESS",
  session_flag: "SESSION_VALID",
  all_agents_messages: [
    "**Agent Regulator**: Inappropriate content was not detected in the message.",
    "**Agent ETLFacilitator_1**: ETL was performed successfuly.",
    "**Agent Interpreter**: It was detected the intent: Greetings.",
    "**Agent Converser**: Good morning! I'm MI, your Mutual Intelligence Expert. How can I assist you today with your career or financial queries?",
  ],
  RAG_flag: "",
  end_chat: "",
  output_type: "form",
  form_data: {
    text: "Please fill the answers to these questions",
    form_output: {
      questions: {
        "1": { question: "Question Nr 1?", answers: [] },
        "2": { question: "Question Nr 2?", answers: [] },
        "3": { question: "Question Nr 3?", answers: [] },
      },
    },
  },
};
