import { useEffect, useState } from "react";

export default function Dashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchAlerts() {
      const res = await fetch("/api/alerts");
      const data = await res.json();
      setAlerts(data);
    }
    fetchAlerts();
  }, []);

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">Active Alerts</h2>
      <ul>
        {alerts.map((alert) => (
          <li key={alert.id} className="mb-2">
            <span className="font-semibold text-red-500">{alert.severity}</span> — {alert.message} ({alert.time})
          </li>
        ))}
      </ul>
    </div>
  );
}
