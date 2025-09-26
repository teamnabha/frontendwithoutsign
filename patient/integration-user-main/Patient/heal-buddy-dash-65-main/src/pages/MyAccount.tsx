import { User, Phone, Mail, MapPin, Calendar, UserCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

export default function MyAccount() {
  const { t } = useLanguage();
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingContact, setIsEditingContact] = useState(false);
  
  // Mock user data
  const [userData, setUserData] = useState({
    name: "Dr. Sarah Johnson",
    age: 34,
    gender: "Female",
    phone: "+91 98765 43210",
    email: "sarah.johnson@email.com",
    location: "Mumbai, Maharashtra",
    memberSince: "January 2023",
    bloodGroup: "B+",
    emergencyContact: "+91 98765 43211"
  });

  const handleSavePersonal = () => {
    setIsEditingPersonal(false);
    toast({
      title: t('success'),
      description: t('personalInfoUpdated')
    });
  };

  const handleSaveContact = () => {
    setIsEditingContact(false);
    toast({
      title: t('success'),
      description: t('contactInfoUpdated')
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('myAccount')}</h2>
        <p className="text-primary-foreground/80">
          {t('managePersonalInfo')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              {t('personalInformation')}
            </CardTitle>
            <CardDescription>
              {t('basicPersonalDetails')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isEditingPersonal ? (
              <>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <span className="text-sm font-medium text-muted-foreground">{t('fullName')}</span>
                    <span className="text-sm font-semibold">{userData.name}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <span className="text-sm font-medium text-muted-foreground">{t('age')}</span>
                    <span className="text-sm font-semibold">{userData.age} {t('years')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <span className="text-sm font-medium text-muted-foreground">{t('gender')}</span>
                    <span className="text-sm font-semibold">{userData.gender}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <span className="text-sm font-medium text-muted-foreground">{t('bloodGroup')}</span>
                    <span className="text-sm font-semibold text-red-600">{userData.bloodGroup}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full mt-4" 
                  variant="outline"
                  onClick={() => setIsEditingPersonal(true)}
                >
                  {t('editPersonalInfo')}
                </Button>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t('name')}</Label>
                    <Input
                      id="name"
                      value={userData.name}
                      onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="age">{t('age')}</Label>
                    <Input
                      id="age"
                      type="number"
                      value={userData.age}
                      onChange={(e) => setUserData(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="gender">{t('gender')}</Label>
                    <Input
                      id="gender"
                      value={userData.gender}
                      onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="bloodGroup">{t('bloodGroup')}</Label>
                    <Input
                      id="bloodGroup"
                      value={userData.bloodGroup}
                      onChange={(e) => setUserData(prev => ({ ...prev, bloodGroup: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button 
                    className="flex-1" 
                    onClick={handleSavePersonal}
                  >
                    {t('saveChanges')}
                  </Button>
                  <Button 
                    className="flex-1" 
                    variant="outline"
                    onClick={() => setIsEditingPersonal(false)}
                  >
                    {t('cancel')}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              {t('contactInformation')}
            </CardTitle>
            <CardDescription>
              {t('howToReach')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isEditingContact ? (
              <>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">{t('phoneNumber')}</p>
                      <p className="text-sm font-semibold">{userData.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">{t('emailAddress')}</p>
                      <p className="text-sm font-semibold">{userData.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">{t('location')}</p>
                      <p className="text-sm font-semibold">{userData.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">{t('emergencyContact')}</p>
                      <p className="text-sm font-semibold">{userData.emergencyContact}</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full mt-4" 
                  variant="outline"
                  onClick={() => setIsEditingContact(true)}
                >
                  {t('updateContactInfo')}
                </Button>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone">{t('phoneNumber')}</Label>
                    <Input
                      id="phone"
                      value={userData.phone}
                      onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">{t('emailAddress')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userData.email}
                      onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="location">{t('location')}</Label>
                    <Input
                      id="location"
                      value={userData.location}
                      onChange={(e) => setUserData(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="emergencyContact">{t('emergencyContact')}</Label>
                    <Input
                      id="emergencyContact"
                      value={userData.emergencyContact}
                      onChange={(e) => setUserData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button 
                    className="flex-1" 
                    onClick={handleSaveContact}
                  >
                    {t('saveChanges')}
                  </Button>
                  <Button 
                    className="flex-1" 
                    variant="outline"
                    onClick={() => setIsEditingContact(false)}
                  >
                    {t('cancel')}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}