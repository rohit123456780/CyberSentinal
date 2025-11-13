import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { systemHealthData } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { SystemHealthStatus } from "@/lib/types";

const statusColors: Record<SystemHealthStatus, string> = {
  Operational: "bg-primary",
  Degraded: "bg-[hsl(var(--chart-2))]",
  "Partial Outage": "bg-[hsl(var(--chart-2))]",
  Offline: "bg-destructive",
};

export function SystemHealth({ className }: { className?: string }) {
  return (
    <Card className={cn("shadow-card", className)}>
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {systemHealthData.map((system) => (
          <div key={system.name} className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {system.name}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {system.status}
              </span>
              <div
                className={cn(
                  "h-3 w-3 rounded-full",
                  statusColors[system.status]
                )}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
