
import { Search, Calendar, Clock, User, Stethoscope } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
const doctorsDatabase = [
  {
    name: "Dr. Rajesh Kumar",
    specialty: "General Physician",
    experience: "15 years",
    rating: 4.8,
    location: "Mumbai Central",
    fee: "₹500",
    availableSlots: ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"],
    symptoms: ["fever", "headache", "cold", "cough", "stomach pain", "general checkup"]
  },
  {
    name: "Dr. Sneha Desai",
    specialty: "Pediatrician",
    experience: "12 years",
    rating: 4.9,
    location: "Bandra West",
    fee: "₹600",
    availableSlots: ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM"],
    symptoms: ["child fever", "vaccination", "growth issues", "pediatric consultation"]
  },
  {
    name: "Dr. Arun Singh",
    specialty: "Orthopedic",
    experience: "20 years",
    rating: 4.7,
    location: "Andheri East",
    fee: "₹800",
    availableSlots: ["10:30 AM", "12:00 PM", "2:30 PM", "5:00 PM"],
    symptoms: ["back pain", "joint pain", "fracture", "knee pain", "shoulder pain"]
  },
  {
    name: "Dr. Meera Shah",
    specialty: "Gynecologist",
    experience: "18 years",
    rating: 4.6,
    location: "Powai",
    fee: "₹700",
    availableSlots: ["9:30 AM", "11:30 AM", "1:30 PM", "4:00 PM"],
    symptoms: ["women health", "pregnancy", "menstrual issues", "gynec consultation"]
  }
];

const today = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().split("T")[0];
};

export default function DoctorAppointment() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [symptomQuery, setSymptomQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [appointmentDate, setAppointmentDate] = useState(today());
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookingSlot, setBookingSlot] = useState("");

  const loadAppointments = async () => {
    if (!user?.id) return;

    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .eq("patient_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Appointment loading error:", error.message);
      toast({
        title: "Could not load appointments",
        description: error.message
      });
      return;
    }

    setAppointments(data || []);
  };

  useEffect(() => {
    loadAppointments();
  }, [user?.id]);

  const handleSymptomSearch = () => {
    if (!symptomQuery.trim()) return;

    const results = doctorsDatabase.filter(doctor =>
      doctor.symptoms.some(symptom =>
        symptom.toLowerCase().includes(symptomQuery.toLowerCase()) ||
        symptomQuery.toLowerCase().includes(symptom.toLowerCase())
      )
    );

    setSearchResults(results);

    if (results.length === 0) {
      toast({
        title: t("noDoctorsFound"),
        description: t("tryDifferentSymptoms")
      });
    }
  };

  const bookAppointment = async (doctor: any, slot: string) => {
    if (!user?.id) {
      toast({
        title: "Please sign in",
        description: "Sign in before booking an appointment."
      });
      return;
    }

    if (appointmentDate < today()) {
      toast({
        title: "Invalid date",
        description: "Please choose today or a future date."
      });
      return;
    }

    const bookingKey = `${doctor.name}-${slot}`;
    setBookingSlot(bookingKey);
    setLoading(true);

    try {
      const { error } = await supabase
        .from("appointments")
        .insert({
          patient_id: user.id,
          patient_name: user.name,
          doctor_id: null,
          doctor_name: doctor.name,
          doctor_specialty: doctor.specialty,
          appointment_date: appointmentDate,
          appointment_time: slot,
          reason: symptomQuery.trim() || "General consultation",
          status: "pending"
        });

      if (error) throw error;

      toast({
        title: "Appointment request submitted!",
        description: `${doctor.name} - ${appointmentDate} at ${slot}`
      });

      await loadAppointments();
    } catch (error: any) {
      console.error("Booking error:", error);
      toast({
        title: "Booking failed",
        description: error.message || "Please try again."
      });
    } finally {
      setLoading(false);
      setBookingSlot("");
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t("doctorAppointments")}</h2>
        <p className="text-primary-foreground/80">
          {t("bookAppointmentsDescription")}
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            {t("findDoctorBySymptoms")}
          </CardTitle>
          <CardDescription>{t("describeSymptoms")}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Input
              placeholder={t("enterSymptomSearch")}
              value={symptomQuery}
              onChange={e => setSymptomQuery(e.target.value)}
              className="flex-1"
              onKeyDown={e => e.key === "Enter" && handleSymptomSearch()}
            />
            <Button onClick={handleSymptomSearch}>
              <Search className="h-4 w-4 mr-2" />
              {t("search")}
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium">Choose appointment date</label>
            <Input
              type="date"
              min={today()}
              value={appointmentDate}
              onChange={e => setAppointmentDate(e.target.value)}
              className="mt-2 max-w-xs"
            />
          </div>
        </CardContent>
      </Card>

      {searchResults.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              {t("availableDoctorsSymptoms")}
            </CardTitle>
            <CardDescription>{t("doctorsAvailableConsultation")}</CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {searchResults.map((doctor, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-semibold">{doctor.name}</h4>
                        <Badge variant="secondary">{doctor.specialty}</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          ★ {doctor.rating}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <p><strong>{t("experience")}:</strong> {doctor.experience}</p>
                        <p><strong>{t("location")}:</strong> {doctor.location}</p>
                        <p><strong>{t("consultationFee")}:</strong> {doctor.fee}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h5 className="font-medium mb-3">
                      Available time slots
                    </h5>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {doctor.availableSlots.map((slot: string) => {
                        const key = `${doctor.name}-${slot}`;

                        return (
                          <Button
                            key={slot}
                            size="sm"
                            variant="outline"
                            disabled={loading}
                            onClick={() => bookAppointment(doctor, slot)}
                          >
                            {bookingSlot === key ? "Booking..." : slot}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            {t("upcomingAppointments")}
          </CardTitle>
          <CardDescription>
            Your actual appointment requests and their latest status.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map(appointment => (
                <div
                  key={appointment.id}
                  className="p-4 border rounded-lg bg-secondary/50"
                >
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h4 className="font-semibold">
                        {appointment.doctor_name || "Doctor"}
                      </h4>
                      <Badge variant="outline">
                        {appointment.doctor_specialty || "Consultation"}
                      </Badge>
                       {appointment.status === "accepted" && (
  <Button
    onClick={() =>
      navigate(`/video-consultation/${appointment.id}`)
    }
  >
    Join Video Consultation
  </Button>
)}
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {appointment.appointment_date}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {appointment.appointment_time}
                        </div>
                        <div className="flex items-center gap-2 sm:col-span-2">
                          <Stethoscope className="h-4 w-4" />
                          {appointment.reason || "General consultation"}
                        </div>
                      </div>
                    </div>

                    <Badge className={statusColor(appointment.status)}>
                      {appointment.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              No appointments booked yet.
            </p>
          )}

          <Button
            variant="outline"
            className="mt-4"
            onClick={loadAppointments}
            disabled={loading}
          >
            Refresh appointments
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
