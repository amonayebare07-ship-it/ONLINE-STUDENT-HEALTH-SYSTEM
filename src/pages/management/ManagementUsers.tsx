import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const ManagementUsers = () => {
  const queryClient = useQueryClient();

  const { data: profiles = [] } = useQuery({
    queryKey: ["mgmt-all-profiles"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").order("full_name");
      return data || [];
    },
  });

  const { data: roles = [] } = useQuery({
    queryKey: ["mgmt-all-roles"],
    queryFn: async () => {
      const { data } = await supabase.from("user_roles").select("*");
      return data || [];
    },
  });

  const getRoleForUser = (userId: string) => {
    const userRole = roles.find((r) => r.user_id === userId);
    return userRole?.role || "student";
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    const typedRole = newRole as "student" | "nurse" | "management";
    try {
      const existing = roles.find((r) => r.user_id === userId);
      if (existing) {
        const { error } = await supabase
          .from("user_roles")
          .update({ role: typedRole })
          .eq("user_id", userId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_roles")
          .insert({ user_id: userId, role: typedRole });
        if (error) throw error;
      }
      toast.success("Role updated!");
      queryClient.invalidateQueries({ queryKey: ["mgmt-all-roles"] });
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-foreground mb-2">User Management</h1>
      <p className="text-muted-foreground mb-6">Manage user accounts and role assignments.</p>

      <div className="dashboard-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Student Number</TableHead>
              <TableHead>Faculty</TableHead>
              <TableHead>Current Role</TableHead>
              <TableHead>Change Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {profiles.map((p) => {
              const currentRole = getRoleForUser(p.user_id);
              return (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.full_name}</TableCell>
                  <TableCell>{p.student_number || "—"}</TableCell>
                  <TableCell>{p.faculty || "—"}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">{currentRole}</Badge>
                  </TableCell>
                  <TableCell>
                    <Select value={currentRole} onValueChange={(v) => handleRoleChange(p.user_id, v)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="nurse">Nurse</SelectItem>
                        <SelectItem value="management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ManagementUsers;
