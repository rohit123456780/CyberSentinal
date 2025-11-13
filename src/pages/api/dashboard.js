export default function handler(req, res) {
  const data = {
    totalAlerts: 87,
    criticalAlerts: 5,
    activeFeeds: 12,
    systemHealth: "Operational",
    apiStatus: "Connected",
    lastUpdated: new Date().toLocaleString(),
  };
  res.status(200).json(data);
}
