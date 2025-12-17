import { useSelector } from "react-redux";
import socket from "../../api/socket";

export default function Participants() {
  const participants = useSelector(
    (state) => state.poll.participants
  );

  const kickOut = (id) => {
    socket.emit("kick", id);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-3">Participants</h3>

      {participants.length === 0 && (
        <p className="text-gray-400">No students joined yet</p>
      )}

      {participants.map((p) => (
        <div
          key={p.id}
          className="flex justify-between items-center py-1"
        >
          <span>{p.name}</span>

          <button
            onClick={() => kickOut(p.id)}
            className="text-blue-600 hover:underline text-sm"
          >
            Kick out
          </button>
        </div>
      ))}
    </div>
  );
}
