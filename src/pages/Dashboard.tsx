import { useAuth } from "@/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import StudentDashboard from "./student/StudentDashboard";
import NurseDashboard from "./nurse/NurseDashboard";
import ManagementDashboard from "./management/ManagementDashboard";

const Dashboard = () => {
  const { role } = useAuth();

  const renderDashboard = () => {
    switch (role) {
      case "nurse":
        return <NurseDashboard />;
      case "management":
        return <ManagementDashboard />;
      default:
        return <StudentDashboard />;
    }
  };

  return <DashboardLayout>{renderDashboard()}</DashboardLayout>;
};

export default Dashboard;
