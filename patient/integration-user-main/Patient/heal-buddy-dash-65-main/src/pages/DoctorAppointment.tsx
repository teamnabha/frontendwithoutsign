import { Search, Calendar, Clock, User, Stethoscope, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DoctorAppointment() {
  const { t } = useLanguage();
  const [symptomQuery, setSymptomQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Mock data
  const upcomingAppointments = [
    {
      id: "1",
      doctor: "Dr. Amit Sharma",
      specialty: "Cardiologist",
      date: "2024-01-25",
      time: "10:30 AM",
      type: "Follow-up",
      location: "Heart Care Clinic, Bandra"
    },
    {
      id: "2",
      doctor: "Dr. Priya Patel",
      specialty: "Dermatologist", 
      date: "2024-01-28",
      time: "3:00 PM",
      type: "Consultation",
      location: "Skin Health Center, Worli"
    }
  ];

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
        title: t('noDoctorsFound'),
        description: t('tryDifferentSymptoms'),
      });
    }
  };

  const bookAppointment = (doctor: any, slot: string) => {
    toast({
      title: t('appointmentBooked'),
      description: `${doctor.name} - ${slot}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('doctorAppointments')}</h2>
        <p className="text-primary-foreground/80">
          {t('bookAppointmentsDescription')}
        </p>
      </div>

      {/* Symptom Search - Main Focus */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            {t('findDoctorBySymptoms')}
          </CardTitle>
          <CardDescription>
            {t('describeSymptoms')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Input
              placeholder={t('enterSymptomSearch')}
              value={symptomQuery}
              onChange={(e) => setSymptomQuery(e.target.value)}
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleSymptomSearch()}
            />
            <Button onClick={handleSymptomSearch}>
              <Search className="h-4 w-4 mr-2" />
              {t('search')}
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>{t('commonSearches')}</p>
          </div>
        </CardContent>
      </Card>

      {/* Available Doctors - Search Results */}
      {searchResults.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              {t('availableDoctorsSymptoms')}
            </CardTitle>
            <CardDescription>
              {t('doctorsAvailableConsultation')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {searchResults.map((doctor, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{doctor.name}</h4>
                        <Badge variant="secondary">{doctor.specialty}</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800">⭐ {doctor.rating}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <p><strong>{t('experience')}:</strong> {doctor.experience}</p>
                        <p><strong>{t('location')}:</strong> {doctor.location}</p>
                        <p><strong>{t('consultationFee')}:</strong> {doctor.fee}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <h5 className="font-medium mb-3">{t('availableTimeSlotsToday')}</h5>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                      {doctor.availableSlots.map((slot, slotIndex) => (
                        <Button
                          key={slotIndex}
                          size="sm"
                          variant="outline"
                          className="text-xs"
                          onClick={() => bookAppointment(doctor, slot)}
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        {t('bookNow')}
                      </Button>
                      <Button size="sm" variant="outline">
                        {t('viewProfile')}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Appointments - Separate Section */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            {t('upcomingAppointments')}
          </CardTitle>
          <CardDescription>
            {t('scheduledConsultations')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="p-4 border rounded-lg bg-secondary/50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{appointment.doctor}</h4>
                        <Badge variant="outline">{appointment.specialty}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center gap-2 col-span-2">
                          <Stethoscope className="h-4 w-4" />
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Badge className="bg-accent text-accent-foreground">
                      {appointment.type}
                    </Badge>
                  </div>
                  
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      {t('reschedule')}
                    </Button>
                    <Button size="sm" variant="outline">
                      {t('cancel')}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              {t('noUpcomingAppointments')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}