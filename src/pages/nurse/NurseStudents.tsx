import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const NurseStudents = () => {
  const { data: profiles = [], isLoading } = useQuery({
    queryKey: ["all-profiles"],
    queryFn: async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .order("full_name", { ascending: true });
      return data || [];
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Students</h1>
      <p className="text-muted-foreground mb-6">View registered student profiles.</p>

      <div className="dashboard-card">
        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Student Number</TableHead>
                <TableHead>Faculty</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Gender</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.full_name}</TableCell>
                  <TableCell>{p.student_number || "—"}</TableCell>
                  <TableCell>{p.faculty || "—"}</TableCell>
                  <TableCell>{p.program || "—"}</TableCell>
                  <TableCell>{p.year_of_study || "—"}</TableCell>
                  <TableCell className="capitalize">{p.gender || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default NurseStudents;
