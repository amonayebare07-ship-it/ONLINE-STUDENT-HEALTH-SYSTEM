import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";

import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

// Student pages
import SubmitReport from "./pages/student/SubmitReport";
import MyReports from "./pages/student/MyReports";
import StudentAppointments from "./pages/student/StudentAppointments";

// Nurse pages
import NurseReports from "./pages/nurse/NurseReports";
import NurseAppointments from "./pages/nurse/NurseAppointments";
import NurseStudents from "./pages/nurse/NurseStudents";

// Management pages
import ManagementAnalytics from "./pages/management/ManagementAnalytics";
import ManagementUsers from "./pages/management/ManagementUsers";
import ManagementSettings from "./pages/management/ManagementSettings";

const queryClient = new QueryClient();

const DashboardPage = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <DashboardLayout>{children}</DashboardLayout>
  </ProtectedRoute>
);

const AppointmentsRouter = () => {
  const { role } = useAuth();
  if (role === "nurse") return <NurseAppointments />;
  return <StudentAppointments />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Student routes */}
            <Route path="/dashboard/report" element={<DashboardPage><SubmitReport /></DashboardPage>} />
            <Route path="/dashboard/my-reports" element={<DashboardPage><MyReports /></DashboardPage>} />

            {/* Appointments - role-aware */}
            <Route path="/dashboard/appointments" element={<DashboardPage><AppointmentsRouter /></DashboardPage>} />

            {/* Nurse routes */}
            <Route path="/dashboard/reports" element={<DashboardPage><NurseReports /></DashboardPage>} />
            <Route path="/dashboard/students" element={<DashboardPage><NurseStudents /></DashboardPage>} />

            {/* Management routes */}
            <Route path="/dashboard/analytics" element={<DashboardPage><ManagementAnalytics /></DashboardPage>} />
            <Route path="/dashboard/users" element={<DashboardPage><ManagementUsers /></DashboardPage>} />
            <Route path="/dashboard/settings" element={<DashboardPage><ManagementSettings /></DashboardPage>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
