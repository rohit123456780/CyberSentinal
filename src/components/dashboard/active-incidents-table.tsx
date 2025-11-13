import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { activeIncidentsData } from "@/lib/data";
import type { Severity } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

const severityClasses: Record<Severity, string> = {
  Critical: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  High: "bg-destructive/70 text-destructive-foreground hover:bg-destructive/60",
  Medium: "bg-[hsl(var(--chart-2))] text-black hover:bg-[hsl(var(--chart-2))]/90",
  Low: "bg-accent text-accent-foreground hover:bg-accent/90",
  Informational: "bg-muted text-muted-foreground hover:bg-muted/90",
};

export function ActiveIncidentsTable({ className }: { className?: string }) {
  return (
    <Card className={cn("shadow-card", className)}>
      <CardHeader>
        <CardTitle>Active Incidents</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Incident</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assignee</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeIncidentsData.map((incident) => (
              <TableRow key={incident.id}>
                <TableCell className="font-medium">{incident.title}</TableCell>
                <TableCell>
                  <Badge className={cn(severityClasses[incident.severity])}>
                    {incident.severity}
                  </Badge>
                </TableCell>
                <TableCell>{incident.status}</TableCell>
                <TableCell>{incident.assignee}</TableCell>
                <TableCell>
                  {formatDistanceToNow(new Date(incident.createdAt), {
                    addSuffix: true,
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
