import { pollState } from "../state/pollState.js";
import {
  joinStudent,
  removeStudent,
  kickStudent,
  askQuestion,
  submitAnswer,
  endPoll
} from "../controllers/pollController.js";

export default function setupSocket(io) {
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    // 🔑 SEND CURRENT PARTICIPANTS TO NEW CONNECTION
    socket.emit(
      "participants-update",
      Object.entries(pollState.students).map(
        ([id, name]) => ({ id, name })
      )
    );

    socket.on("join", (name) => {
      joinStudent(socket, name, io);
    });

    socket.on("ask-question", (q) => {
      askQuestion(q, io);
    });

    socket.on("submit-answer", (a) => {
      submitAnswer(socket, a, io);
    });

    socket.on("end-poll", () => {
      endPoll(io);
    });

    socket.on("kick", (id) => {
      kickStudent(id, io);
    });

    socket.on("disconnect", () => {
      removeStudent(socket, io);
      console.log("Disconnected:", socket.id);
    });
  });
}
