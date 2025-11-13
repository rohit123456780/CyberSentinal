"use client";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type Metric = {
  id: number;
  name: string;
  value: string;
  status: "Healthy" | "Warning" | "Critical";
};

export default function SystemOverview() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [cpuData, setCpuData] = useState<{ time: string; value: number }[]>([]);
  const [memData, setMemData] = useState<{ time: string; value: number }[]>([]);

  // Function to simulate random system data
  const generateMetrics = () => {
    const cpu = Math.floor(Math.random() * 40) + 30;
    const mem = Math.floor(Math.random() * 50) + 40;

    const newMetrics: Metric[] = [
      { id: 1, name: "CPU Usage", value: `${cpu}%`, status: cpu < 75 ? "Healthy" : "Warning" },
      { id: 2, name: "Memory Usage", value: `${mem}%`, status: mem < 80 ? "Healthy" : "Warning" },
      { id: 3, name: "Network Activity", value: `${(Math.random() * 60).toFixed(2)} Mbps`, status: "Healthy" },
      { id: 4, name: "Firewall Status", value: "Active", status: "Healthy" },
      { id: 5, name: "IDS Sensor", value: "Operational", status: "Healthy" },
      { id: 6, name: "SIEM Integration", value: "Connected", status: "Healthy" },
    ];

    // Add points to graphs
    const time = new Date().toLocaleTimeString();
    setCpuData((prev) => [...prev.slice(-9), { time, value: cpu }]);
    setMemData((prev) => [...prev.slice(-9), { time, value: mem }]);
    setMetrics(newMetrics);
  };

  useEffect(() => {
    generateMetrics();
    const interval = setInterval(generateMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-[#0A0A0A] min-h-screen text-white">
      <h1 className="text-2xl font-bold text-cyber-green mb-6">System Overview</h1>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {metrics.map((m) => (
          <div
            key={m.id}
            className="bg-[#111] rounded-xl p-4 border border-gray-800 shadow-lg hover:border-cyber-green transition-all"
          >
            <h2 className="text-lg font-semibold mb-2">{m.name}</h2>
            <p className="text-xl font-bold text-cyber-green">{m.value}</p>
            <span
              className={`inline-block mt-2 px-3 py-1 text-sm rounded-full ${
                m.status === "Healthy"
                  ? "bg-green-800 text-green-300"
                  : m.status === "Warning"
                  ? "bg-yellow-800 text-yellow-300"
                  : "bg-red-800 text-red-300"
              }`}
            >
              {m.status}
            </span>
          </div>
        ))}
      </div>

      {/* Live charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CPU Chart */}
        <div className="bg-[#111] p-4 rounded-xl border border-gray-800 shadow-lg">
          <h2 className="text-lg font-semibold mb-3 text-cyber-green">CPU Usage (Live)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={cpuData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111",
                  border: "1px solid #444",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#32CD32"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Memory Chart */}
        <div className="bg-[#111] p-4 rounded-xl border border-gray-800 shadow-lg">
          <h2 className="text-lg font-semibold mb-3 text-cyber-green">Memory Usage (Live)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={memData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111",
                  border: "1px solid #444",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#FF4500"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
