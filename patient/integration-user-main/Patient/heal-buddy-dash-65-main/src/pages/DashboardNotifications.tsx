import { Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DashboardNotifications() {
  const { t } = useLanguage();

  const notifications = [
    { 
      type: "medicine", 
      message: "Time to take your Metformin (500mg)", 
      time: "30 min", 
      urgent: true 
    },
    { 
      type: "appointment", 
      message: "Consultation with Dr. Amit Sharma tomorrow at 10:30 AM", 
      time: "18 hours", 
      urgent: false 
    },
    { 
      type: "medicine", 
      message: "Vitamin D3 - Take after dinner", 
      time: "2 hours", 
      urgent: false 
    },
    { 
      type: "checkup", 
      message: "Annual health checkup due next week", 
      time: "5 days", 
      urgent: false 
    },
    { 
      type: "medicine", 
      message: "Refill prescription for Omega-3 Capsules", 
      time: "1 day", 
      urgent: true 
    },
    { 
      type: "appointment", 
      message: "Follow-up with Dr. Priya Patel next Monday", 
      time: "3 days", 
      urgent: false 
    },
    { 
      type: "report", 
      message: "Blood test results are ready for download", 
      time: "1 hour", 
      urgent: false 
    },
    { 
      type: "medicine", 
      message: "Blood pressure medication - Morning dose", 
      time: "8 hours", 
      urgent: true 
    },
  ];

  const urgentNotifications = notifications.filter(n => n.urgent);
  const regularNotifications = notifications.filter(n => !n.urgent);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('notifications')}</h2>
        <p className="text-primary-foreground/80">
          All your health reminders and important alerts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Notifications */}
        <Card className="shadow-lg border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-red-500" />
              Urgent Notifications
            </CardTitle>
            <CardDescription>
              Action required soon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {urgentNotifications.map((notification, index) => (
                <div key={index} className="p-3 rounded-lg bg-red-50 border border-red-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="destructive" className="text-xs">
                          {notification.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          in {notification.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="destructive">
              Mark All as Read
            </Button>
          </CardContent>
        </Card>

        {/* Regular Notifications */}
        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-500" />
              Regular Notifications
            </CardTitle>
            <CardDescription>
              General reminders and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {regularNotifications.map((notification, index) => (
                <div key={index} className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {notification.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          in {notification.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline">
              Mark All as Read
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}