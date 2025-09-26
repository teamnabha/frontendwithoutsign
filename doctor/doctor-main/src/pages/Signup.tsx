import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { User, Mail, Lock, FileText, Building, MapPin, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { language, setLanguage, t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    licenseNumber: "",
    specialization: "",
    clinicName: "",
    location: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate signup process
    setTimeout(() => {
      toast({
        title: t("accountCreatedSuccess"),
        description: t("welcomeToSwasthLink"),
      });
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-medical-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Language Selector */}
        <div className="flex justify-center mb-6">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-40 bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">🇺🇸 English</SelectItem>
              <SelectItem value="hindi">🇮🇳 हिंदी</SelectItem>
              <SelectItem value="punjabi">🇮🇳 ਪੰਜਾਬੀ</SelectItem>
              <SelectItem value="telugu">🇮🇳 తెలుగు</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Main Card */}
        <Card className="bg-card shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            {/* Logo */}
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="ml-3 text-xl font-bold text-foreground">SwasthLink</span>
            </div>

            <h1 className="text-2xl font-bold text-foreground mb-2">{t("joinMedicalNetwork")}</h1>
            <p className="text-muted-foreground">{t("createProfessionalAccount")}</p>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Google Sign Up */}
            <Button variant="outline" className="w-full" type="button">
              <Mail className="w-4 h-4 mr-2" />
              {t("continueWithGoogle")}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              {t("orSignupWithEmail")}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <User className="w-4 h-4 mr-2" />
                  {t("fullName")}
                </div>
                <Input
                  placeholder="Dr. John Smith"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  {t("emailAddress")}
                </div>
                <Input
                  type="email"
                  placeholder="doctor@hospital.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Lock className="w-4 h-4 mr-2" />
                  {t("password")}
                </div>
                <Input
                  type="password"
                  placeholder="Create secure password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* Medical License */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <FileText className="w-4 h-4 mr-2" />
                  {t("medicalLicenseNumber")}
                </div>
                <Input
                  placeholder="MD123456789"
                  value={formData.licenseNumber}
                  onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* Specialization */}
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">{t("medicalSpecialization")}</div>
                <Select onValueChange={(value) => handleInputChange("specialization", value)}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder={t("selectSpecialization")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                    <SelectItem value="family-medicine">Family Medicine</SelectItem>
                    <SelectItem value="internal-medicine">Internal Medicine</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Clinic Name */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Building className="w-4 h-4 mr-2" />
                  {t("clinicHospitalName")}
                </div>
                <Input
                  placeholder="City General Hospital"
                  value={formData.clinicName}
                  onChange={(e) => handleInputChange("clinicName", e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">{t("location")}</div>
                <div className="flex">
                  <Input
                    placeholder={t("autoDetectLocation")}
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className="bg-input border-border rounded-r-none"
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-l-none border-l-0"
                  >
                    <MapPin className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={loading}
              >
                {loading ? t("loading") || "Creating Account..." : t("createMedicalAccount")}
              </Button>
            </form>

            {/* Sign In Link */}
            <div className="text-center text-sm text-muted-foreground">
              {t("alreadyHaveAccount")}{" "}
              <Link to="/login" className="text-primary hover:underline">
                {t("signInHere")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Signup;