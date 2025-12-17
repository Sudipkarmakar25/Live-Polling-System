import { useDispatch } from "react-redux";
import { setName } from "../../features/auth/authSlice";
import { useState } from "react";
import socket from "../../api/socket";
import PollCard from "./PollCard";

export default function StudentJoin() {
  const [name, setLocalName] = useState("");
  const [joined, setJoined] = useState(false);
  const dispatch = useDispatch();

  if (!joined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-md text-center px-6">
          
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-medium">
              Intervue Poll
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-semibold mb-2">
            Let’s Get Started
          </h1>

          <p className="text-gray-500 mb-8">
            If you’re a student, you’ll be able to submit your answers,
            participate in live polls, and see how your responses compare with your classmates
          </p>

          {/* Input */}
          <div className="text-left mb-6">
            <label className="block text-sm font-medium mb-1">
              Enter your Name
            </label>
            <input
              className="w-full border rounded-lg px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your name"
              value={name}
              onChange={(e) => setLocalName(e.target.value)}
            />
          </div>

          {/* Continue Button */}
          <button
            disabled={!name.trim()}
            onClick={() => {
              dispatch(setName(name));
              socket.emit("join", name);
              setJoined(true);
            }}
            className="w-full bg-purple-600 text-white py-3 rounded-full text-lg font-medium
                       disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return <PollCard />;
}
