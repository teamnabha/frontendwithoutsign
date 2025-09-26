import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Stethoscope, 
  TrendingUp,
  BarChart3
} from 'lucide-react';

// Mock data for village consultations
const mockVillageData = [
  {
    village: 'Rajapuram',
    district: 'Gorakhpur',
    totalConsultations: 156,
    thisMonth: 23,
    doctors: ['Dr. Sharma', 'Dr. Gupta'],
    commonDiseases: ['Fever', 'Headache', 'Stomach Pain'],
    trend: '+15%'
  },
  {
    village: 'Srikakulam',
    district: 'Visakhapatnam',
    totalConsultations: 142,
    thisMonth: 31,
    doctors: ['Dr. Reddy', 'Dr. Rao'],
    commonDiseases: ['Fever', 'Cough', 'Stomach Pain'],
    trend: '+22%'
  },
  {
    village: 'Narsinghpur',
    district: 'Amritsar',
    totalConsultations: 189,
    thisMonth: 28,
    doctors: ['Dr. Patel', 'Dr. Singh'],
    commonDiseases: ['Fever', 'Cold', 'Headache'],
    trend: '+8%'
  },
  {
    village: 'Bhimavaram',
    district: 'West Godavari',
    totalConsultations: 203,
    thisMonth: 35,
    doctors: ['Dr. Kumar', 'Dr. Nair'],
    commonDiseases: ['Fever', 'Cough', 'Headache'],
    trend: '+18%'
  }
];

const Consultations = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const handleSearch = (query: string, filters: any) => {
    console.log('Search consultations:', query, filters);
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">{t('consultationByVillages')}</h1>
                <p className="text-muted-foreground mt-2">
                  Monitor and analyze consultation patterns across different villages
                </p>
              </div>

              {/* Summary Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Villages</CardTitle>
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockVillageData.length}</div>
                    <p className="text-xs text-muted-foreground">Active villages</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Consultations</CardTitle>
                    <Stethoscope className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockVillageData.reduce((sum, village) => sum + village.totalConsultations, 0)}
                    </div>
                    <p className="text-xs text-muted-foreground">All time</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">This Month</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockVillageData.reduce((sum, village) => sum + village.thisMonth, 0)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      Average growth: +16%
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Village Data Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockVillageData.map((village, index) => (
                  <Card key={index} className="shadow-card">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-xl">{village.village}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <MapPin className="h-3 w-3" />
                            {village.district} District
                          </CardDescription>
                        </div>
                        <Badge className="bg-success text-success-foreground">
                          {village.trend}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-accent/50 rounded-lg">
                          <div className="text-2xl font-bold text-primary">
                            {village.totalConsultations}
                          </div>
                          <div className="text-sm text-muted-foreground">Total</div>
                        </div>
                        <div className="text-center p-3 bg-accent/50 rounded-lg">
                          <div className="text-2xl font-bold text-success">
                            {village.thisMonth}
                          </div>
                          <div className="text-sm text-muted-foreground">This Month</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Available Doctors
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {village.doctors.map((doctor, i) => (
                            <Badge key={i} variant="outline">
                              {doctor}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <BarChart3 className="h-4 w-4" />
                          Common Conditions
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {village.commonDiseases.map((disease, i) => (
                            <Badge key={i} className="bg-muted text-muted-foreground">
                              {disease}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Consultations;