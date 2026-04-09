// components/EventLog.jsx
import { useEffect, useState } from "react";

export default function EventLog() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws");

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);

      setEvents((prev) => [data, ...prev.slice(0, 9)]);
    };

    return () => ws.close();
  }, []);

  return (
    <div className="bg-gray-900 p-4 rounded-2xl shadow-md">
      <h2 className="text-gray-300 mb-2">Recent Activity</h2>

      <div className="space-y-2">
        {events.map((e, index) => (
          <div key={index} className="text-sm text-gray-400">
            <span className="text-blue-400">{e.event}</span> - {e.timestamp}
          </div>
        ))}
      </div>
    </div>
  );
}