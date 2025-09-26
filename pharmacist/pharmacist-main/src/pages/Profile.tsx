import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Edit, 
  Save, 
  X, 
  Building, 
  Mail, 
  Phone, 
  MapPin, 
  User,
  LogOut,
  Globe
} from "lucide-react";

interface UserProfile {
  email: string;
  pharmacyName: string;
  address: string;
  phone: string;
  licenseNumber: string;
  language: string;
}

const Profile = () => {
  const { t, setLanguage } = useLanguage();
  const [profile, setProfile] = useState<UserProfile>({
    email: "",
    pharmacyName: "",
    address: "",
    phone: "",
    licenseNumber: "",
    language: "english"
  });
  const [editMode, setEditMode] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const navigate = useNavigate();

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);
      setProfile(parsedProfile);
      setEditedProfile(parsedProfile);
    }
  }, []);

  const handleSave = () => {
    setProfile(editedProfile);
    localStorage.setItem("userProfile", JSON.stringify(editedProfile));
    setEditMode(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setEditMode(false);
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditedProfile(prev => ({ ...prev, [field]: value }));
    if (field === 'language') {
      setLanguage(value as any);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userProfile");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-accent">
      {/* Header */}
      <div className="bg-white shadow-lg p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-primary hover:bg-primary/10"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg">{t("backToDashboard")}</span>
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="bg-gradient-primary text-white px-4 py-2 rounded-lg font-bold text-lg">
              SwasthLink
            </div>
            <h1 className="text-2xl font-bold text-primary">{t("profileSettings")}</h1>
          </div>
          
          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            {t("logout")}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-xl">
          <CardHeader className="text-center bg-gradient-primary text-white rounded-t-lg">
            <div className="w-24 h-24 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold">{t("pharmacyProfile")}</CardTitle>
            <p className="text-white/80 text-lg">{t("drTitle")} {profile.pharmacyName || 'John Smith'}</p>
            <p className="text-white/70">{t("managePharmaInfo")}</p>
          </CardHeader>

          <CardContent className="p-8 space-y-6">
            {/* Edit Mode Toggle */}
            <div className="flex justify-end gap-2">
              {editMode ? (
                <>
                  <Button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white flex items-center gap-2"
                  >
                    <Save className="h-4 w-4" />
                    {t("saveChanges")}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    className="flex items-center gap-2 border-gray-300 hover:bg-gray-50"
                  >
                    <X className="h-4 w-4" />
                  {t("cancel")}
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => setEditMode(true)}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white flex items-center gap-2"
                >
                  <Edit className="h-4 w-4" />
                  {t("editProfile")}
                </Button>
              )}
            </div>

            {/* Profile Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  {t("emailAddress")}
                </Label>
                {editMode ? (
                  <Input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="h-12 text-lg"
                  />
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.email}
                  </div>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  {t("phoneNumber")}
                </Label>
                {editMode ? (
                  <Input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="h-12 text-lg"
                  />
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.phone}
                  </div>
                )}
              </div>

              {/* Pharmacy Name */}
              <div className="space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <Building className="w-5 h-5 text-primary" />
                  {t("pharmacyName")}
                </Label>
                {editMode ? (
                  <Input
                    value={editedProfile.pharmacyName}
                    onChange={(e) => handleInputChange("pharmacyName", e.target.value)}
                    className="h-12 text-lg"
                  />
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.pharmacyName}
                  </div>
                )}
              </div>

              {/* License Number */}
              <div className="space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  {t("licenseNumber")}
                </Label>
                {editMode ? (
                  <Input
                    value={editedProfile.licenseNumber}
                    onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                    className="h-12 text-lg"
                  />
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.licenseNumber}
                  </div>
                )}
              </div>

              {/* Address - Full Width */}
              <div className="md:col-span-2 space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {t("address")}
                </Label>
                {editMode ? (
                  <Input
                    value={editedProfile.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    className="h-12 text-lg"
                  />
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.address}
                  </div>
                )}
              </div>

              {/* Language Selection */}
              <div className="space-y-2">
                <Label className="text-lg font-medium flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  {t("preferredLanguage")}
                </Label>
                {editMode ? (
                  <Select value={editedProfile.language} onValueChange={(value) => handleInputChange("language", value)}>
                    <SelectTrigger className="h-12 text-lg border-2 border-primary/20 focus:border-primary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                      <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
                      <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="h-12 px-3 py-2 bg-muted rounded-md flex items-center text-lg">
                    {profile.language === "english" && "English"}
                    {profile.language === "hindi" && "हिंदी (Hindi)"}
                    {profile.language === "telugu" && "తెలుగు (Telugu)"}
                    {profile.language === "punjabi" && "ਪੰਜਾਬੀ (Punjabi)"}
                  </div>
                )}
              </div>
            </div>

            {/* Additional Info Section */}
            <div className="mt-8 pt-6 border-t border-muted">
              <h3 className="text-xl font-semibold text-primary mb-4">{t("accountInfo")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
                <div>
                  <span className="font-medium">{t("accountStatus")}</span>
                  <span className="ml-2 text-green-600 font-medium">{t("active")}</span>
                </div>
                <div>
                  <span className="font-medium">{t("memberSince")}</span>
                  <span className="ml-2">{t("defaultMemberSince")}</span>
                </div>
                <div>
                  <span className="font-medium">{t("lastLogin")}</span>
                  <span className="ml-2">{t("today")}</span>
                </div>
                <div>
                  <span className="font-medium">{t("plan")}</span>
                  <span className="ml-2 text-primary font-medium">{t("professional")}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;