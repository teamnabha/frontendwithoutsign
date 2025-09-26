import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { Stethoscope, Plus, Edit, MapPin, Phone, Mail } from 'lucide-react';

const mockDoctors = [
  {
    id: 1,
    name: 'Dr. Rajesh Sharma',
    specialization: 'General Medicine',
    village: 'Rajapuram',
    phone: '+91 98765 43210',
    email: 'dr.sharma@health.gov.in',
    status: 'active',
    patients: 156
  },
  {
    id: 2,
    name: 'Dr. Priya Patel',
    specialization: 'Pediatrics',
    village: 'Srikakulam',
    phone: '+91 98765 43211',
    email: 'dr.patel@health.gov.in',
    status: 'active',
    patients: 142
  },
  {
    id: 3,
    name: 'Dr. Amit Kumar',
    specialization: 'Gynecology',
    village: 'Narsinghpur',
    phone: '+91 98765 43212',
    email: 'dr.kumar@health.gov.in',
    status: 'on-leave',
    patients: 89
  },
  {
    id: 4,
    name: 'Dr. Sunita Singh',
    specialization: 'Dermatology',
    village: 'Bhimavaram',
    phone: '+91 98765 43213',
    email: 'dr.singh@health.gov.in',
    status: 'active',
    patients: 203
  }
];

interface ManageDoctorsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ManageDoctorsModal: React.FC<ManageDoctorsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = mockDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'on-leave': return 'bg-warning text-warning-foreground';
      case 'inactive': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5" />
            {t('manageDoctors')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Search and Add */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Search doctors by name, village, or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button className="bg-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add New Doctor
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{mockDoctors.length}</div>
                <p className="text-sm text-muted-foreground">Total Doctors</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-success">{mockDoctors.filter(d => d.status === 'active').length}</div>
                <p className="text-sm text-muted-foreground">Active Doctors</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-warning">{mockDoctors.filter(d => d.status === 'on-leave').length}</div>
                <p className="text-sm text-muted-foreground">On Leave</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{mockDoctors.reduce((sum, d) => sum + d.patients, 0)}</div>
                <p className="text-sm text-muted-foreground">Total Patients</p>
              </CardContent>
            </Card>
          </div>

          {/* Doctors List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="shadow-card">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{doctor.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                    </div>
                    <Badge className={getStatusColor(doctor.status)}>
                      {doctor.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{doctor.village}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{doctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{doctor.email}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium">{doctor.patients} Patients</span>
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};