import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Bell, 
  AlertTriangle, 
  Package, 
  Calendar, 
  CheckCircle,
  Trash2,
  Pill
} from "lucide-react";

interface Notification {
  id: number;
  type: "warning" | "info" | "success" | "alert";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  medicine?: string;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "alert",
    title: "Low Stock Alert",
    message: "Amoxicillin 250mg is running low (25 units remaining)",
    timestamp: "2 hours ago",
    read: false,
    medicine: "Amoxicillin 250mg"
  },
  {
    id: 2,
    type: "warning", 
    title: "Expiry Warning",
    message: "Cetirizine 10mg expires in 45 days",
    timestamp: "5 hours ago",
    read: false,
    medicine: "Cetirizine 10mg"
  },
  {
    id: 3,
    type: "alert",
    title: "Critical Stock Level",
    message: "Cetirizine 10mg has reached critical stock level (15 units)",
    timestamp: "1 day ago",
    read: false,
    medicine: "Cetirizine 10mg"
  },
  {
    id: 4,
    type: "success",
    title: "Stock Updated",
    message: "Successfully added 50 units of Paracetamol 500mg",
    timestamp: "2 days ago",
    read: true,
    medicine: "Paracetamol 500mg"
  },
  {
    id: 5,
    type: "info",
    title: "System Update",
    message: "MediTrack system has been updated with new features",
    timestamp: "3 days ago",
    read: true
  }
];

const Notifications = () => {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState(initialNotifications);
  const navigate = useNavigate();

  // Translation functions for dynamic content
  const translateTimestamp = (timestamp: string) => {
    if (timestamp === "2 hours ago") return `2 ${t("hoursAgo")}`;
    if (timestamp === "5 hours ago") return `5 ${t("hoursAgo")}`;
    if (timestamp === "1 day ago") return `1 ${t("dayAgo")}`;
    if (timestamp === "2 days ago") return `2 ${t("daysAgo")}`;
    if (timestamp === "3 days ago") return `3 ${t("daysAgo")}`;
    return timestamp;
  };

  const translateMedicineName = (medicine: string) => {
    if (medicine === "Amoxicillin 250mg") return t("amoxicillin250mg");
    if (medicine === "Cetirizine 10mg") return t("cetirizine10mg");
    if (medicine === "Paracetamol 500mg") return t("paracetamol500mg");
    return medicine;
  };

  const translateNotificationTitle = (title: string) => {
    if (title === "Low Stock Alert") return t("lowStockAlertTitle");
    if (title === "Expiry Warning") return t("expiryWarning");
    if (title === "Critical Stock Level") return t("criticalStock");
    if (title === "Stock Updated") return t("stockUpdated");
    if (title === "System Update") return t("systemUpdate");
    return title;
  };

  const translateNotificationMessage = (message: string, medicine?: string) => {
    if (message.includes("is running low")) {
      const medName = medicine ? translateMedicineName(medicine) : "";
      return `${medName} ${t("isRunningLow")} (25 ${t("units")} ${t("remaining")})`;
    }
    if (message.includes("expires in")) {
      const medName = medicine ? translateMedicineName(medicine) : "";
      return `${medName} ${t("expiresIn")} 45 ${t("days")}`;
    }
    if (message.includes("critical stock level")) {
      const medName = medicine ? translateMedicineName(medicine) : "";
      return `${medName} ${t("hasReachedCritical")} (15 ${t("units")})`;
    }
    if (message.includes("Successfully added")) {
      const medName = medicine ? translateMedicineName(medicine) : "";
      return `${t("successfullyAdded")} 50 ${t("units")} ${t("of")} ${medName}`;
    }
    if (message.includes("MediTrack system")) {
      return t("systemUpdateMessage");
    }
    return message;
  };

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "warning":
        return <Calendar className="h-5 w-5 text-yellow-500" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "info":
        return <Bell className="h-5 w-5 text-blue-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getNotificationBorderColor = (type: string) => {
    switch (type) {
      case "alert":
        return "border-l-red-500";
      case "warning":
        return "border-l-yellow-500";
      case "success":
        return "border-l-green-500";
      case "info":
        return "border-l-blue-500";
      default:
        return "border-l-gray-500";
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gradient-accent">
      {/* Header */}
      <div className="bg-white shadow-lg p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-primary hover:bg-primary/10"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg">{t("backToDashboard")}</span>
          </Button>
          
          <div className="flex items-center gap-2">
            <Bell className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold text-primary">{t("notifications")}</h1>
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white">
                {unreadCount} {t("newBadge").toLowerCase()}
              </Badge>
            )}
          </div>
          
          {unreadCount > 0 && (
            <Button
              onClick={markAllAsRead}
              className="bg-gradient-primary hover:opacity-90"
            >
              {t("markAllRead")}
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        {notifications.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-medium text-muted-foreground mb-2">{t("noNotifications")}</h3>
              <p className="text-muted-foreground">{t("allCaughtUp")}</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`shadow-lg hover:shadow-xl transition-shadow border-l-4 ${
                  getNotificationBorderColor(notification.type)
                } ${!notification.read ? 'bg-blue-50/50' : ''}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getNotificationIcon(notification.type)}
                      <div>
                        <CardTitle className="text-lg font-semibold">
                          {translateNotificationTitle(notification.title)}
                        </CardTitle>
                        {!notification.read && (
                          <Badge className="bg-blue-500 text-white text-xs mt-1">
                            {t("newBadge")}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {translateTimestamp(notification.timestamp)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteNotification(notification.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    {translateNotificationMessage(notification.message, notification.medicine)}
                  </p>
                  
                  {notification.medicine && (
                    <div className="flex items-center gap-2 mb-3">
                      <Pill className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">
                        {t("related")} {translateMedicineName(notification.medicine)}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    {!notification.read && (
                      <Button
                        variant="outline"
                        onClick={() => markAsRead(notification.id)}
                        className="text-sm"
                      >
                        {t("markAsRead")}
                      </Button>
                    )}
                    
                    {(notification.type === "alert" || notification.type === "warning") && (
                      <Button
                        onClick={() => navigate("/dashboard")}
                        className="bg-gradient-primary hover:opacity-90 text-sm"
                      >
                        {t("viewMedicine")}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;