import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Heart, LayoutDashboard, FileText, Calendar, Users,
  LogOut, BarChart3, ClipboardList, Settings
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const roleNavItems: Record<string, NavItem[]> = {
  student: [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Submit Report", href: "/dashboard/report", icon: <FileText className="w-5 h-5" /> },
    { label: "My Reports", href: "/dashboard/my-reports", icon: <ClipboardList className="w-5 h-5" /> },
    { label: "Appointments", href: "/dashboard/appointments", icon: <Calendar className="w-5 h-5" /> },
  ],
  nurse: [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Health Reports", href: "/dashboard/reports", icon: <FileText className="w-5 h-5" /> },
    { label: "Appointments", href: "/dashboard/appointments", icon: <Calendar className="w-5 h-5" /> },
    { label: "Students", href: "/dashboard/students", icon: <Users className="w-5 h-5" /> },
  ],
  management: [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Analytics", href: "/dashboard/analytics", icon: <BarChart3 className="w-5 h-5" /> },
    { label: "All Reports", href: "/dashboard/reports", icon: <FileText className="w-5 h-5" /> },
    { label: "Users", href: "/dashboard/users", icon: <Users className="w-5 h-5" /> },
    { label: "Settings", href: "/dashboard/settings", icon: <Settings className="w-5 h-5" /> },
  ],
};

const roleTitles: Record<string, string> = {
  student: "Student Portal",
  nurse: "Nurse Dashboard",
  management: "Management Console",
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = roleNavItems[role || "student"] || roleNavItems.student;
  const title = roleTitles[role || "student"];

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col fixed h-full">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
              <Heart className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-sm text-sidebar-foreground">BBUC Health</h2>
              <p className="text-xs text-sidebar-foreground/60">{title}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-bold text-sidebar-foreground">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground truncate">{user?.email}</p>
              <p className="text-xs text-sidebar-foreground/50 capitalize">{role}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
