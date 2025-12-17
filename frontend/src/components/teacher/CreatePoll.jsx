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
    <div className="bg-white rounded-xl shadow p-8 space-y-8">
      <h2 className="text-2xl font-semibold text-gray-900">
        Create Poll
      </h2>

      {/* Question */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Enter your question
        </label>
        <textarea
          disabled={pollActive}
          className="w-full border rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-100"
          rows={3}
          placeholder="Type your question here"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </div>

      {/* Options */}
      <div className="space-y-4">
        <div className="flex justify-between text-sm font-medium text-gray-600">
          <span>Edit Options</span>
          <span>Is it Correct?</span>
        </div>

        {options.map((opt, i) => (
          <div
            key={i}
            className="flex items-center gap-4"
          >
            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-medium">
              {i + 1}
            </div>

            <input
              disabled={pollActive}
              className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-100"
              placeholder={`Option ${i + 1}`}
              value={opt.text}
              onChange={(e) =>
                handleOptionChange(i, e.target.value)
              }
            />

            <input
              type="radio"
              disabled={pollActive}
              checked={opt.isCorrect}
              onChange={() => markCorrect(i)}
              className="w-4 h-4 accent-purple-600"
            />
          </div>
        ))}
      </div>

      {!pollActive && (
        <button
          onClick={addOption}
          className="border border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition"
        >
          + Add Option
        </button>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-4">
        <button
          disabled={pollActive}
          onClick={askQuestion}
          className="bg-purple-600 text-white px-8 py-3 rounded-full font-medium hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Ask Question
        </button>

        {pollActive && (
          <button
            onClick={nextQuestion}
            className="bg-purple-600 text-white px-8 py-3 rounded-full font-medium hover:bg-purple-700 transition"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
}
