export const formChooseAnswerExample = {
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
    text: "Choose options",
    form_output: {
      questions: [
        {
          question:
            "How many years of experience do you have applying knowledge, frameworks and models in Career Navigation?",
          answers: ["0", "1-3", "3-5", "5-10", "10-15", "15+"],
        },
        {
          question:
            "Evaluate your proficiency in applying knowledge, frameworks, and models in Career Navigation.",
          answers: [
            "1. I do not have knowledge or experience in this topic to provide meaningful input.",
            "2. I have a basic or theoretical understanding of the topic, and I do not feel confident offering guidance to others.",
            "3. I have applied my knowledge in real-world settings and feel confident sharing practical advice or supporting others in similar situations.",
            "4. I have deep experience in this area and regularly guide others either formally or informally through mentorship, coaching, thought leadership, or structured frameworks.",
            "5. I actively contribute to shaping the field through research, keynotes, publications, or mentoring. I offer trusted and innovative guidance.",
            "6. I have contributed proven novel ideas and research to this field.",
          ],
        },
      ],
    },
  },
};
