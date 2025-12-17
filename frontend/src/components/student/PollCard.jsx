import { useEffect, useState } from "react";
import socket from "../../api/socket";
import { useDispatch, useSelector } from "react-redux";
import {
  setQuestion,
  setKicked,
  setTimeLeft,
} from "../../features/poll/pollSlice";
import Waiting from "./Waiting";
import Kicked from "./Kicked";

export default function PollCard() {
  const dispatch = useDispatch();
  const { question, kicked, timeLeft } = useSelector(
    (s) => s.poll
  );

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let interval;

    socket.on("new-question", (q) => {
      dispatch(setQuestion(q));
      setSelectedIndex(null);
      setSubmitted(false);

      dispatch(setTimeLeft(60));

      interval = setInterval(() => {
        const elapsed = Math.floor(
          (Date.now() - q.questionStartTime) / 1000
        );
        const remaining = Math.max(60 - elapsed, 0);

        dispatch(setTimeLeft(remaining));

        if (remaining === 0) clearInterval(interval);
      }, 1000);
    });

    socket.on("poll-ended", () => {
      clearInterval(interval);
      dispatch(setTimeLeft(0));
      setTimeout(() => dispatch(setQuestion(null)), 1000);
    });

    socket.on("kicked", () => {
      dispatch(setKicked());
    });

    return () => {
      clearInterval(interval);
      socket.off("new-question");
      socket.off("poll-ended");
      socket.off("kicked");
    };
  }, [dispatch]);

  // 🚫 KICKED → REDIRECT
  if (kicked) return <Kicked />;

  if (!question) return <Waiting />;

  const submitAnswer = () => {
    if (submitted || selectedIndex === null) return;
    socket.emit("submit-answer", selectedIndex);
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl mx-auto mt-20 bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between mb-4 text-sm text-gray-500">
        <span>Time left: {timeLeft}s</span>
        {timeLeft <= 10 && timeLeft > 0 && (
          <span className="text-red-600 font-semibold">
            Hurry up!
          </span>
        )}
      </div>

      <h2 className="font-semibold mb-6 text-lg">
        {question.text}
      </h2>

      <div className="space-y-3">
        {question.options.map((opt, index) => {
          let style = "border-gray-300 bg-white";

          if (submitted) {
            if (opt.isCorrect) {
              style = "border-green-600 bg-green-50";
            } else if (selectedIndex === index) {
              style = "border-red-600 bg-red-50";
            }
          } else if (selectedIndex === index) {
            style = "border-purple-600 bg-purple-50";
          }

          return (
            <button
              key={index}
              disabled={submitted || timeLeft === 0}
              onClick={() => setSelectedIndex(index)}
              className={`w-full p-3 rounded border text-left transition ${style}`}
            >
              {opt.text}
            </button>
          );
        })}
      </div>

      <button
        onClick={submitAnswer}
        disabled={
          submitted || selectedIndex === null || timeLeft === 0
        }
        className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-lg disabled:opacity-50"
      >
        Submit
      </button>
    </div>
  );
}
