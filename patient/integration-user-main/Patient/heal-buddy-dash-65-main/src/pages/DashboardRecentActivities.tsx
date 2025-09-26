import { Clock, Stethoscope, Pill } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DashboardRecentActivities() {
  const { t } = useLanguage();

  // Mock data
  const recentConsultations = [
    { doctor: "Dr. Amit Sharma", date: "2024-01-15", time: "10:30 AM", type: "Cardiology" },
    { doctor: "Dr. Priya Patel", date: "2024-01-10", time: "2:00 PM", type: "Dermatology" },
    { doctor: "Dr. Rajesh Kumar", date: "2024-01-05", time: "11:15 AM", type: "General" },
    { doctor: "Dr. Meera Singh", date: "2024-01-02", time: "3:30 PM", type: "Orthopedic" },
    { doctor: "Dr. Arjun Verma", date: "2023-12-28", time: "9:00 AM", type: "Neurology" },
  ];

  const recentMedicines = [
    { name: "Metformin 500mg", pharmacy: "Apollo Pharmacy", date: "2024-01-12" },
    { name: "Vitamin D3", pharmacy: "MedPlus", date: "2024-01-08" },
    { name: "Omega-3 Capsules", pharmacy: "Netmeds", date: "2024-01-03" },
    { name: "Paracetamol 650mg", pharmacy: "1mg", date: "2023-12-30" },
    { name: "Blood Pressure Monitor", pharmacy: "Pharmeasy", date: "2023-12-25" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('recentActivities')}</h2>
        <p className="text-primary-foreground/80">
          All your recent consultations and medicine purchases
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Consultations */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              Recent Consultations
            </CardTitle>
            <CardDescription>
              Your consultation history
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentConsultations.map((consultation, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{consultation.doctor}</p>
                    <p className="text-xs text-muted-foreground">{consultation.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{consultation.date}</p>
                    <p className="text-xs font-medium">{consultation.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Medicines */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5 text-primary" />
              Recent Medicines
            </CardTitle>
            <CardDescription>
              Your medicine purchase history
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentMedicines.map((medicine, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{medicine.name}</p>
                    <p className="text-xs text-muted-foreground">{medicine.pharmacy}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{medicine.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}