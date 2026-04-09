// components/ThroughputChart.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "10:00", in: 10, out: 5 },
  { time: "11:00", in: 20, out: 8 },
  { time: "12:00", in: 15, out: 12 },
];

export default function ThroughputChart() {
  return (
    <div className="bg-gray-900 p-4 rounded-2xl shadow-md">
      <h2 className="text-gray-300 mb-2">Throughput</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Line type="monotone" dataKey="in" stroke="#4ade80" />
          <Line type="monotone" dataKey="out" stroke="#f87171" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}