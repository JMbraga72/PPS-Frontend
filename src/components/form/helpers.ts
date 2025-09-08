import { Question } from "../../models/Question";

export const getQuestionsModified = (questions: any): Question[] => {
  const questionsArray: Question[] = [];

  for (let key in questions) {
    questionsArray.push({
      id: key,
      question: questions[key].question,
      answers: questions[key].answers,
    });
  }

  return questionsArray;
};
