import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Calendar, User, Pill, Send, Plus, Edit2 } from "lucide-react";

const Prescriptions = () => {
  const navigate = useNavigate();
  const [isEditingHospital, setIsEditingHospital] = useState(false);
  const [hospitalName, setHospitalName] = useState("City General Hospital");
  
  const handleBack = () => {
    navigate("/dashboard");
  };

  const handleSendPrescription = () => {
    // Handle sending prescription logic here
    console.log("Prescription sent!");
  };

  const handleEditHospital = () => {
    setIsEditingHospital(true);
  };

  const handleSaveHospital = () => {
    setIsEditingHospital(false);
  };

  return (
    <div className="min-h-screen bg-medical-bg">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Pill className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">Prescriptions</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Home
            </Button>
            <Button variant="outline" size="sm">
              Print
            </Button>
            <Button onClick={handleSendPrescription} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Send className="w-4 h-4 mr-2" />
              Send Prescription
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Hospital Header */}
        <Card className="bg-card border-0 shadow-sm mb-6">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {isEditingHospital ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    className="text-center text-2xl font-bold max-w-md"
                  />
                  <Button size="sm" onClick={handleSaveHospital}>Save</Button>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-foreground">{hospitalName}</h1>
                  <Button variant="ghost" size="icon" onClick={handleEditHospital}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
            <p className="text-muted-foreground">123 Healthcare Avenue, New York, NY 10001</p>
            <p className="text-muted-foreground">Phone: (555) 123-4567 | Email: info@cityhospital.com</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Doctor Info */}
          <Card className="bg-card border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Dr. John Smith, MD</h3>
                <div className="text-right text-sm text-muted-foreground">
                  <p>Date: 9/25/2025</p>
                  <p>Prescription #: RX-2024-001</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Cardiology Specialist</p>
              <p className="text-sm text-muted-foreground">License: MD123456789</p>
            </CardContent>
          </Card>

          {/* Patient Information */}
          <Card className="bg-card border-0 shadow-sm lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Patient Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <Label htmlFor="patient-name">Patient Name</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jane-smith">Jane Smith</SelectItem>
                      <SelectItem value="john-doe">John Doe</SelectItem>
                      <SelectItem value="sarah-wilson">Sarah Wilson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input placeholder="45" />
                </div>
                
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="address">Patient Address</Label>
                <Input placeholder="123 Main Street, City, State 12345" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prescription Details */}
        <Card className="bg-card border-0 shadow-sm mt-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Pill className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Prescription Details</h3>
            </div>

            <div className="space-y-6">
              {/* Medication 1 */}
              <div>
                <Label className="text-base font-medium">Medication 1</Label>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
                  <div>
                    <Label htmlFor="medicine-name">Medicine Name</Label>
                    <Input placeholder="Lisinopril" />
                  </div>
                  <div>
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input placeholder="10mg" />
                  </div>
                  <div>
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="once-daily">Once daily</SelectItem>
                        <SelectItem value="twice-daily">Twice daily</SelectItem>
                        <SelectItem value="three-times-daily">Three times daily</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input placeholder="30 days" />
                  </div>
                </div>
                
                <div className="mt-3">
                  <Label htmlFor="instructions">Instructions</Label>
                  <Textarea 
                    placeholder="Take with food. Monitor blood pressure regularly."
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Add Another Medication Button */}
              <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Another Medication
              </Button>
            </div>

            {/* Doctor's Notes */}
            <div className="mt-6">
              <Label htmlFor="doctors-notes">Doctor's Notes</Label>
              <Textarea 
                placeholder="Additional instructions, warnings, or notes for the patient..."
                className="mt-2"
              />
            </div>

            {/* Follow-up and Refills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div>
                <Label htmlFor="followup">Follow-up Required</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select follow-up period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-week">1 Week</SelectItem>
                    <SelectItem value="2-weeks">2 Weeks</SelectItem>
                    <SelectItem value="1-month">1 Month</SelectItem>
                    <SelectItem value="3-months">3 Months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="refills">Number of Refills</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select refills" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No refills</SelectItem>
                    <SelectItem value="1">1 refill</SelectItem>
                    <SelectItem value="2">2 refills</SelectItem>
                    <SelectItem value="3">3 refills</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Digital Signature */}
        <Card className="bg-card border-0 shadow-sm mt-6">
          <CardContent className="p-6 text-center">
            <div className="text-foreground font-medium">Dr. John Smith, MD</div>
            <div className="text-sm text-muted-foreground">Digital Signature</div>
            <div className="text-sm text-muted-foreground">Date: 9/25/2025</div>
            <div className="text-xs text-muted-foreground mt-2">
              This prescription is electronically signed and valid under medical regulations.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Prescriptions;