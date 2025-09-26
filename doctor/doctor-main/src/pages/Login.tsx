import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Lock, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { language, setLanguage, t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      toast({
        title: t("loginSuccessful"),
        description: t("welcomeBackToSwasthLink"),
      });
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 via-medical-bg to-primary/5 flex items-center justify-center p-4">
      {/* Background overlay with medical theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/10" />
      
      <div className="relative w-full max-w-md">
        {/* Language Selector */}
        <div className="flex justify-center mb-6">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-40 bg-card/80 backdrop-blur-sm border-border">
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
        <Card className="bg-card/95 backdrop-blur-sm shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            {/* Logo */}
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="ml-3 text-xl font-bold text-foreground">SwasthLink</span>
            </div>

            <h1 className="text-xl font-semibold text-foreground mb-2">
              {t("signInToDashboard")}
            </h1>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Google Sign In */}
            <Button variant="outline" className="w-full" type="button">
              <Mail className="w-4 h-4 mr-2" />
              {t("continueWithGoogle")}
            </Button>

            <div className="text-center text-sm text-primary font-medium">
              {t("orLoginWithEmail")}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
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
                  className="bg-input border-border h-12"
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
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="bg-input border-border h-12"
                  required
                />
              </div>

              {/* Forgot Password */}
              <div className="text-left">
                <Link to="#" className="text-sm text-primary hover:underline">
                  {t("forgotPassword")}
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-medium"
                disabled={loading}
              >
                {loading ? t("loading") || "Signing in..." : t("signInToDashboard")}
              </Button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center text-sm text-muted-foreground">
              {t("dontHaveAccount")}{" "}
              <Link to="/" className="text-primary hover:underline">
                {t("createAccount")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;