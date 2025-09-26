import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  Search, 
  Filter,
  Phone,
  Mail,
  Calendar,
  MapPin,
  UserPlus
} from "lucide-react";

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const patients = [
    {
      id: 1,
      name: "Jane Smith",
      age: 45,
      phone: "+1 (555) 123-4567",
      email: "jane.smith@email.com",
      address: "123 Main St, New York, NY",
      condition: "Hypertension",
      lastVisit: "2024-01-15",
      nextAppointment: "2024-02-15",
      status: "active",
      initials: "JS",
      bgColor: "bg-primary"
    },
    {
      id: 2,
      name: "Michael Davis",
      age: 62,
      phone: "+1 (555) 234-5678",
      email: "michael.davis@email.com",
      address: "456 Oak Ave, Brooklyn, NY",
      condition: "Diabetes Type 2",
      lastVisit: "2024-01-20",
      nextAppointment: "2024-02-20",
      status: "active",
      initials: "MD",
      bgColor: "bg-medical-info"
    },
    {
      id: 3,
      name: "Sarah Wilson",
      age: 38,
      phone: "+1 (555) 345-6789",
      email: "sarah.wilson@email.com",
      address: "789 Pine St, Queens, NY",
      condition: "Regular Checkup",
      lastVisit: "2024-01-18",
      nextAppointment: "2024-03-18",
      status: "active",
      initials: "SW",
      bgColor: "bg-medical-success"
    },
    {
      id: 4,
      name: "Robert Johnson",
      age: 55,
      phone: "+1 (555) 456-7890",
      email: "robert.johnson@email.com",
      address: "321 Elm St, Manhattan, NY",
      condition: "High Cholesterol",
      lastVisit: "2024-01-10",
      nextAppointment: "2024-02-10",
      status: "active",
      initials: "RJ",
      bgColor: "bg-medical-warning"
    },
    {
      id: 5,
      name: "Emily Brown",
      age: 29,
      phone: "+1 (555) 567-8901",
      email: "emily.brown@email.com",
      address: "654 Cedar Rd, Bronx, NY",
      condition: "Allergies",
      lastVisit: "2024-01-22",
      nextAppointment: "2024-04-22",
      status: "active",
      initials: "EB",
      bgColor: "bg-destructive"
    },
    {
      id: 6,
      name: "David Martinez",
      age: 71,
      phone: "+1 (555) 678-9012",
      email: "david.martinez@email.com",
      address: "987 Birch Ln, Staten Island, NY",
      condition: "Arthritis",
      lastVisit: "2024-01-05",
      nextAppointment: "2024-02-05",
      status: "inactive",
      initials: "DM",
      bgColor: "bg-muted"
    }
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.phone.includes(searchTerm);
    const matchesFilter = filterStatus === "all" || patient.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="secondary" className="bg-medical-success/10 text-medical-success">Active</Badge>;
      case "inactive":
        return <Badge variant="secondary" className="bg-muted text-muted-foreground">Inactive</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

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
                <Users className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Patients</span>
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90">
              <UserPlus className="w-4 h-4 mr-2" />
              Add New Patient
            </Button>
          </header>

          {/* Main Content */}
          <div className="flex-1 p-6 space-y-6">
            {/* Filters */}
            <Card className="bg-card border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search patients by name, condition, or phone..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full md:w-48">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Patients</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Patients List */}
            <div className="grid gap-4">
              {filteredPatients.map((patient) => (
                <Card key={patient.id} className="bg-card border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <Avatar className={`w-12 h-12 ${patient.bgColor} text-white`}>
                        <AvatarFallback className={`${patient.bgColor} text-white`}>
                          {patient.initials}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{patient.name}</h3>
                          <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                          <div className="mt-2">
                            {getStatusBadge(patient.status)}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{patient.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{patient.email}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground text-xs">{patient.address}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {patient.condition}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <div className="text-muted-foreground">
                              <p className="text-xs">Last: {patient.lastVisit}</p>
                              <p className="text-xs">Next: {patient.nextAppointment}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          Schedule
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPatients.length === 0 && (
              <Card className="bg-card border-0 shadow-sm">
                <CardContent className="p-12 text-center">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No patients found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria or add a new patient.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Patients;