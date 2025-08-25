import { Outlet, useParams, useNavigate, NavLink } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar";
import { Button } from "~/components/ui/button";
import {
  Home,
  BookOpen,
  User,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react";
import logo from "~/assets/images/logo.png";
import { tokenStore } from "~/api/tokenStore";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useAuth } from "~/context/authContext";
import { Navigate } from "react-router";

export default function DashboardLayout() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const { isAuthenticated } = useAuth();

  // Add authentication check
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  const displayRole = role
    ? role.charAt(0).toUpperCase() + role.slice(1)
    : "User";

  // Update menuItems to use relative paths
  const menuItems = [
    {
      title: "Overview",
      url: ".", // Relative to current route (/dashboard/:role)
      icon: Home,
    },
    {
      title: "Courses",
      url: "courses", // Will become /dashboard/:role/courses
      icon: BookOpen,
    },
    {
      title: "Profile",
      url: "profile", // Will become /dashboard/:role/profile
      icon: User,
    },
    {
      title: "Settings",
      url: "settings", // Will become /dashboard/:role/settings
      icon: Settings,
    },
  ];

  const handleLogout = async () => {
    const response = await fetch("http://localhost:3000/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    console.log(response);
    if (!response.ok) {
      console.error("Logout failed");
      return;
    }
    console.log("Logout successful");
    logout();
    navigate("/");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r border-gray-200">
          <SidebarHeader className="border-b border-gray-100 p-6">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Edu-Connect"
                className="h-10 w-40 object-cover"
              />
            </div>
          </SidebarHeader>

          <SidebarContent>
            {/* User Info */}

            {/* Navigation Menu */}
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.url}
                          className={({ isActive }) =>
                            `flex items-center gap-3 ${
                              isActive
                                ? "bg-educore-purple text-white"
                                : "hover:bg-educore-light"
                            }`
                          }
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-100 p-4">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-red-600 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              Sign out
            </Button>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
            <SidebarTrigger />
            <div className="flex-1">
              <h1 className="text-xl font-bold text-educore-dark">
                {displayRole} Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Welcome back! Here's what's happening today.
              </p>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-6 bg-educore-light">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
