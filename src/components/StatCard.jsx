// components/StatCard.jsx
export default function StatCard({ title, value, color }) {
  return (
    <div className="bg-gray-900 p-5 rounded-2xl shadow-md w-full">
      <h2 className="text-gray-400 text-sm">{title}</h2>
      <p className={`text-3xl font-bold mt-2 ${color}`}>
        {value}
      </p>
    </div>
  );
}