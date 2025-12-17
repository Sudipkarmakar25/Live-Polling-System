export const pollState = {
  currentQuestion: null,
  answers: {}, // socketId -> answerIndex
  students: {}, // socketId -> name
  questionActive: false,
  questionStartTime: null,
  timer: null
};
