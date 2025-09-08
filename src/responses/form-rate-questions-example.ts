export const formRateOrderResponseExample = {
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
  output_type: "form_rate_order",
  form_data: {
    text: "Based on the forms you just completed, please select the top territories (Minimum 1, Maximum 5) that you would be most comfortable to share your lived experience and expertise on. Please put them in order of priority.",
    form_output: {
      questions: {
        "1": { question: "Work & Career", answers: ["1", "2", "3", "4", "5"] },
        "2": {
          question: "Wellness & Health",
          answers: ["1", "2", "3", "4", "5"],
        },
        "3": {
          question: "Personal Growth & Life Experience",
          answers: ["1", "2", "3", "4", "5"],
        },
        "4": {
          question: "Community Upliftment",
          answers: ["1", "2", "3", "4", "5"],
        },
        "5": {
          question: "Creative & Passion Areas",
          answers: ["1", "2", "3", "4", "5"],
        },
      },
    },
  },
};
