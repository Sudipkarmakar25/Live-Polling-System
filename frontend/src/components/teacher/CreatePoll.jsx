import { useState, useEffect } from "react";
import socket from "../../api/socket";
import { useSelector } from "react-redux";

export default function CreatePoll() {
  const {
    pollActive,
    question: activeQuestion,
  } = useSelector((s) => s.poll);

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
  ]);

  // lock question & options when poll is active
  useEffect(() => {
    if (pollActive && activeQuestion) {
      setQuestion(activeQuestion.text);
      setOptions(activeQuestion.options);
    }
  }, [pollActive, activeQuestion]);

  const handleOptionChange = (i, value) => {
    const copy = [...options];
    copy[i].text = value;
    setOptions(copy);
  };

  const markCorrect = (i) => {
    setOptions(
      options.map((o, idx) => ({
        ...o,
        isCorrect: idx === i,
      }))
    );
  };

  const addOption = () => {
    if (pollActive) return;
    setOptions([...options, { text: "", isCorrect: false }]);
  };

  const askQuestion = () => {
    if (pollActive) return;

    const validOptions = options.filter((o) => o.text.trim());
    if (validOptions.length < 2) return;

    if (!validOptions.some((o) => o.isCorrect)) {
      alert("Select correct answer");
      return;
    }

    socket.emit("ask-question", {
      text: question,
      options: validOptions,
    });
  };

  const nextQuestion = () => {
    socket.emit("end-poll");

    setQuestion("");
    setOptions([
      { text: "", isCorrect: false },
      { text: "", isCorrect: false },
    ]);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-6">
      <h2 className="text-xl font-semibold">Create Poll</h2>
      <textarea
        disabled={pollActive}
        className="w-full border p-3 rounded"
        placeholder="Type your question here"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      {options.map((opt, i) => (
        <div key={i} className="flex items-center gap-4">
          <input
            disabled={pollActive}
            className="flex-1 border p-2 rounded"
            placeholder={`Option ${i + 1}`}
            value={opt.text}
            onChange={(e) => handleOptionChange(i, e.target.value)}
          />
          <input
            type="radio"
            disabled={pollActive}
            checked={opt.isCorrect}
            onChange={() => markCorrect(i)}
          />
        </div>
      ))}

      {!pollActive && (
        <button
          onClick={addOption}
          className="border border-purple-600 text-purple-600 px-4 py-2 rounded"
        >
          + Add Option
        </button>
      )}

      <div className="flex justify-end gap-4">
        <button
          disabled={pollActive}
          onClick={askQuestion}
          className="bg-purple-600 text-white px-6 py-2 rounded disabled:opacity-50"
        >
          Ask Question
        </button>

        {pollActive && (
          <button
            onClick={nextQuestion}
            className="bg-purple-600 text-white px-6 py-2 rounded"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
}
