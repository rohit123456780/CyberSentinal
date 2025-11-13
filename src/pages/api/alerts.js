let alertId = 4;
let alerts = [
  {
    id: 1,
    severity: "Critical",
    source: "Firewall",
    description: "Port scan detected",
    timestamp: new Date("2025-11-12T14:32:00Z").toISOString(),
  },
  {
    id: 2,
    severity: "High",
    source: "IDS",
    description: "Suspicious outbound traffic",
    timestamp: new Date("2025-11-12T14:35:00Z").toISOString(),
  },
  {
    id: 3,
    severity: "Medium",
    source: "Antivirus",
    description: "Malware quarantined",
    timestamp: new Date("2025-11-12T14:37:00Z").toISOString(),
  },
];

// Simulate random incoming alerts
setInterval(() => {
  const severities = ["Low", "Medium", "High", "Critical"];
  const sources = ["Firewall", "IDS", "Antivirus", "EDR", "Proxy"];
  const messages = [
    "Unauthorized login attempt detected",
    "Data exfiltration attempt blocked",
    "Malware signature triggered by endpoint sensor",
    "Suspicious DNS query to known malicious domain",
    "Brute-force attack blocked by firewall",
  ];

  const newAlert = {
    id: alertId++,
    severity: severities[Math.floor(Math.random() * severities.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
    description: messages[Math.floor(Math.random() * messages.length)],
    timestamp: new Date().toISOString(), // Proper ISO timestamp
  };

  alerts.unshift(newAlert);
  if (alerts.length > 20) alerts.pop();
}, 5000);

export default function handler(req, res) {
  res.status(200).json(alerts);
}
