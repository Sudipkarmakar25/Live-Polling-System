export default function Kicked() {
  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md px-6">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-600 text-sm font-medium mb-6">
          <span className="text-lg">✦</span>
          Intervue Poll
        </div>

        {/* Title */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-3">
          You’ve been Kicked out !
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed">
          Looks like the teacher had removed you from the poll system.
          <br />
          Please try again sometime.
        </p>
      </div>
    </div>
  );
}
