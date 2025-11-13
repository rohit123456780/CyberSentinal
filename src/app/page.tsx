// Dependencies (install via npm or yarn):
//   - react-chartjs-2 (for the alert activity chart)
//   - chart.js (peer dependency of react-chartjs-2)
//   - react-countup (for animated severity counters)
//   - tailwindcss (for styling, assume already set up)
//   - next/link (for navigation links, part of Next.js)
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import CountUp from 'react-countup';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

export default function DashboardPage() {
  const [alerts, setAlerts] = useState([]);
  const [chartDataset, setChartDataset] = useState({
    labels: [],
    datasets: [{
      label: 'Alerts',
      data: [],
      backgroundColor: 'rgba(34,197,94,0.5)',
      borderColor: 'rgba(34,197,94,1)',
      fill: true,
      tension: 0.3,
    }],
  });

  // Fetch alerts and update data every 5 seconds
  useEffect(() => {
    let isMounted = true;
    async function fetchAlerts() {
      try {
        const res = await fetch('/api/alerts');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        if (!isMounted) return;

        setAlerts(data);
        // Update chart data
        const nowLabel = new Date().toLocaleTimeString();
        setChartDataset(prev => {
          const newLabels = [...prev.labels, nowLabel];
          const newData = [...prev.datasets[0].data, data.length];
          // Limit to last 12 entries (last minute if interval=5s)
          if (newLabels.length > 12) {
            newLabels.shift();
            newData.shift();
          }
          return {
            labels: newLabels,
            datasets: [{
              ...prev.datasets[0],
              data: newData,
            }],
          };
        });
      } catch (error) {
        console.error('Failed to fetch alerts:', error);
      }
    }
    // Initial fetch
    fetchAlerts();
    // Set interval
    const interval = setInterval(fetchAlerts, 5000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Count alert severities
  const counts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  alerts.forEach(alert => {
    if (alert.severity && counts[alert.severity] !== undefined) {
      counts[alert.severity]++;
    }
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, ticks: { color: '#D1D5DB' } },
      x: { ticks: { color: '#D1D5DB' } },
    },
    plugins: {
      legend: { labels: { color: '#D1D5DB' } },
    },
  };

  return (
    <main className="min-h-screen bg-gray-900 p-6 text-gray-200">
      {/* Header / Navigation */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-green-400">CyberSentinal Dashboard</h1>
        <nav className="flex space-x-4">
         <Link href="/alerts" className="hover:text-white">Alerts</Link>
         <Link href="/threat-intel" className="hover:text-white">Threat Intel</Link>
        <Link href="/dashboard" className="text-green-400 hover:text-white">Dashboard</Link>
      </nav>
     </div>

      {/* Severity Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
          <span className="text-red-500 text-lg">Critical</span>
          <span className="text-3xl font-semibold text-red-400">
            <CountUp end={counts.Critical} duration={0.8} />
          </span>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
          <span className="text-red-500 text-lg">High</span>
          <span className="text-3xl font-semibold text-red-400">
            <CountUp end={counts.High} duration={0.8} />
          </span>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
          <span className="text-yellow-500 text-lg">Medium</span>
          <span className="text-3xl font-semibold text-yellow-400">
            <CountUp end={counts.Medium} duration={0.8} />
          </span>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
          <span className="text-green-500 text-lg">Low</span>
          <span className="text-3xl font-semibold text-green-400">
            <CountUp end={counts.Low} duration={0.8} />
          </span>
        </div>
      </div>

      {/* Activity Chart & Threat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Alert Activity Chart */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-green-400 mb-2">Alert Activity</h2>
          <div className="h-64">
            <Line data={chartDataset} options={chartOptions} />
          </div>
        </div>
        {/* Live Threat Map */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-green-400 mb-2">Live Threat Map</h2>
          <iframe
            src="https://threatmap.checkpoint.com/ThreatPortal/livemap.html"
            title="Live Cyber Threat Map"
            className="w-full h-64 rounded-md"
          ></iframe>
        </div>
      </div>

      {/* Live Alerts Table */}
      <div className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold text-green-400 mb-2">Latest Alerts</h2>
        <table className="min-w-full table-auto text-left">
          <thead>
            <tr className="text-xs font-medium uppercase tracking-wide text-gray-300 bg-gray-800">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Time</th>
              <th className="px-4 py-2">Severity</th>
              <th className="px-4 py-2">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {alerts.map((alert, idx) => (
              <tr key={idx} className="hover:bg-gray-700">
                <td className="px-4 py-2">{alert.id || idx+1}</td>
                <td className="px-4 py-2">{new Date(alert.timestamp).toLocaleString()}</td>
                <td className="px-4 py-2">
                  <span className={
                    alert.severity === 'Critical' ? 'text-red-400' :
                    alert.severity === 'High'     ? 'text-red-300' :
                    alert.severity === 'Medium'   ? 'text-yellow-300' :
                    'text-green-300'
                  }>
                    {alert.severity}
                  </span>
                </td>
                <td className="px-4 py-2">{alert.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
