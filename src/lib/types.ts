export type Severity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low"
  | "Informational";

export type AlertStatus = "Open" | "Investigating" | "Mitigated" | "Resolved";

export type Incident = {
  id: string;
  title: string;
  severity: Severity;
  status: AlertStatus;
  assignee: string;
  createdAt: string;
};

export type SystemHealthStatus =
  | "Operational"
  | "Degraded"
  | "Partial Outage"
  | "Offline";

export type SystemHealth = {
  name: string;
  status: SystemHealthStatus;
};
