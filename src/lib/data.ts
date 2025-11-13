import type { Incident, SystemHealth } from "@/lib/types";

export const kpiData = {
  activeIncidents: 12,
  alertsToday: 345,
  meanTimeToAck: "12m 45s",
  meanTimeToResolve: "2h 15m",
};

export const alertsBySeverityData = [
  { name: "Critical", value: 18, fill: "hsl(var(--destructive))" },
  { name: "High", value: 45, fill: "hsl(var(--chart-2))" },
  { name: "Medium", value: 123, fill: "hsl(var(--chart-4))" },
  { name: "Low", value: 159, fill: "hsl(var(--chart-5))" },
];

export const systemHealthData: SystemHealth[] = [
  { name: "Wazuh", status: "Operational" },
  { name: "TheHive", status: "Operational" },
  { name: "Cortex", status: "Degraded" },
  { name: "MISP", status: "Operational" },
  { name: "VirusTotal API", status: "Partial Outage" },
];

export const activeIncidentsData: Incident[] = [
  {
    id: "INC-001",
    title: "Anomalous Login Activity from Suspicious IP",
    severity: "High",
    status: "Investigating",
    assignee: "Alice",
    createdAt: "2024-07-29T10:30:00Z",
  },
  {
    id: "INC-002",
    title: "Phishing Email Campaign Detected",
    severity: "Medium",
    status: "Open",
    assignee: "Unassigned",
    createdAt: "2024-07-29T11:05:00Z",
  },
  {
    id: "INC-003",
    title: "Potential Malware on Host-1234",
    severity: "Critical",
    status: "Investigating",
    assignee: "Bob",
    createdAt: "2024-07-29T09:15:00Z",
  },
  {
    id: "INC-004",
    title: "Port Scan Detected from External Network",
    severity: "Low",
    status: "Open",
    assignee: "Unassigned",
    createdAt: "2024-07-29T11:20:00Z",
  },
];
