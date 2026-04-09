// components/Navbar.jsx
export default function Navbar() {
  return (
    <div className="w-full bg-gray-900 p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold text-blue-400">
        Smart Warehouse Dashboard
      </h1>

      <div className="text-gray-400 text-sm">
        Live Monitoring ● Active
      </div>
    </div>
  );
}