import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { ViewReportsModal } from '@/components/modals/ViewReportsModal';
import { ManageDoctorsModal } from '@/components/modals/ManageDoctorsModal';
import { StockManagementModal } from '@/components/modals/StockManagementModal';
import { EmergencyAlertsModal } from '@/components/modals/EmergencyAlertsModal';
import {
  Users,
  Activity,
  Package,
  AlertTriangle,
  TrendingUp,
  Calendar,
  MapPin,
  Stethoscope,
  Pill
} from 'lucide-react';

// Mock data
const mockData = {
  stats: {
    totalConsultations: 1247,
    activeVillages: 45,
    medicineStock: 78,
    criticalAlerts: 12
  },
  villageConsultations: [
    {
      village: 'Rajapuram',
      completed: 156,
      pending: 23,
      total: 179
    },
    {
      village: 'Srikakulam',
      completed: 142,
      pending: 31,
      total: 173
    },
    {
      village: 'Narsinghpur',
      completed: 189,
      pending: 28,
      total: 217
    },
    {
      village: 'Bhimavaram',
      completed: 203,
      pending: 35,
      total: 238
    }
  ],
  medicineAlerts: [
    { medicine: 'Paracetamol', stock: 45, threshold: 100, status: 'low' },
    { medicine: 'Amoxicillin', stock: 12, threshold: 50, status: 'critical' },
    { medicine: 'ORS Packets', stock: 89, threshold: 80, status: 'normal' }
  ]
};

export const DashboardOverview = () => {
  const { t } = useLanguage();
  const [viewReportsOpen, setViewReportsOpen] = React.useState(false);
  const [manageDoctorsOpen, setManageDoctorsOpen] = React.useState(false);
  const [stockManagementOpen, setStockManagementOpen] = React.useState(false);
  const [emergencyAlertsOpen, setEmergencyAlertsOpen] = React.useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'low': return 'bg-warning text-warning-foreground';
      case 'normal': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  // Prepare data for pie chart
  const totalCompleted = mockData.villageConsultations.reduce((sum, village) => sum + village.completed, 0);
  const totalPending = mockData.villageConsultations.reduce((sum, village) => sum + village.pending, 0);
  
  const pieData = [
    { name: 'Completed', value: totalCompleted, fill: '#10b981' },
    { name: 'Pending', value: totalPending, fill: '#f59e0b' }
  ];

  const COLORS = ['#10b981', '#f59e0b'];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalConsultations')}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.totalConsultations.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +12% {t('fromLastMonth')}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('activeVillages')}</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.activeVillages}</div>
            <p className="text-xs text-muted-foreground">
              {t('acrossDistricts')}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('medicineStock')}</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.medicineStock}%</div>
            <Progress value={mockData.stats.medicineStock} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('criticalAlerts')}</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{mockData.stats.criticalAlerts}</div>
            <p className="text-xs text-muted-foreground">
              {t('requireAttention')}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Village Consultations */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {t('consultationByVillages')}
            </CardTitle>
            <CardDescription>{t('consultationDescription')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Village Details */}
              <div className="space-y-3">
                {mockData.villageConsultations.map((village, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="font-medium text-sm mb-2">{t(village.village.toLowerCase())}</div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-bold text-success">{village.completed}</div>
                        <div className="text-muted-foreground">{t('completed')}</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-warning">{village.pending}</div>
                        <div className="text-muted-foreground">{t('pending')}</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-primary">{village.total}</div>
                        <div className="text-muted-foreground">{t('total')}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medicine Stock Alerts */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5" />
              {t('medicineStockAlerts')}
            </CardTitle>
            <CardDescription>{t('currentStockLevels')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockData.medicineAlerts.map((alert, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{t(alert.medicine.toLowerCase().replace(/\s+/g, ''))}</div>
                    <div className="text-sm text-muted-foreground">
                      {t('current')}: {alert.stock} | {t('threshold')}: {alert.threshold}
                    </div>
                    <Progress 
                      value={(alert.stock / alert.threshold) * 100} 
                      className="mt-2 h-2"
                    />
                  </div>
                  <Badge className={getStatusColor(alert.status)}>
                    {t(alert.status)}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>{t('quickActions')}</CardTitle>
          <CardDescription>{t('frequentlyUsed')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => setViewReportsOpen(true)}
              className="p-4 border rounded-lg hover:bg-accent transition-colors text-center"
            >
              <Activity className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-sm font-medium">{t('viewReports')}</div>
            </button>
            <button 
              onClick={() => setManageDoctorsOpen(true)}
              className="p-4 border rounded-lg hover:bg-accent transition-colors text-center"
            >
              <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-sm font-medium">{t('manageDoctors')}</div>
            </button>
            <button 
              onClick={() => setStockManagementOpen(true)}
              className="p-4 border rounded-lg hover:bg-accent transition-colors text-center"
            >
              <Package className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-sm font-medium">{t('stockManagement')}</div>
            </button>
            <button 
              onClick={() => setEmergencyAlertsOpen(true)}
              className="p-4 border rounded-lg hover:bg-accent transition-colors text-center"
            >
              <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-destructive" />
              <div className="text-sm font-medium">{t('emergencyAlerts')}</div>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <ViewReportsModal isOpen={viewReportsOpen} onClose={() => setViewReportsOpen(false)} />
      <ManageDoctorsModal isOpen={manageDoctorsOpen} onClose={() => setManageDoctorsOpen(false)} />
      <StockManagementModal isOpen={stockManagementOpen} onClose={() => setStockManagementOpen(false)} />
      <EmergencyAlertsModal isOpen={emergencyAlertsOpen} onClose={() => setEmergencyAlertsOpen(false)} />
    </div>
  );
};