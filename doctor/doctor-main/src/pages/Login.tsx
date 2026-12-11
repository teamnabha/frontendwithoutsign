import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Lock, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/lib/supabase";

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

  const email = formData.email.trim().toLowerCase();

  try {
    const { data, error } = await supabase.functions.invoke(
      "doctor-appointments",
      {
        body: { action: "list" },
        headers: {
          "x-doctor-email": email,
          "x-doctor-password": formData.password,
        },
      }
    );

    if (error || data?.error) {
      toast({
        title: "Login failed",
        description: data?.error || error?.message || "Invalid credentials",
        variant: "destructive",
      });
      return;
    }

    sessionStorage.setItem(
      "swasthlink_doctor_session",
      JSON.stringify({
        email,
        password: formData.password,
      })
    );

    toast({
      title: "Login successful",
      description: "Welcome to SwasthLink!",
    });

    navigate("/dashboard");
  } catch (error) {
    toast({
      title: "Login failed",
      description: "Unable to connect to the server.",
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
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
              <SelectItem value="en">🇺🇸 English</SelectItem>
              <SelectItem value="hi">🇮🇳 हिंदी</SelectItem>
              <SelectItem value="pa">🇮🇳 ਪੰਜਾਬੀ</SelectItem>
              <SelectItem value="te">🇮🇳 తెలుగు</SelectItem>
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