import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { StatusBadge } from "@/components/SeverityBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { format } from "date-fns";
import { Check, X } from "lucide-react";

const NurseAppointments = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: appointments = [] } = useQuery({
    queryKey: ["nurse-all-appointments"],
    queryFn: async () => {
      const { data } = await supabase
        .from("appointments")
        .select("*")
        .order("appointment_date", { ascending: true });
      return data || [];
    },
  });

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("appointments")
        .update({ status, nurse_id: user?.id })
        .eq("id", id);
      if (error) throw error;
      toast.success(`Appointment ${status}`);
      queryClient.invalidateQueries({ queryKey: ["nurse-all-appointments"] });
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Appointments</h1>
      <p className="text-muted-foreground mb-6">Manage student appointment requests.</p>

      <div className="dashboard-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date & Time</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell>{format(new Date(apt.appointment_date), "MMM d, yyyy 'at' h:mm a")}</TableCell>
                <TableCell>{apt.reason}</TableCell>
                <TableCell><StatusBadge status={apt.status} /></TableCell>
                <TableCell>
                  {apt.status === "scheduled" && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => updateStatus(apt.id, "completed")}>
                        <Check className="w-3 h-3 mr-1" /> Complete
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => updateStatus(apt.id, "cancelled")}>
                        <X className="w-3 h-3 mr-1" /> Cancel
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {appointments.length === 0 && <p className="text-muted-foreground mt-4">No appointments.</p>}
      </div>
    </div>
  );
};

export default NurseAppointments;
