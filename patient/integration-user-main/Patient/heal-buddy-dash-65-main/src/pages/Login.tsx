import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Stethoscope, Mail, Phone } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSelector } from "@/components/LanguageSelector";
import { toast } from "@/hooks/use-toast";

export default function Login() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    phone: "",
    password: "",
    name: ""
  });

  const handleLogin = async (type: 'email' | 'phone') => {
    if (!loginData.password || loginData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive"
      });
      return;
    }

    if (type === 'email' && !loginData.email) {
      toast({
        title: "Error", 
        description: "Email is required",
        variant: "destructive"
      });
      return;
    }

    if (type === 'phone' && !loginData.phone) {
      toast({
        title: "Error",
        description: "Phone number is required", 
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    const success = await login({
      email: type === 'email' ? loginData.email : undefined,
      phone: type === 'phone' ? loginData.phone : undefined,
      password: loginData.password,
      name: loginData.name || "User"
    });

    if (success) {
      toast({
        title: "Success",
        description: "Logged in successfully"
      });
    } else {
      toast({
        title: "Error",
        description: "Invalid credentials",
        variant: "destructive"
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-medical-light to-secondary p-4">
      {/* Language Selector */}
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
      
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-4">
            <Stethoscope className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-primary">SwasthLink</CardTitle>
          <CardDescription>
            {t('loginSignup')} - Access your medical dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {t('email')}
              </TabsTrigger>
              <TabsTrigger value="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {t('phone')}
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="email" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="name">{t('name')}</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={loginData.name}
                  onChange={(e) => setLoginData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t('email')}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t('password')}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <Button 
                onClick={() => handleLogin('email')} 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : t('login')}
              </Button>
            </TabsContent>
            
            <TabsContent value="phone" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="name-phone">{t('name')}</Label>
                <Input
                  id="name-phone"
                  type="text"
                  placeholder="Enter your full name"
                  value={loginData.name}
                  onChange={(e) => setLoginData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t('phone')}</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={loginData.phone}
                  onChange={(e) => setLoginData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-phone">{t('password')}</Label>
                <Input
                  id="password-phone"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <Button 
                onClick={() => handleLogin('phone')} 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : t('login')}
              </Button>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Demo credentials: any email/phone with password 123456</p>
            <div className="mt-3 pt-3 border-t">
              <p>
                Don't have an account?{" "}
                <button 
                  onClick={() => window.location.href = '/patient/signup'}
                  className="text-primary hover:underline font-medium"
                >
                  Create an account
                </button>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}