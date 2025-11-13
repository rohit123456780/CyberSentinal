export default function handler(req, res) {
  const fakeSystemStats = {
    totalAlerts: 128,
    criticalAlerts: 8,
    highAlerts: 22,
    uptime: "3 days, 14 hours",
    apiStatus: "Online ✅",
    systemLoad: 42,
    memoryUsage: 67,
  };
  res.status(200).json(fakeSystemStats);
}
