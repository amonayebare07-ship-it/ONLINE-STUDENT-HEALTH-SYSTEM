import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatCard from "@/components/StatCard";
import { SeverityBadge, StatusBadge } from "@/components/SeverityBadge";
import { FileText, Calendar, AlertTriangle, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const StudentDashboard = () => {
  const { user } = useAuth();

  const { data: reports = [] } = useQuery({
    queryKey: ["student-reports", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("health_reports")
        .select("*")
        .eq("student_id", user!.id)
        .order("created_at", { ascending: false })
        .limit(5);
      return data || [];
    },
    enabled: !!user,
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["student-appointments", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("appointments")
        .select("*")
        .eq("student_id", user!.id)
        .order("appointment_date", { ascending: true })
        .limit(5);
      return data || [];
    },
    enabled: !!user,
  });

  const pendingCount = reports.filter((r) => r.status === "pending").length;
  const resolvedCount = reports.filter((r) => r.status === "resolved").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">Welcome back</h1>
        <p className="text-muted-foreground">Your health overview at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Reports" value={reports.length} icon={FileText} color="primary" />
        <StatCard title="Pending" value={pendingCount} icon={AlertTriangle} color="warning" />
        <StatCard title="Resolved" value={resolvedCount} icon={CheckCircle} color="success" />
        <StatCard title="Appointments" value={appointments.length} icon={Calendar} color="secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Recent Reports</h3>
          {reports.length === 0 ? (
            <p className="text-sm text-muted-foreground">No health reports yet.</p>
          ) : (
            <div className="space-y-3">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-foreground">{report.title}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(report.created_at), "MMM d, yyyy")}</p>
                  </div>
                  <div className="flex gap-2">
                    <SeverityBadge severity={report.severity} />
                    <StatusBadge status={report.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Appointments */}
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Upcoming Appointments</h3>
          {appointments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No appointments scheduled.</p>
          ) : (
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-foreground">{apt.reason}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(apt.appointment_date), "MMM d, yyyy 'at' h:mm a")}
                    </p>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
