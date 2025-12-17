export default function Waiting() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      
      {/* Badge */}
      <div className="mb-6">
        <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-medium">
          Intervue Poll
        </span>
      </div>

      {/* Spinner */}
      <div className="mb-6">
        <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
      </div>

      {/* Text */}
      <p className="text-lg font-medium text-gray-700">
        Wait for the teacher to ask questions..
      </p>
    </div>
  );
}
