import { Badge } from "@/components/ui/badge";

const severityStyles: Record<string, string> = {
  low: "bg-success/15 text-success border-success/20",
  medium: "bg-warning/15 text-warning border-warning/20",
  high: "bg-accent/15 text-accent border-accent/20",
  critical: "bg-destructive/15 text-destructive border-destructive/20",
};

const statusStyles: Record<string, string> = {
  pending: "bg-warning/15 text-warning border-warning/20",
  reviewed: "bg-info/15 text-info border-info/20",
  resolved: "bg-success/15 text-success border-success/20",
  scheduled: "bg-primary/15 text-primary border-primary/20",
  completed: "bg-success/15 text-success border-success/20",
  cancelled: "bg-destructive/15 text-destructive border-destructive/20",
};

export const SeverityBadge = ({ severity }: { severity: string }) => (
  <Badge variant="outline" className={`capitalize ${severityStyles[severity] || ""}`}>
    {severity}
  </Badge>
);

export const StatusBadge = ({ status }: { status: string }) => (
  <Badge variant="outline" className={`capitalize ${statusStyles[status] || ""}`}>
    {status}
  </Badge>
);
