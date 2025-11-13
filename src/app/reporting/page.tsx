'use client';
import { useState, useEffect } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';
import { Button } from '@/components/ui/button';

export default function ReportingPage() {
  const [reportData, setReportData] = useState([]);

  // Fetch alerts data for report generation
  useEffect(() => {
    async function fetchReports() {
      try {
        const res = await fetch('/api/alerts');
        const data = await res.json();
        setReportData(data);
      } catch (error) {
        console.error('Failed to load report data:', error);
      }
    }
    fetchReports();
  }, []);

  // Count alert types
  const severityCounts = reportData.reduce(
    (acc, alert) => {
      acc[alert.severity] = (acc[alert.severity] || 0) + 1;
      return acc;
    },
    { Critical: 0, High: 0, Medium: 0, Low: 0 }
  );

  const doughnutData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        data: [
          severityCounts.Critical,
          severityCounts.High,
          severityCounts.Medium,
          severityCounts.Low,
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: reportData.slice(0, 10).map(a =>
      new Date(a.timestamp).toLocaleTimeString()
    ),
    datasets: [
      {
        label: 'Alerts Over Time',
        data: reportData.slice(0, 10).map((_, idx) => 10 - idx),
        borderColor: 'rgba(59,130,246,1)',
        backgroundColor: 'rgba(59,130,246,0.3)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <h1 className="text-2xl font-bold text-green-400 mb-6">Reporting & Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-3 text-green-300">Alert Severity Distribution</h2>
          <Doughnut data={doughnutData} />
        </div>

        <div className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-3 text-green-300">Alerts Timeline</h2>
          <Line data={lineData} />
        </div>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h2 className="text-lg font-semibold text-green-300 mb-3">Generate & Export Report</h2>
        <p className="text-sm mb-4 text-gray-400">
          Generate PDF or CSV summary of all alerts for audit or compliance.
        </p>
        <div className="flex space-x-4">
          <Button variant="default" className="bg-green-500 hover:bg-green-600">Download PDF</Button>
          <Button variant="secondary" className="bg-blue-500 hover:bg-blue-600">Download CSV</Button>
        </div>
      </div>
    </main>
  );
}
