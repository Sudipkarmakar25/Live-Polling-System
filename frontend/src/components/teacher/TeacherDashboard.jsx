import { useEffect } from "react";
import socket from "../../api/socket";
import { useDispatch, useSelector } from "react-redux";
import {
  setParticipants,
  setQuestion,
  setPollActive
} from "../../features/poll/pollSlice";
import CreatePoll from "./CreatePoll";
import Participants from "./Participants";

export default function TeacherDashboard() {
  const dispatch = useDispatch();
  const { pollActive } = useSelector((s) => s.poll);

  useEffect(() => {
    socket.on("participants-update", (list) => {
      dispatch(setParticipants(list));
    });

    socket.on("new-question", (q) => {
      dispatch(setQuestion(q));
      dispatch(setPollActive(true));
    });

    socket.on("poll-ended", () => {
      dispatch(setPollActive(false));
      dispatch(setQuestion(null));
    });

    return () => {
      socket.off("participants-update");
      socket.off("new-question");
      socket.off("poll-ended");
    };
  }, [dispatch]);

  return (
    <div className="max-w-5xl mx-auto p-8 space-y-6">
      <CreatePoll />
      <Participants />
    </div>
  );
}
