import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { Package, AlertTriangle, TrendingDown, TrendingUp, Pill, Activity, ArrowLeft } from 'lucide-react';

// Mock medicine stock data
const mockMedicineData = [
  {
    name: 'Paracetamol 500mg',
    currentStock: 2450,
    threshold: 1000,
    maxCapacity: 5000,
    status: 'normal',
    lastUpdated: '2024-01-15',
    supplier: 'MedSupply Co.',
    locations: ['Primary Health Center', 'Village Clinic A', 'Village Clinic B']
  },
  {
    name: 'Amoxicillin 250mg',
    currentStock: 340,
    threshold: 500,
    maxCapacity: 2000,
    status: 'low',
    lastUpdated: '2024-01-14',
    supplier: 'Pharma Dist Ltd.',
    locations: ['Primary Health Center', 'Village Clinic A']
  },
  {
    name: 'ORS Packets',
    currentStock: 150,
    threshold: 300,
    maxCapacity: 1000,
    status: 'critical',
    lastUpdated: '2024-01-15',
    supplier: 'Health Supplies Inc.',
    locations: ['Primary Health Center', 'Village Clinic C']
  },
  {
    name: 'Iron Tablets',
    currentStock: 1800,
    threshold: 800,
    maxCapacity: 2500,
    status: 'normal',
    lastUpdated: '2024-01-15',
    supplier: 'NutriMed Corp.',
    locations: ['Primary Health Center', 'Village Clinic A', 'Village Clinic B', 'Village Clinic C']
  },
  {
    name: 'Antacid Tablets',
    currentStock: 425,
    threshold: 400,
    maxCapacity: 1500,
    status: 'low',
    lastUpdated: '2024-01-13',
    supplier: 'MedSupply Co.',
    locations: ['Village Clinic A', 'Village Clinic B']
  },
  {
    name: 'Cough Syrup',
    currentStock: 89,
    threshold: 150,
    maxCapacity: 500,
    status: 'critical',
    lastUpdated: '2024-01-12',
    supplier: 'Pharma Dist Ltd.',
    locations: ['Primary Health Center']
  }
];

const MedicineStock = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const handleSearch = (query: string, filters: any) => {
    console.log('Search medicine stock:', query, filters);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'normal':
        return { 
          color: 'bg-success text-success-foreground', 
          icon: TrendingUp,
          text: 'Normal'
        };
      case 'low':
        return { 
          color: 'bg-warning text-warning-foreground', 
          icon: TrendingDown,
          text: 'Low Stock'
        };
      case 'critical':
        return { 
          color: 'bg-destructive text-destructive-foreground', 
          icon: AlertTriangle,
          text: 'Critical'
        };
      default:
        return { 
          color: 'bg-muted text-muted-foreground', 
          icon: Activity,
          text: 'Unknown'
        };
    }
  };

  const getStockPercentage = (current: number, max: number) => {
    return (current / max) * 100;
  };

  const criticalCount = mockMedicineData.filter(item => item.status === 'critical').length;
  const lowCount = mockMedicineData.filter(item => item.status === 'low').length;
  const normalCount = mockMedicineData.filter(item => item.status === 'normal').length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">{t('medicineStockLevels')}</h1>
                <p className="text-muted-foreground mt-2">
                  Monitor medicine inventory levels across all health facilities
                </p>
              </div>

              {/* Summary Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Medicines</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockMedicineData.length}</div>
                    <p className="text-xs text-muted-foreground">Different types</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Normal Stock</CardTitle>
                    <TrendingUp className="h-4 w-4 text-success" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-success">{normalCount}</div>
                    <p className="text-xs text-muted-foreground">Adequate levels</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                    <TrendingDown className="h-4 w-4 text-warning" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-warning">{lowCount}</div>
                    <p className="text-xs text-muted-foreground">Need restocking</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Critical</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">{criticalCount}</div>
                    <p className="text-xs text-muted-foreground">Urgent attention</p>
                  </CardContent>
                </Card>
              </div>

              {/* Medicine Stock Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockMedicineData.map((medicine, index) => {
                  const statusInfo = getStatusInfo(medicine.status);
                  const stockPercentage = getStockPercentage(medicine.currentStock, medicine.maxCapacity);
                  const StatusIcon = statusInfo.icon;
                  
                  return (
                    <Card key={index} className="shadow-card">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Pill className="h-5 w-5" />
                              {medicine.name}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              Supplier: {medicine.supplier}
                            </CardDescription>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Stock Level
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Current Stock</span>
                            <span className="font-medium">
                              {medicine.currentStock.toLocaleString()} / {medicine.maxCapacity.toLocaleString()}
                            </span>
                          </div>
                          <Progress value={stockPercentage} className="h-3" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Threshold: {medicine.threshold.toLocaleString()}</span>
                            <span>{stockPercentage.toFixed(1)}% of capacity</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2 text-sm">Available at:</h4>
                          <div className="flex flex-wrap gap-1">
                            {medicine.locations.map((location, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {location}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Last updated: {medicine.lastUpdated}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default MedicineStock;