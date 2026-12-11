import { useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Calendar, 
  FileText, 
  Users, 
  UserPlus, 
  Bell, 
  Plus,
  CalendarCheck,
  Pill
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const stats = [
    {
      value: "3",
      label: "Today's Appointments",
      icon: Calendar,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      value: "12",
      label: "Pending Prescriptions",
      icon: FileText,
      color: "text-medical-success",
      bgColor: "bg-medical-success/10"
    },
    {
      value: "0",
      label: "New Patients",
      icon: UserPlus,
      color: "text-medical-warning",
      bgColor: "bg-medical-warning/10"
    },
    {
      value: "341",
      label: "Total Patients",
      icon: Users,
      color: "text-medical-info",
      bgColor: "bg-medical-info/10"
    }
  ];

  const todaysPatients = [
    {
      initials: "JS",
      name: "Jane Smith",
      time: "10:30 AM",
      phone: "+1 (555) 123-4567",
      condition: "Hypertension",
      bgColor: "bg-primary"
    },
    {
      initials: "MD",
      name: "Michael Davis", 
      time: "2:15 PM",
      phone: "+1 (555) 234-5678",
      condition: "Diabetes",
      bgColor: "bg-medical-info"
    },
    {
      initials: "SW",
      name: "Sarah Wilson",
      time: "4:00 PM", 
      phone: "+1 (555) 345-6789",
      condition: "Follow-up",
      bgColor: "bg-medical-success"
    }
  ];

  const notifications = [
    {
      id: 1,
      title: "Appointment Reminder",
      message: "Jane Smith has an appointment at 10:30 AM today",
      time: "2 minutes ago",
      unread: true,
      type: "reminder"
    },
    {
      id: 2,
      title: "Medication Reminder", 
      message: "Robert Johnson needs to refill his blood pressure medication",
      time: "15 minutes ago",
      unread: true,
      type: "reminder"
    },
    {
      id: 3,
      title: "Follow-up Reminder",
      message: "Sarah Wilson's follow-up appointment is due next week",
      time: "30 minutes ago",
      unread: true,
      type: "reminder"
    },
    {
      id: 4,
      title: "Lab Test Reminder",
      message: "Emily Brown's lab tests are scheduled for tomorrow",
      time: "1 hour ago",
      unread: false,
      type: "reminder"
    },
    {
      id: 5,
      title: "Prescription Expiry",
      message: "David Martinez's prescription expires in 2 days",
      time: "2 hours ago",
      unread: false,
      type: "reminder"
    },
    {
      id: 6,
      title: "Annual Checkup Due",
      message: "Michael Davis is due for his annual physical exam",
      time: "3 hours ago",
      unread: false,
      type: "reminder"
    }
  ];

  const doctorName = "Dr. Sarah Johnson";
  const doctorInitials = doctorName.split(' ').map(name => name[0]).join('');

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-medical-bg">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <button 
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 hover:bg-muted/50 px-3 py-2 rounded-md transition-colors"
              >
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Home</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              {/* Language Selector */}
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🇺🇸 English</SelectItem>
                  <SelectItem value="hi">🇮🇳 हिंदी</SelectItem>
                  <SelectItem value="pa">🇮🇳 ਪੰਜਾਬੀ</SelectItem>
                  <SelectItem value="te">🇮🇳 తెలుగు</SelectItem>
                </SelectContent>
              </Select>

              {/* Notifications */}
              <div className="relative">
                <Button variant="ghost" size="icon" className="relative group">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                    {notifications.filter(n => n.unread).length}
                  </span>
                </Button>
                
                {/* Notifications Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 border-b border-border">
                    <h3 className="font-semibold text-foreground">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div key={notification.id} className={`p-4 border-b border-border last:border-b-0 ${notification.unread ? 'bg-primary/5' : ''}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm text-foreground">{notification.title}</p>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                          </div>
                          {notification.unread && (
                            <div className="w-2 h-2 bg-primary rounded-full mt-1"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Profile */}
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">{doctorInitials}</AvatarFallback>
              </Avatar>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 p-6 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="bg-card border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card className="bg-card border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Plus className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-12 bg-primary/5 border-primary/20 hover:bg-primary/10"
                    >
                      <CalendarCheck className="w-4 h-4 mr-3 text-primary" />
                      Schedule Appointment
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-12 bg-medical-success/5 border-medical-success/20 hover:bg-medical-success/10"
                      onClick={() => navigate("/prescriptions")}
                    >
                      <Pill className="w-4 h-4 mr-3 text-medical-success" />
                      Create E-Prescription
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Today's Patients */}
              <Card className="bg-card border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Today's Patients</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {todaysPatients.map((patient, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
                        <Avatar className={`${patient.bgColor} text-white`}>
                          <AvatarFallback className={`${patient.bgColor} text-white`}>
                            {patient.initials}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-foreground">{patient.name}</p>
                            <span className="text-sm text-muted-foreground">+1</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{patient.time}</span>
                            <span>{patient.phone}</span>
                          </div>
                        </div>
                        
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {patient.condition}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;