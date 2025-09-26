import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Lock, Phone, Mail, Building, MapPin, Globe } from "lucide-react";

const Login = () => {
  const { t, setLanguage } = useLanguage();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    phone: "",
    pharmacyName: "",
    address: "",
    licenseNumber: "",
    language: "english"
  });
  const navigate = useNavigate();

  const handleLogin = () => {
    // Mock login - in real app this would validate credentials
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userProfile", JSON.stringify({
      email: formData.email,
      pharmacyName: formData.pharmacyName || t("defaultPharmacyName"),
      address: formData.address || t("defaultAddress"),
      phone: formData.phone || t("defaultPhone"),
      licenseNumber: formData.licenseNumber || t("defaultLicense"),
      language: formData.language
    }));
    navigate("/dashboard");
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'language') {
      setLanguage(value as any);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      {/* Language Selector */}
      <div className="absolute top-4 right-4">
        <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
          <SelectTrigger className="w-40 bg-white/20 backdrop-blur-sm border-white/30 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="english">English</SelectItem>
            <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
            <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
            <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Card className="w-full max-w-md mx-auto shadow-2xl">
        <CardHeader className="text-center pb-2">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-secondary rounded-full flex items-center justify-center">
            <Building className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            SwasthLink
          </h1>
          <p className="text-xl font-semibold text-primary mb-2">
            Pharmacist Portal
          </p>
          <p className="text-lg text-muted-foreground">
            {isSignUp ? t("createAccount") : t("welcomeBack")}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-lg font-medium flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              {t("emailAddress")}
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="h-14 text-lg"
              placeholder={t("enterEmailPlaceholder")}
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-lg font-medium flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              {t("password")}
            </Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="h-14 text-lg"
              placeholder={t("enterPasswordPlaceholder")}
            />
          </div>

          {/* Sign Up Additional Fields */}
          {isSignUp && (
            <>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-lg font-medium flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  {t("phoneNumber")}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="h-14 text-lg"
                  placeholder={t("enterPhonePlaceholder")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pharmacyName" className="text-lg font-medium flex items-center gap-2">
                  <Building className="w-5 h-5 text-primary" />
                  {t("pharmacyName")}
                </Label>
                <Input
                  id="pharmacyName"
                  value={formData.pharmacyName}
                  onChange={(e) => handleInputChange("pharmacyName", e.target.value)}
                  className="h-14 text-lg"
                  placeholder={t("enterPharmacyNamePlaceholder")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-lg font-medium flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {t("address")}
                </Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="h-14 text-lg"
                  placeholder={t("enterPharmacyAddressPlaceholder")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="licenseNumber" className="text-lg font-medium flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  {t("licenseNumber")}
                </Label>
                <Input
                  id="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                  className="h-14 text-lg"
                  placeholder={t("enterLicenseNumberPlaceholder")}
                />
              </div>
            </>
          )}

          {/* Language Selection */}
          <div className="space-y-2">
            <Label className="text-lg font-medium flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              {t("preferredLanguage")}
            </Label>
            <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
              <SelectTrigger className="h-14 text-lg">
                <SelectValue placeholder={t("selectLanguagePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
                <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Button
              onClick={handleLogin}
              className="w-full h-14 text-lg font-semibold bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {isSignUp ? t("createAccount") : t("signIn")}
            </Button>

            <div className="text-center">
              <Button
                variant="ghost"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-lg text-primary hover:text-primary/80"
              >
                {isSignUp 
                  ? t("alreadyHaveAccount")
                  : t("dontHaveAccount")
                }
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;