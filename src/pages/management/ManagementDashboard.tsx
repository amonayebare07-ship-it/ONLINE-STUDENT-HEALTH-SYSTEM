import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import StatCard from "@/components/StatCard";
import { SeverityBadge, StatusBadge } from "@/components/SeverityBadge";
import { FileText, Users, AlertTriangle, BarChart3, Calendar, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["hsl(210, 78%, 40%)", "hsl(168, 60%, 40%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 51%)"];

const ManagementDashboard = () => {
  const { data: reports = [] } = useQuery({
    queryKey: ["mgmt-reports"],
    queryFn: async () => {
      const { data } = await supabase.from("health_reports").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: profiles = [] } = useQuery({
    queryKey: ["mgmt-profiles"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("id");
      return data || [];
    },
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["mgmt-appointments"],
    queryFn: async () => {
      const { data } = await supabase.from("appointments").select("*");
      return data || [];
    },
  });

  const severityCounts = ["low", "medium", "high", "critical"].map((s) => ({
    name: s,
    value: reports.filter((r) => r.severity === s).length,
  }));

  const typeCounts = ["symptom", "visit", "emergency", "followup", "mental_health"].map((t) => ({
    name: t.replace("_", " "),
    count: reports.filter((r) => r.report_type === t).length,
  })).filter((t) => t.count > 0);

  const pendingReports = reports.filter((r) => r.status === "pending").length;
  const criticalReports = reports.filter((r) => r.severity === "critical" || r.severity === "high").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">Management Dashboard</h1>
        <p className="text-muted-foreground">Institutional health analytics and oversight</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={profiles.length} icon={Users} color="primary" />
        <StatCard title="Total Reports" value={reports.length} icon={FileText} color="secondary" />
        <StatCard title="Pending Review" value={pendingReports} icon={AlertTriangle} color="warning" />
        <StatCard title="Critical Cases" value={criticalReports} icon={AlertTriangle} color="destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Report Types Chart */}
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Reports by Type</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={typeCounts}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} className="capitalize" />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(210, 78%, 40%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Severity Distribution */}
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={severityCounts.filter((s) => s.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {severityCounts.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Critical Reports */}
      <div className="dashboard-card">
        <h3 className="font-heading font-semibold text-foreground mb-4">Recent Reports</h3>
        <div className="space-y-3">
          {reports.slice(0, 8).map((report) => (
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
    </div>
  );
};

export default ManagementDashboard;
