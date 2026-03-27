import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { format, subDays, startOfDay } from "date-fns";

const COLORS = ["hsl(210, 78%, 40%)", "hsl(168, 60%, 40%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 51%)", "hsl(280, 60%, 50%)"];

const ManagementAnalytics = () => {
  const { data: reports = [] } = useQuery({
    queryKey: ["analytics-reports"],
    queryFn: async () => {
      const { data } = await supabase.from("health_reports").select("*").order("created_at", { ascending: true });
      return data || [];
    },
  });

  // Reports over last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayStr = format(date, "MMM d");
    const count = reports.filter(
      (r) => startOfDay(new Date(r.created_at)).getTime() === startOfDay(date).getTime()
    ).length;
    return { day: dayStr, reports: count };
  });

  const statusCounts = ["pending", "reviewed", "resolved"].map((s) => ({
    name: s,
    value: reports.filter((r) => r.status === s).length,
  }));

  const severityCounts = ["low", "medium", "high", "critical"].map((s) => ({
    name: s,
    value: reports.filter((r) => r.severity === s).length,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">Health Analytics</h1>
        <p className="text-muted-foreground">Data-driven insights for institutional decision-making</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Reports Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={last7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="reports" stroke="hsl(210, 78%, 40%)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-card">
          <h3 className="font-heading font-semibold text-foreground mb-4">Status Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusCounts.filter((s) => s.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {statusCounts.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-card lg:col-span-2">
          <h3 className="font-heading font-semibold text-foreground mb-4">Severity Breakdown</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={severityCounts}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {severityCounts.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ManagementAnalytics;
