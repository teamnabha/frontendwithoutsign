import { Search, MapPin, Phone, Clock, Pill, ClipboardPaste } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "@/hooks/use-toast";

export default function MedicineAvailability() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [prescriptionText, setPrescriptionText] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Mock data
  const nearbyPharmacies = [
    {
      name: "Apollo Pharmacy",
      distance: "0.5 km",
      address: "123 Main Street, Bandra West, Mumbai",
      phone: "+91 22 2640 1234",
      timing: "24/7",
      availability: "In Stock",
      rating: 4.5,
      hasRequiredMeds: true
    },
    {
      name: "MedPlus",
      distance: "0.8 km",
      address: "456 Hill Road, Bandra West, Mumbai",
      phone: "+91 22 2640 5678",
      timing: "8 AM - 11 PM",
      availability: "Limited Stock",
      rating: 4.2,
      hasRequiredMeds: true
    },
    {
      name: "Netmeds",
      distance: "1.2 km",
      address: "789 Turner Road, Bandra West, Mumbai",
      phone: "+91 22 2640 9101",
      timing: "9 AM - 10 PM",
      availability: "Out of Stock",
      rating: 4.3,
      hasRequiredMeds: false
    },
    {
      name: "PharmEasy",
      distance: "1.5 km",
      address: "321 Linking Road, Bandra West, Mumbai",
      phone: "+91 22 2640 1121",
      timing: "24/7",
      availability: "In Stock",
      rating: 4.6,
      hasRequiredMeds: true
    }
  ];

  const availableMedicines = [
    { name: "Paracetamol 500mg", category: "Pain Relief", price: "₹25", generic: "Available" },
    { name: "Amoxicillin 250mg", category: "Antibiotic", price: "₹180", generic: "Available" },
    { name: "Metformin 500mg", category: "Diabetes", price: "₹150", generic: "Available" },
    { name: "Omeprazole 20mg", category: "Acidity", price: "₹95", generic: "Available" },
    { name: "Cetirizine 10mg", category: "Allergy", price: "₹45", generic: "Available" },
    { name: "Vitamin D3", category: "Supplement", price: "₹320", generic: "Available" }
  ];

  const parsePrescription = (text: string): string[] => {
    // Simple prescription parsing - look for common medicine patterns
    const medicinePatterns = [
      /paracetamol/i,
      /amoxicillin/i, 
      /metformin/i,
      /omeprazole/i,
      /cetirizine/i,
      /vitamin/i,
      /aspirin/i,
      /ibuprofen/i
    ];
    
    const foundMedicines: string[] = [];
    medicinePatterns.forEach(pattern => {
      if (pattern.test(text)) {
        const match = text.match(pattern);
        if (match) {
          foundMedicines.push(match[0]);
        }
      }
    });
    
    return foundMedicines;
  };

  const handlePrescriptionSearch = () => {
    if (prescriptionText.trim()) {
      const foundMedicines = parsePrescription(prescriptionText);
      setSearchResults(foundMedicines);
      setShowResults(true);
      
      if (foundMedicines.length > 0) {
        toast({
          title: t('prescriptionProcessed'),
          description: t('foundMedicinesCount').replace('{count}', foundMedicines.length.toString())
        });
      } else {
        toast({
          title: t('noMedicinesFound'),
          description: t('checkPrescriptionText'),
          variant: "destructive"
        });
      }
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setPrescriptionText(text);
      toast({
        title: t('prescriptionPasted'),
        description: t('readyToSearchMedicines')
      });
    } catch (err) {
      toast({
        title: t('cannotAccessClipboard'),
        description: t('pastePrescriptionManually'),
        variant: "destructive"
      });
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "In Stock": return "bg-green-100 text-green-800 border-green-200";
      case "Limited Stock": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Out of Stock": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredPharmacies = showResults 
    ? nearbyPharmacies.filter(pharmacy => pharmacy.hasRequiredMeds)
    : nearbyPharmacies;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('medicineAvailability')}</h2>
        <p className="text-primary-foreground/80">
          {t('findMedicinesNearby')}
        </p>
      </div>

      {/* Prescription Search */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            {t('searchPrescription')}
          </CardTitle>
          <CardDescription>
            {t('pasteEPrescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={handlePasteFromClipboard}
                className="flex items-center gap-2"
              >
                <ClipboardPaste className="h-4 w-4" />
                {t('pasteFromClipboard')}
              </Button>
            </div>
            
            <Textarea
              placeholder={t('pastePrescriptionPlaceholder')}
              value={prescriptionText}
              onChange={(e) => setPrescriptionText(e.target.value)}
              className="min-h-[100px]"
            />
            
            <Button onClick={handlePrescriptionSearch} disabled={!prescriptionText.trim()}>
              <Search className="h-4 w-4 mr-2" />
              {t('searchMedicines')}
            </Button>
          </div>
          
          {showResults && searchResults.length > 0 && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">{t('foundMedicines')}</h4>
              <div className="flex flex-wrap gap-2">
                {searchResults.map((medicine, index) => (
                  <Badge key={index} className="bg-green-100 text-green-800">
                    {medicine}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="text-sm text-muted-foreground">
            <p>{t('prescriptionTip')}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Available Medicines */}
        <div className="flex-1">
          <Card className="shadow-lg h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-primary" />
                {t('availableMedicines')}
              </CardTitle>
              <CardDescription>
                {t('commonMedicinesDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {availableMedicines.map((medicine, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{medicine.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {medicine.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {medicine.generic}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">{medicine.price}</p>
                        <p className="text-xs text-muted-foreground">{t('startingFrom')}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nearby Pharmacies */}
        <div className="flex-1">
          <Card className="shadow-lg h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {t('nearbyPharmacies')}
                {showResults && (
                  <Badge className="bg-primary/10 text-primary">
                    {t('withRequiredMedicines')}
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                {showResults 
                  ? t('pharmaciesWithMedicines')
                  : t('pharmaciesNearby')
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredPharmacies.map((pharmacy, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{pharmacy.name}</h4>
                          <Badge className="text-xs">⭐ {pharmacy.rating}</Badge>
                          {showResults && pharmacy.hasRequiredMeds && (
                            <Badge className="text-xs bg-green-100 text-green-800">
                              ✓ {t('hasMedicines')}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {pharmacy.distance} {t('away')}
                        </p>
                      </div>
                      <Badge className={`text-xs border ${getAvailabilityColor(pharmacy.availability)}`}>
                        {pharmacy.availability}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <p className="text-muted-foreground">{pharmacy.address}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <p className="text-muted-foreground">{pharmacy.phone}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <p className="text-muted-foreground">{pharmacy.timing}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1">
                        {t('call')}
                      </Button>
                      <Button size="sm" className="flex-1">
                        {t('getDirections')}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}