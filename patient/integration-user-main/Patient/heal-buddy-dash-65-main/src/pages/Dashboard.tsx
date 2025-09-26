import { Bell, Calendar, Clock, Pill, Stethoscope } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import DashboardRecentActivities from "./DashboardRecentActivities";
import DashboardNotifications from "./DashboardNotifications";

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-2 text-foreground">{t('dashboardOverview')}</h2>
        <p className="text-foreground/80">
          {t('stayOnTop')}
        </p>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="activities" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="activities" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {t('recentActivities')}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            {t('notifications')}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="activities">
          <DashboardRecentActivities />
        </TabsContent>
        
        <TabsContent value="notifications">
          <DashboardNotifications />
        </TabsContent>
      </Tabs>
    </div>
  );
}