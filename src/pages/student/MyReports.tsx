import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SeverityBadge, StatusBadge } from "@/components/SeverityBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

const MyReports = () => {
  const { user } = useAuth();

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ["my-reports", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("health_reports")
        .select("*")
        .eq("student_id", user!.id)
        .order("created_at", { ascending: false });
      return data || [];
    },
    enabled: !!user,
  });

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-foreground mb-2">My Health Reports</h1>
      <p className="text-muted-foreground mb-6">View all your submitted health reports and their status.</p>

      <div className="dashboard-card">
        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : reports.length === 0 ? (
          <p className="text-muted-foreground">No reports found. Submit your first health report.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.title}</TableCell>
                  <TableCell className="capitalize">{report.report_type}</TableCell>
                  <TableCell><SeverityBadge severity={report.severity} /></TableCell>
                  <TableCell><StatusBadge status={report.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{format(new Date(report.created_at), "MMM d, yyyy")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default MyReports;
