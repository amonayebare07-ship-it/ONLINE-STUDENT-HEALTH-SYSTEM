import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatCard from "@/components/StatCard";
import { SeverityBadge, StatusBadge } from "@/components/SeverityBadge";
import { FileText, Calendar, AlertTriangle, Users } from "lucide-react";
import { format } from "date-fns";

const NurseDashboard = () => {
  const { data: reports = [] } = useQuery({
    queryKey: ["nurse-reports"],
    queryFn: async () => {
      const { data } = await supabase
        .from("health_reports")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);
      return data || [];
    },
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["nurse-appointments"],
    queryFn: async () => {
      const { data } = await supabase
        .from("appointments")
        .select("*")
        .order("appointment_date", { ascending: true })
        .limit(10);
      return data || [];
    },
  });

  const pendingReports = reports.filter((r) => r.status === "pending").length;
  const criticalReports = reports.filter((r) => r.severity === "critical" || r.severity === "high").length;
  const todayAppointments = appointments.filter(
    (a) => new Date(a.appointment_date).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">Nurse Dashboard</h1>
        <p className="text-muted-foreground">Overview of student health reports and appointments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Reports" value={reports.length} icon={FileText} color="primary" />
        <StatCard title="Pending Review" value={pendingReports} icon={AlertTriangle} color="warning" />
        <StatCard title="Critical/High" value={criticalReports} icon={AlertTriangle} color="destructive" />
        <StatCard title="Today's Appointments" value={todayAppointments} icon={Calendar} color="secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Recent Reports</h3>
          <div className="space-y-3">
            {reports.slice(0, 5).map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="text-sm font-medium text-foreground">{report.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {report.report_type} • {format(new Date(report.created_at), "MMM d, yyyy")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <SeverityBadge severity={report.severity} />
                  <StatusBadge status={report.status} />
                </div>
              </div>
            ))}
            {reports.length === 0 && <p className="text-sm text-muted-foreground">No reports yet.</p>}
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Upcoming Appointments</h3>
          <div className="space-y-3">
            {appointments.slice(0, 5).map((apt) => (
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
            {appointments.length === 0 && <p className="text-sm text-muted-foreground">No appointments.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseDashboard;
