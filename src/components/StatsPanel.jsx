// components/StatsPanel.jsx
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

export default function StatsPanel() {
  const [inCount, setInCount] = useState(0);
  const [outCount, setOutCount] = useState(0);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws");

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);

      if (data.event === "INBOUND") {
        setInCount((prev) => prev + 1);
      } else {
        setOutCount((prev) => prev + 1);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div className="h-full p-6 bg-gray-900/40 backdrop-blur-lg flex flex-col gap-6">

      <h2 className="text-lg font-semibold text-blue-400">
        Analytics
      </h2>

      {/* INBOUND */}
      <div className="bg-gray-900 p-4 rounded-2xl shadow-lg">
        <div className="flex items-center gap-2 text-green-400">
          <ArrowDown size={18} />
          <span>Inbound</span>
        </div>
        <p className="text-3xl font-bold mt-2">{inCount}</p>
      </div>

      {/* OUTBOUND */}
      <div className="bg-gray-900 p-4 rounded-2xl shadow-lg">
        <div className="flex items-center gap-2 text-red-400">
          <ArrowUp size={18} />
          <span>Outbound</span>
        </div>
        <p className="text-3xl font-bold mt-2">{outCount}</p>
      </div>

      {/* NET */}
      <div className="bg-gradient-to-r from-blue-500/20 to-blue-700/20 p-4 rounded-2xl shadow-lg">
        <p className="text-sm text-gray-400">Net Inventory</p>
        <p className="text-4xl font-bold text-blue-400">
          {inCount - outCount}
        </p>
      </div>

    </div>
  );
}