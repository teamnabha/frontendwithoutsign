import { User, FileText, Pill, Calendar, BookOpen, Home, Stethoscope } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const { state } = useSidebar();
  const { t } = useLanguage();
  const { user } = useAuth();
  const collapsed = state === "collapsed";

  const sidebarItems = [
    { title: t("dashboard"), url: "/", icon: Home },
    { title: t("myAccount"), url: "/account", icon: User },
    { title: t("records"), url: "/records", icon: FileText },
    { title: t("medicineAvailability"), url: "/medicine", icon: Pill },
    { title: t("doctorAppointment"), url: "/appointments", icon: Calendar },
    { title: t("aiSymptomChecker"), url: "/ai-symptom-checker", icon: Stethoscope },
    { title: t("flashcards"), url: "/flashcards", icon: BookOpen },
  ];

  return (
    <Sidebar className={`${collapsed ? "w-16" : "w-64"} transition-all duration-300`} collapsible="icon">
      <SidebarContent className="bg-sidebar-nav-bg shadow-lg">
        {/* Profile Section */}
        {!collapsed && (
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {user?.name?.charAt(0) || "U"}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-sidebar-nav-text">{user?.name || "User"}</h3>
                <p className="text-sm text-sidebar-nav-text opacity-70">{t('medicalDashboard')}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Brand Section - Collapsed */}
        {collapsed && (
          <div className="p-4 border-b border-gray-100">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
          </div>
        )}
        
        <SidebarGroup className="px-3 py-4">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {sidebarItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 font-semibold ${
                          isActive
                            ? "bg-sidebar-nav-active-bg text-sidebar-nav-active-text"
                            : "text-sidebar-nav-text hover:bg-sidebar-nav-hover-bg hover:text-sidebar-nav-hover-text"
                        }`
                      }
                    >
                      <item.icon className={`h-5 w-5 transition-transform duration-300 ${!collapsed ? 'group-hover:scale-110' : ''}`} />
                      {!collapsed && (
                        <span className="font-semibold transition-all duration-300">
                          {item.title}
                        </span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}