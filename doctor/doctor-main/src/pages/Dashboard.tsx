
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/lib/supabase";
import {
  Calendar,
  Users,
  Bell,
  Plus,
  Pill,
  Check,
  X,
  RefreshCw,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

type Appointment = {
  id: string;
  patient_name: string;
  appointment_date: string;
  appointment_time: string;
  reason: string | null;
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
  doctor_name: string | null;
};

type DoctorSession = {
  email: string;
  password: string;
};

const doctorNames: Record<string, string> = {
  "rajesh@swasthlink.demo": "Dr. Rajesh Kumar",
  "sneha@swasthlink.demo": "Dr. Sneha Desai",
  "arun@swasthlink.demo": "Dr. Arun Singh",
  "meera@swasthlink.demo": "Dr. Meera Shah",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const session: DoctorSession | null = (() => {
    try {
      const saved = sessionStorage.getItem("swasthlink_doctor_session");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })();

  const doctorName = session
    ? doctorNames[session.email] || "Doctor"
    : "Doctor";

  const loadAppointments = useCallback(async (showRefresh = false) => {
    if (!session?.email || !session?.password) {
      navigate("/login");
      return;
    }

    if (showRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke(
        "doctor-appointments",
        {
          body: { action: "list" },
          headers: {
            "x-doctor-email": session.email,
            "x-doctor-password": session.password,
          },
        }
      );

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setAppointments(data?.appointments || []);
    } catch (error) {
      console.error("Appointment loading error:", error);
      toast.error("Could not load appointments. Please refresh.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate, session?.email, session?.password]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const updateAppointment = async (
    appointmentId: string,
    status: "accepted" | "rejected" | "completed"
  ) => {
    if (!session) {
      navigate("/login");
      return;
    }

    setUpdatingId(appointmentId);

    try {
      const { data, error } = await supabase.functions.invoke(
        "doctor-appointments",
        {
          body: {
            action: "update",
            appointmentId,
            status,
          },
          headers: {
            "x-doctor-email": session.email,
            "x-doctor-password": session.password,
          },
        }
      );

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      toast.success(
        status === "accepted"
          ? "Appointment accepted"
          : status === "rejected"
            ? "Appointment rejected"
            : "Appointment marked as completed"
      );

      await loadAppointments(true);
    } catch (error) {
      console.error("Appointment update error:", error);
      toast.error("Could not update appointment. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const today = new Date().toLocaleDateString("en-CA");

  const todaysAppointments = appointments.filter(
    (appointment) => appointment.appointment_date === today
  );

  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "pending"
  ).length;

  const acceptedCount = appointments.filter(
    (appointment) => appointment.status === "accepted"
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "completed"
  ).length;

  const stats = [
    {
      value: todaysAppointments.length,
      label: "Today's Appointments",
      color: "text-primary",
      bgColor: "bg-primary/10",
      icon: Calendar,
    },
    {
      value: pendingCount,
      label: "Pending Requests",
      color: "text-medical-warning",
      bgColor: "bg-medical-warning/10",
      icon: Clock,
    },
    {
      value: acceptedCount,
      label: "Accepted Appointments",
      color: "text-medical-info",
      bgColor: "bg-medical-info/10",
      icon: Users,
    },
    {
      value: completedCount,
      label: "Completed Appointments",
      color: "text-medical-success",
      bgColor: "bg-medical-success/10",
      icon: Check,
    },
  ];

  const statusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      case "cancelled":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const doctorInitials = doctorName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-medical-bg">
        <AppSidebar />

        <main className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 hover:bg-muted/50 px-3 py-2 rounded-md"
              >
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Home</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी</SelectItem>
                  <SelectItem value="pa">ਪੰਜਾਬੀ</SelectItem>
                  <SelectItem value="te">తెలుగు</SelectItem>
                </SelectContent>
              </Select>

              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {doctorInitials}
                </AvatarFallback>
              </Avatar>
            </div>
          </header>

          <div className="flex-1 p-6 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Welcome, {doctorName}
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage your patient appointments and requests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="bg-card border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-3xl font-bold ${stat.color}`}>
                          {stat.value}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {stat.label}
                        </p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-card border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Patient Appointments
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Appointments assigned to {doctorName}
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => loadAppointments(true)}
                    disabled={refreshing || loading}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                </div>

                {loading ? (
                  <p className="text-center py-10 text-muted-foreground">
                    Loading appointments...
                  </p>
                ) : appointments.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                    <p className="font-medium">No appointments yet</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      New patient bookings will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="border border-border rounded-lg p-4 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground">
                              {appointment.patient_name}
                            </h3>
                            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mt-2">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(`${appointment.appointment_date}T00:00:00`).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {appointment.appointment_time}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-3">
                              Reason: {appointment.reason || "General consultation"}
                            </p>
                          </div>

                          <Badge className={statusColor(appointment.status)}>
                            {appointment.status.toUpperCase()}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {appointment.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => updateAppointment(appointment.id, "accepted")}
                                disabled={updatingId === appointment.id}
                              >
                                <Check className="w-4 h-4 mr-1" />
                                Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => updateAppointment(appointment.id, "rejected")}
                                disabled={updatingId === appointment.id}
                              >
                                <X className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}

                          {appointment.status === "accepted" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateAppointment(appointment.id, "completed")}
                              disabled={updatingId === appointment.id}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Mark Completed
                            </Button>
                          )}

                          {updatingId === appointment.id && (
                            <span className="text-sm text-muted-foreground self-center">
                              Updating...
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Plus className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Quick Actions
                  </h2>
                </div>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto justify-start h-12 bg-medical-success/5 border-medical-success/20 hover:bg-medical-success/10"
                  onClick={() => navigate("/prescriptions")}
                >
                  <Pill className="w-4 h-4 mr-3 text-medical-success" />
                  Create E-Prescription
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
