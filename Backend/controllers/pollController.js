import { pollState } from "../state/pollState.js";

/* ---------------- HELPERS ---------------- */

const emitParticipants = (io) => {
  const participants = Object.entries(pollState.students).map(
    ([id, name]) => ({ id, name })
  );
  io.emit("participants-update", participants);
};

/* ---------------- STUDENTS ---------------- */

export const joinStudent = (socket, name, io) => {
  pollState.students[socket.id] = name;

  // Send active question to late joiner
  if (pollState.questionActive && pollState.currentQuestion) {
    socket.emit("new-question", {
      ...pollState.currentQuestion,
      questionStartTime: pollState.questionStartTime
    });
  }

  emitParticipants(io);
};

export const removeStudent = (socket, io) => {
  delete pollState.students[socket.id];
  delete pollState.answers[socket.id];
  emitParticipants(io);
};

export const kickStudent = (studentId, io) => {
  io.to(studentId).emit("kicked");
  delete pollState.students[studentId];
  delete pollState.answers[studentId];
  emitParticipants(io);
};

/* ---------------- POLL ---------------- */

export const askQuestion = (question, io) => {
  // Clear previous poll
  if (pollState.timer) {
    clearTimeout(pollState.timer);
    pollState.timer = null;
  }

  pollState.currentQuestion = question;
  pollState.answers = {}; // reset answers
  pollState.questionActive = true;
  pollState.questionStartTime = Date.now();

  io.emit("new-question", {
    ...question,
    questionStartTime: pollState.questionStartTime
  });

  // ⏱ Auto-end after 60s
  pollState.timer = setTimeout(() => {
    endPoll(io);
  }, 60000);
};

export const submitAnswer = (socket, answerIndex) => {
  if (!pollState.questionActive) return;

  // Store only submission state
  pollState.answers[socket.id] = answerIndex;
};

export const endPoll = (io) => {
  if (!pollState.questionActive) return;

  pollState.questionActive = false;

  io.emit("poll-ended");

  pollState.currentQuestion = null;
  pollState.answers = {};
  pollState.questionStartTime = null;

  if (pollState.timer) {
    clearTimeout(pollState.timer);
    pollState.timer = null;
  }
};
