import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Shield, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    emailOrName: '',
    password: '',
    designation: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login - in real app, this would validate against backend
    const userData = {
      id: '1',
      fullName: formData.emailOrName,
      email: formData.emailOrName.includes('@') ? formData.emailOrName : 'user@example.com',
      designation: formData.designation
    };
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    toast({
      title: "Success",
      description: "Logged in successfully!"
    });
    
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
      
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary rounded-full p-3">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">SwasthLink</CardTitle>
          <CardDescription className="text-xl font-semibold">{t('officialPortal')}</CardDescription>
          <CardDescription className="text-lg">
            Access the healthcare management system
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="emailOrName">Name or {t('email')}</Label>
              <Input
                id="emailOrName"
                type="text"
                value={formData.emailOrName}
                onChange={(e) => handleChange('emailOrName', e.target.value)}
                required
                placeholder="Enter your name or email"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="designation">{t('designation')}</Label>
              <Select onValueChange={(value) => handleChange('designation', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your designation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="district-health-officer">District Health Officer</SelectItem>
                  <SelectItem value="medical-officer">Medical Officer</SelectItem>
                  <SelectItem value="health-supervisor">Health Supervisor</SelectItem>
                  <SelectItem value="pharmacist-supervisor">Pharmacist Supervisor</SelectItem>
                  <SelectItem value="data-analyst">Data Analyst</SelectItem>
                  <SelectItem value="admin">Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary-hover">
              <LogIn className="mr-2 h-4 w-4" />
              {t('login')}
            </Button>

            <div className="text-center">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Button variant="link" onClick={() => navigate('/signup')} className="p-0">
                {t('signUp')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;