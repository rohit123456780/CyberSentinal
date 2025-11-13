"use client";
import { useState } from "react";

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState([
    { id: 1, name: "Unauthorized Login Attempt", status: "Open" },
    { id: 2, name: "Malware Infection", status: "Investigating" },
    { id: 3, name: "Data Leak", status: "Resolved" },
  ]);

  function updateStatus(id: number, newStatus: string) {
    setIncidents(incidents.map(i => i.id === id ? { ...i, status: newStatus } : i));
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Incident Management</h1>
      <table className="min-w-full border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2">Incident</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((i) => (
            <tr key={i.id} className="border-t">
              <td className="px-4 py-2">{i.name}</td>
              <td className="px-4 py-2">{i.status}</td>
              <td className="px-4 py-2 space-x-2">
                <button onClick={() => updateStatus(i.id, "Open")} className="bg-gray-700 text-white px-3 py-1 rounded">Open</button>
                <button onClick={() => updateStatus(i.id, "Investigating")} className="bg-yellow-500 text-white px-3 py-1 rounded">Investigating</button>
                <button onClick={() => updateStatus(i.id, "Resolved")} className="bg-green-600 text-white px-3 py-1 rounded">Resolved</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

