import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  User, 
  Bell, 
  Pill, 
  Calendar, 
  Package, 
  RefreshCw,
  Plus,
  Check
} from "lucide-react";

// Mock medicine data
const initialMedicines = [
  {
    id: 1,
    nameKey: "paracetamol500mg",
    dosage: "500mg",
    availability: 150,
    expiryDate: "2025-12-15",
    lowStock: false
  },
  {
    id: 2,
    nameKey: "amoxicillin250mg",
    dosage: "250mg", 
    availability: 25,
    expiryDate: "2025-08-20",
    lowStock: true
  },
  {
    id: 3,
    nameKey: "ibuprofen400mg",
    dosage: "400mg",
    availability: 80,
    expiryDate: "2026-03-10",
    lowStock: false
  },
  {
    id: 4,
    nameKey: "cetirizine10mg",
    dosage: "10mg",
    availability: 15,
    expiryDate: "2025-11-05",
    lowStock: true
  }
];

const Dashboard = () => {
  const { t } = useLanguage();
  const [medicines, setMedicines] = useState(() => {
    // Load medicines from localStorage if available, otherwise use initial data
    const savedMedicines = localStorage.getItem("medicines");
    if (savedMedicines) {
      return JSON.parse(savedMedicines);
    }
    // Save initial data to localStorage for first time
    localStorage.setItem("medicines", JSON.stringify(initialMedicines));
    return initialMedicines;
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [refillMode, setRefillMode] = useState<number | null>(null);
  const [refillAmount, setRefillAmount] = useState("");
  const navigate = useNavigate();

  const filteredMedicines = medicines.filter(medicine =>
    (medicine.nameKey ? t(medicine.nameKey) : medicine.name).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRefill = (medicineId: number) => {
    setRefillMode(medicineId);
    setRefillAmount("");
  };

  const handleUpdateStock = (medicineId: number) => {
    const amount = parseInt(refillAmount);
    if (!isNaN(amount) && amount > 0) {
      const updatedMedicines = medicines.map(med => 
        med.id === medicineId 
          ? { ...med, availability: med.availability + amount, lowStock: (med.availability + amount) < 30 }
          : med
      );
      setMedicines(updatedMedicines);
      // Update localStorage
      localStorage.setItem("medicines", JSON.stringify(updatedMedicines));
      setRefillMode(null);
      setRefillAmount("");
    }
  };

  const getStockBadgeColor = (availability: number, lowStock: boolean) => {
    if (lowStock) return "bg-red-100 text-red-800 border-red-200";
    if (availability > 100) return "bg-green-100 text-green-800 border-green-200";
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-accent">
      {/* Header */}
      <div className="bg-white shadow-lg p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Profile Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/profile")}
            className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 shadow-lg"
          >
            <User className="h-6 w-6" />
          </Button>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder={t("searchMedicines")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 text-lg rounded-full border-2 border-primary/20 focus:border-primary"
            />
          </div>

          {/* App Logo */}
          <div className="mx-4">
            <div className="bg-gradient-primary text-white px-4 py-2 rounded-lg font-bold text-lg">
              MediTrack
            </div>
          </div>

          {/* {t("notifications")} Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/notifications")}
            className="h-12 w-12 rounded-full bg-gradient-secondary text-primary hover:opacity-80 relative"
          >
            <Bell className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              3
            </div>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary mb-2">{t("medicineInventory")}</h1>
              <p className="text-lg text-muted-foreground">{t("managePharma")}</p>
            </div>
            <Button
              onClick={() => navigate("/add-medicine")}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium h-12 px-6 shadow-lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              {t("addNewMedicine")}
            </Button>
          </div>
        </div>

        {/* Medicine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map((medicine) => (
            <Card key={medicine.id} className="shadow-lg hover:shadow-xl transition-shadow border-l-4 border-l-primary">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Pill className="h-5 w-5 text-primary" />
                  {medicine.nameKey ? t(medicine.nameKey) : medicine.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Dosage */}
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{t("dosageLabel")}</span>
                  <span className="font-medium">{medicine.dosage}</span>
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{t("stockLabel")}</span>
                    <Badge className={getStockBadgeColor(medicine.availability, medicine.lowStock)}>
                      {medicine.availability} {t("units")}
                    </Badge>
                  </div>
                </div>

                {/* Expiry Date */}
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{t("expiresLabel")}</span>
                  <span className="font-medium">{formatDate(medicine.expiryDate)}</span>
                </div>

                {/* Refill Section */}
                {refillMode === medicine.id ? (
                  <div className="space-y-3 pt-2 border-t">
                    <div className="flex items-center gap-2">
                      <Plus className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">{t("enterUpdatedMeds")}</span>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        value={refillAmount}
                        onChange={(e) => setRefillAmount(e.target.value)}
                        placeholder={t("quantityToAdd")}
                        className="flex-1 h-10"
                        min="1"
                      />
                      <Button
                        onClick={() => handleUpdateStock(medicine.id)}
                        className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4"
                        disabled={!refillAmount || parseInt(refillAmount) <= 0}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      onClick={() => setRefillMode(null)}
                      className="w-full text-sm"
                    >
                      {t("cancel")}
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleRefill(medicine.id)}
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium h-11"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    {t("refillStock")}
                  </Button>
                )}

                {/* Low Stock Warning */}
                {medicine.lowStock && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                    <p className="text-red-800 text-sm font-medium">⚠️ {t("lowStockAlert")}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMedicines.length === 0 && (
          <div className="text-center py-12">
            <Pill className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium text-muted-foreground mb-2">{t("noMedicinesFound")}</h3>
            <p className="text-muted-foreground">{t("tryAdjustingSearch")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;