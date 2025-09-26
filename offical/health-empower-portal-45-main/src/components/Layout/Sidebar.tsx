import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Package,
  TrendingUp,
  Bell,
  LogOut,
  Shield,
  UserCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  { 
    title: 'overview', 
    url: '/dashboard', 
    icon: LayoutDashboard 
  },
  { 
    title: 'consultationByVillages', 
    url: '/dashboard/consultations', 
    icon: Users 
  },
  { 
    title: 'medicineStockLevels', 
    url: '/dashboard/medicine-stock', 
    icon: Package 
  },
  { 
    title: 'diseaseSymptomTrends', 
    url: '/dashboard/trends', 
    icon: TrendingUp 
  },
  { 
    title: 'notifications', 
    url: '/dashboard/notifications', 
    icon: Bell 
  },
  { 
    title: 'myAccount', 
    url: '/dashboard/profile', 
    icon: UserCircle 
  }
];

export const AppSidebar = () => {
  const { state } = useSidebar();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isCollapsed = state === "collapsed";

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    toast({
      title: "Success",
      description: "Logged out successfully"
    });
    navigate('/login');
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center gap-2 px-4 py-2 mb-4">
            <Shield className="h-6 w-6 text-primary" />
            {!isCollapsed && (
              <span className="font-semibold text-lg">{t('officialPortal')}</span>
            )}
          </div>
          
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                          isActive 
                            ? 'bg-primary text-primary-foreground' 
                            : 'hover:bg-accent'
                        }`
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && <span>{t(item.title)}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-destructive hover:text-destructive-foreground w-full text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    {!isCollapsed && <span>{t('logout')}</span>}
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};