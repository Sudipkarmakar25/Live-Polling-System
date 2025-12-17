export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90"
    >
      {children}
    </button>
  );
}
