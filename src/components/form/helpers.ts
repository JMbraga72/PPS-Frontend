import { Question } from "../../models/Question";
import { UserAnswer } from "../../models/UserAnswer";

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

export const processUserAnswers = (userAnswers: UserAnswer[]) => {
  const toRet: any = {};

  userAnswers.forEach(({ id, question, response }) => {
    toRet[id] = {
      question,
      answer: response,
    };
  });

  return toRet;
};
