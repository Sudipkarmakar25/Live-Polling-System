import { useDispatch } from "react-redux";
import { setRole } from "../features/auth/authSlice";
import { useState } from "react";

export default function RoleSelect() {
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleContinue = () => {
    if (!selectedRole) return;
    dispatch(setRole(selectedRole));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-3xl w-full text-center px-6">
        
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-medium">
            Intervue Poll
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-semibold mb-3">
          Welcome to the <span className="font-bold">Live Polling System</span>
        </h1>

        <p className="text-gray-500 mb-10">
          Please select the role that best describes you to begin using the live polling system
        </p>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          {/* Student Card */}
          <div
            onClick={() => setSelectedRole("student")}
            className={`cursor-pointer border rounded-xl p-6 text-left transition
              ${
                selectedRole === "student"
                  ? "border-purple-600 shadow-md bg-purple-200"
                  : "border-gray-200 hover:border-purple-400"
              }`}
          >
            <h3 className="text-lg font-semibold mb-2">I’m a Student</h3>
            <p className="text-gray-500 text-sm">
              Participate in live polls, submit answers, and view results in real-time.
            </p>
          </div>

          {/* Teacher Card */}
          <div
            onClick={() => setSelectedRole("teacher")}
            className={`cursor-pointer border rounded-xl p-6 text-left transition
              ${
                selectedRole === "teacher"
                  ? "border-purple-600 shadow-md bg-purple-200"
                  : "border-gray-200 hover:border-purple-400 "
              }`}
          >
            <h3 className="text-lg font-semibold mb-2">I’m a Teacher</h3>
            <p className="text-gray-500 text-sm">
              Create polls, manage participants, and view live poll results.
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!selectedRole}
          className="bg-purple-600 text-white px-10 py-3 rounded-full text-lg font-medium
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
