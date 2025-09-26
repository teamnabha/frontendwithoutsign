import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Save,
  Edit2,
  Stethoscope
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  
  const [profile, setProfile] = useState({
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@medicare.com",
    phone: "+1 (555) 987-6543",
    specialty: "Cardiology",
    license: "MD123456789",
    address: "123 Medical Center Dr, New York, NY 10001",
    experience: "15 years",
    bio: "Experienced cardiologist specializing in preventive cardiology and heart disease management. Committed to providing comprehensive cardiac care with a focus on patient education and lifestyle modification."
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile(profile);
  };

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfile(profile);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const doctorInitials = profile.name.split(' ').map(name => name[0]).join('');

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-medical-bg">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Profile</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {isEditing ? (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              ) : (
                <Button onClick={handleEdit}>
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 p-6 space-y-6">
            {/* Profile Header */}
            <Card className="bg-card border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-24 h-24 bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                      {doctorInitials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        <Stethoscope className="w-3 h-3 mr-1" />
                        {profile.specialty}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-1">Medical License: {profile.license}</p>
                    <p className="text-muted-foreground">{profile.experience} of experience</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <Card className="bg-card border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={editedProfile.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    ) : (
                      <p className="text-foreground mt-1">{profile.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={editedProfile.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-1">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{profile.email}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={editedProfile.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-1">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{profile.phone}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    {isEditing ? (
                      <Input
                        id="address"
                        value={editedProfile.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{profile.address}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Professional Information */}
              <Card className="bg-card border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-primary" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="specialty">Specialty</Label>
                    {isEditing ? (
                      <Input
                        id="specialty"
                        value={editedProfile.specialty}
                        onChange={(e) => handleInputChange('specialty', e.target.value)}
                      />
                    ) : (
                      <p className="text-foreground mt-1">{profile.specialty}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="license">Medical License</Label>
                    {isEditing ? (
                      <Input
                        id="license"
                        value={editedProfile.license}
                        onChange={(e) => handleInputChange('license', e.target.value)}
                      />
                    ) : (
                      <p className="text-foreground mt-1">{profile.license}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    {isEditing ? (
                      <Input
                        id="experience"
                        value={editedProfile.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <p className="text-foreground">{profile.experience}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="bio">Professional Bio</Label>
                    {isEditing ? (
                      <Textarea
                        id="bio"
                        value={editedProfile.bio}
                        onChange={(e) => handleInputChange('bio', e.target.value)}
                        rows={4}
                      />
                    ) : (
                      <p className="text-foreground mt-1 text-sm leading-relaxed">{profile.bio}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Profile;