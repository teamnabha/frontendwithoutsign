import { FileText, Clock, Copy, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Records() {
  const { t } = useLanguage();
  const [selectedPrescription, setSelectedPrescription] = useState<string | null>(null);

  // Mock data
  const consultationsBooked = [
    {
      id: "1",
      doctor: "Dr. Amit Sharma",
      date: "2024-01-15",
      time: "10:30 AM",
      type: "Cardiology",
      status: "attended",
      prescription: {
        medicines: [
          { name: "Metformin 500mg", dosage: "1 tablet twice daily", duration: "30 days" },
          { name: "Vitamin D3", dosage: "1 capsule once daily", duration: "60 days" }
        ],
        notes: "Regular exercise recommended. Follow-up in 2 weeks."
      }
    },
    {
      id: "2",
      doctor: "Dr. Priya Patel",
      date: "2024-01-10",
      time: "2:00 PM",
      type: "Dermatology",
      status: "attended",
      prescription: {
        medicines: [
          { name: "Tretinoin Cream", dosage: "Apply once at bedtime", duration: "21 days" }
        ],
        notes: "Avoid direct sunlight. Use sunscreen daily."
      }
    },
    {
      id: "3",
      doctor: "Dr. Rajesh Kumar",
      date: "2024-01-20",
      time: "11:15 AM",
      type: "General",
      status: "missed"
    }
  ];

  const medicinesBought = [
    { name: "Metformin 500mg", pharmacy: "Apollo Pharmacy", quantity: "30 tablets", date: "2024-01-12", price: "₹150" },
    { name: "Vitamin D3", pharmacy: "MedPlus", quantity: "60 capsules", date: "2024-01-08", price: "₹320" },
    { name: "Omega-3 Capsules", pharmacy: "Netmeds", quantity: "30 capsules", date: "2024-01-03", price: "₹450" },
  ];

  const copyPrescription = (prescription: any) => {
    const prescriptionText = `
PRESCRIPTION
Doctor: ${consultationsBooked.find(c => c.prescription === prescription)?.doctor}
Date: ${consultationsBooked.find(c => c.prescription === prescription)?.date}

MEDICINES:
${prescription.medicines.map((med: any) => `• ${med.name} - ${med.dosage} for ${med.duration}`).join('\n')}

NOTES:
${prescription.notes}
    `.trim();
    
    navigator.clipboard.writeText(prescriptionText);
    toast({
      title: t('prescriptionCopied'),
      description: t('prescriptionCopiedDescription'),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('medicalRecords')}</h2>
        <p className="text-primary-foreground/80">
          {t('viewConsultationHistory')}
        </p>
      </div>

      <Tabs defaultValue="consultations" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="consultations">{t('consultationsBooked')}</TabsTrigger>
          <TabsTrigger value="medicines">{t('medicinesBought')}</TabsTrigger>
        </TabsList>

        <TabsContent value="consultations" className="space-y-4">
          {/* Attended Appointments */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                {t('attendedAppointments')}
              </CardTitle>
              <CardDescription>
                {t('consultationsSuccessfullyAttended')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {consultationsBooked
                  .filter(consultation => consultation.status === "attended")
                  .map((consultation) => (
                    <div key={consultation.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold">{consultation.doctor}</h4>
                          <p className="text-sm text-muted-foreground">{consultation.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {consultation.date} at {consultation.time}
                          </p>
                        </div>
                        <Badge className="bg-accent text-accent-foreground">
                          {t('attended')}
                        </Badge>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedPrescription(
                            selectedPrescription === consultation.id ? null : consultation.id
                          )}
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          {t('viewPrescription')}
                        </Button>
                      </div>

                      {selectedPrescription === consultation.id && consultation.prescription && (
                        <div className="mt-4 p-4 bg-secondary rounded-lg">
                          <h5 className="font-semibold mb-2">{t('prescriptionDetails')}</h5>
                          <div className="space-y-2 mb-3">
                            <h6 className="font-medium text-sm">{t('medicines')}</h6>
                            {consultation.prescription.medicines.map((medicine, index) => (
                              <div key={index} className="text-sm">
                                <strong>{medicine.name}</strong> - {medicine.dosage} for {medicine.duration}
                              </div>
                            ))}
                          </div>
                          
                          {consultation.prescription.notes && (
                            <div className="mb-3">
                              <h6 className="font-medium text-sm">{t('notes')}</h6>
                              <p className="text-sm text-muted-foreground">
                                {consultation.prescription.notes}
                              </p>
                            </div>
                          )}
                          
                          <Button
                            size="sm"
                            onClick={() => copyPrescription(consultation.prescription)}
                            className="flex items-center gap-2"
                          >
                            <Copy className="h-4 w-4" />
                            {t('copyPrescription')}
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Missed Appointments */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-destructive" />
                {t('missedAppointments')}
              </CardTitle>
              <CardDescription>
                {t('appointmentsUnableToAttend')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {consultationsBooked
                  .filter(consultation => consultation.status === "missed")
                  .map((consultation) => (
                    <div key={consultation.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">{consultation.doctor}</h4>
                          <p className="text-sm text-muted-foreground">{consultation.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {consultation.date} at {consultation.time}
                          </p>
                        </div>
                        <Badge variant="destructive">
                          Missed
                        </Badge>
                      </div>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-3"
                      >
                        Reschedule Appointment
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medicines" className="space-y-4">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Medicine Purchase History
              </CardTitle>
              <CardDescription>
                Complete list of medicines you have purchased
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {medicinesBought.map((medicine, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold">{medicine.name}</h4>
                        <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-muted-foreground">
                          <p><strong>Pharmacy:</strong> {medicine.pharmacy}</p>
                          <p><strong>Quantity:</strong> {medicine.quantity}</p>
                          <p><strong>Date:</strong> {medicine.date}</p>
                          <p><strong>Price:</strong> {medicine.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}