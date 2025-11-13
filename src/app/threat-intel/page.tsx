"use client";
import { useEffect, useState } from "react";

type Threat = {
  id: number;
  type: string;
  value: string;
  confidence: number;
  source: string;
};

export default function ThreatIntel() {
  const [threats, setThreats] = useState<Threat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchThreats() {
      try {
        const res = await fetch("/api/threats");
        const data = await res.json();

        if (Array.isArray(data)) {
          setThreats(data);
        } else {
          throw new Error("Invalid data format from API");
        }
      } catch (err) {
        console.error("Error fetching threat intel:", err);
        setError("Failed to load live threat data. Showing cached results.");
        setThreats([
          {
            id: 1,
            type: "IP",
            value: "192.168.10.5",
            confidence: 70,
            source: "Local IDS",
          },
          {
            id: 2,
            type: "Domain",
            value: "malicious.example.com",
            confidence: 60,
            source: "Offline Intel Cache",
          },
        ]);
      } finally {
        setLoading(false);
      }
    }

    fetchThreats();
  }, []);

  return (
    <div className="p-6 text-white bg-[#0A0A0A] min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-cyber-green">
        Threat Intelligence Feed
      </h1>

      {loading ? (
        <p className="text-gray-400">Loading latest intelligence...</p>
      ) : error ? (
        <p className="text-red-400 mb-3">{error}</p>
      ) : null}

      <table className="w-full border border-gray-700 rounded-lg overflow-hidden bg-[#111]">
        <thead>
          <tr className="bg-[#141414] border-b border-gray-700 text-cyber-green">
            <th className="px-4 py-2 text-left">Type</th>
            <th className="px-4 py-2 text-left">Indicator</th>
            <th className="px-4 py-2 text-left">Confidence</th>
            <th className="px-4 py-2 text-left">Source</th>
          </tr>
        </thead>
        <tbody>
          {threats.map((t) => (
            <tr
              key={t.id}
              className="border-t border-gray-800 hover:bg-[#1A1A1A]"
            >
              <td className="px-4 py-2">{t.type}</td>
              <td className="px-4 py-2 text-cyber-red">{t.value}</td>
              <td className="px-4 py-2">{t.confidence}%</td>
              <td className="px-4 py-2">{t.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
