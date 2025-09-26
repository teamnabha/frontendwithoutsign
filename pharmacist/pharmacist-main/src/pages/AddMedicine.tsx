import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { 
  ArrowLeft, 
  Pill, 
  Package, 
  Calendar, 
  Hash,
  Check
} from "lucide-react";

const AddMedicine = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    expiryDate: "",
    stock: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    if (formData.name && formData.dosage && formData.expiryDate && formData.stock) {
      // Create new medicine object
      const newMedicine = {
        id: Date.now(), // Simple ID generation
        nameKey: "custom", // For custom medicines added by user
        name: formData.name, // Keep actual name for custom medicines
        dosage: formData.dosage,
        availability: parseInt(formData.stock),
        expiryDate: formData.expiryDate,
        lowStock: parseInt(formData.stock) < 30
      };
      
      // Get existing medicines from localStorage or use empty array
      const existingMedicines = JSON.parse(localStorage.getItem("medicines") || "[]");
      
      // Add new medicine to the list
      const updatedMedicines = [...existingMedicines, newMedicine];
      
      // Save back to localStorage
      localStorage.setItem("medicines", JSON.stringify(updatedMedicines));
      
      // Navigate back to dashboard
      navigate("/dashboard");
    }
  };

  const isFormValid = formData.name && formData.dosage && formData.expiryDate && formData.stock;

  return (
    <div className="min-h-screen bg-gradient-accent">
      {/* Header */}
      <div className="bg-white shadow-lg p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-primary hover:bg-gray-100"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg">{t("backToDashboard")}</span>
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="bg-gradient-primary text-white px-4 py-2 rounded-lg font-bold text-lg">
              SwasthLink
            </div>
            <h1 className="text-2xl font-bold text-primary">{t("addNewMed")}</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto p-6">
        <Card className="shadow-xl border-l-4 border-l-primary">
          <CardHeader className="bg-gradient-primary text-white rounded-t-lg">
            <div className="flex items-center gap-3">
              <Pill className="w-8 h-8 text-white" />
              <div>
                <CardTitle className="text-2xl font-bold">{t("addNewMed")}</CardTitle>
                <p className="text-white/80">{t("enterMedDetails")}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8 space-y-6">
            {/* Medicine Name */}
            <div className="space-y-2">
              <Label className="text-lg font-medium flex items-center gap-2">
                <Pill className="h-5 w-5 text-primary" />
                {t("medicineName")}
              </Label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder={t("enterMedName")}
                className="h-12 text-lg border-2 border-primary/20 focus:border-primary rounded-lg"
              />
            </div>

            {/* Dosage */}
            <div className="space-y-2">
              <Label className="text-lg font-medium flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                {t("dosage")}
              </Label>
              <Input
                type="text"
                value={formData.dosage}
                onChange={(e) => handleInputChange("dosage", e.target.value)}
                placeholder={t("enterDosageExample")}
                className="h-12 text-lg border-2 border-primary/20 focus:border-primary rounded-lg"
              />
            </div>

            {/* Expiry Date */}
            <div className="space-y-2">
              <Label className="text-lg font-medium flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                {t("expiryDate")}
              </Label>
              <Input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                className="h-12 text-lg border-2 border-primary/20 focus:border-primary rounded-lg"
              />
            </div>

            {/* Stock Quantity */}
            <div className="space-y-2">
              <Label className="text-lg font-medium flex items-center gap-2">
                <Hash className="h-5 w-5 text-primary" />
                {t("stockQuantity")}
              </Label>
              <Input
                type="number"
                value={formData.stock}
                onChange={(e) => handleInputChange("stock", e.target.value)}
                placeholder={t("enterUnits")}
                min="1"
                className="h-12 text-lg border-2 border-primary/20 focus:border-primary rounded-lg"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <Button
                onClick={handleSubmit}
                disabled={!isFormValid}
                className="w-full h-14 text-lg font-medium bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check className="h-6 w-6 mr-3" />
                {t("addMedicineBtn")}{t("toInventory")}
              </Button>
            </div>

            {!isFormValid && (
              <p className="text-center text-muted-foreground text-sm">
                {t("fillAllFields")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddMedicine;