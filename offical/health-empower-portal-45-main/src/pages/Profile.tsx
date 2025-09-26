import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { UserCircle, Edit, Save, X } from 'lucide-react';

interface UserData {
  id: string;
  fullName: string;
  email: string;
  designation: string;
}

const Profile = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [editData, setEditData] = useState<UserData>({
    id: '',
    fullName: '',
    email: '',
    designation: ''
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserData(user);
      setEditData(user);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleSave = () => {
    localStorage.setItem('currentUser', JSON.stringify(editData));
    setUserData(editData);
    setIsEditing(false);
    toast({
      title: "Success",
      description: "Profile updated successfully"
    });
  };

  const handleCancel = () => {
    if (userData) {
      setEditData(userData);
    }
    setIsEditing(false);
  };

  const handleChange = (field: keyof UserData, value: string) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">
            <div className="max-w-2xl mx-auto space-y-6">
              <div>
                <h1 className="text-3xl font-bold">My Account</h1>
                <p className="text-muted-foreground mt-2">
                  Manage your profile information and account settings
                </p>
              </div>

              <Card className="shadow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <UserCircle className="h-8 w-8 text-primary" />
                      <div>
                        <CardTitle>Profile Information</CardTitle>
                        <CardDescription>Your account details and preferences</CardDescription>
                      </div>
                    </div>
                    {!isEditing ? (
                      <Button variant="outline" onClick={() => setIsEditing(true)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button size="sm" onClick={handleSave}>
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancel}>
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      {isEditing ? (
                        <Input
                          id="fullName"
                          value={editData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="p-3 bg-muted rounded-md">{userData.fullName}</div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={editData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="Enter your email"
                        />
                      ) : (
                        <div className="p-3 bg-muted rounded-md">{userData.email}</div>
                      )}
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="designation">Designation</Label>
                      {isEditing ? (
                        <Select 
                          value={editData.designation} 
                          onValueChange={(value) => handleChange('designation', value)}
                        >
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
                      ) : (
                        <div className="p-3 bg-muted rounded-md capitalize">
                          {userData.designation.replace('-', ' ')}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <div className="text-sm text-muted-foreground">
                      <p><strong>Account ID:</strong> {userData.id}</p>
                      <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Profile;