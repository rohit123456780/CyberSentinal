"use client";
import { useEffect, useState } from "react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const res = await fetch("/api/alerts");
        const data = await res.json();
        setAlerts(data);
      } catch (error) {
        console.error("Error fetching alerts:", error);
      }
    }

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000); // refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Live Security Alerts</h1>
      {alerts.length === 0 ? (
        <p>No alerts available.</p>
      ) : (
        <table className="min-w-full border border-gray-300 text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Severity</th>
              <th className="px-4 py-2">Source</th>
              <th className="px-4 py-2">Message</th>
              <th className="px-4 py-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id} className="border-t">
                <td className="px-4 py-2">{alert.id}</td>
                <td className="px-4 py-2">{alert.severity}</td>
                <td className="px-4 py-2">{alert.source}</td>
                <td className="px-4 py-2">{alert.message}</td>
                <td className="px-4 py-2">{alert.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

