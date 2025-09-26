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
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle,
  BarChart3,
  Calendar,
  Users,
  Target
} from 'lucide-react';

// Mock disease and symptom trend data
const mockTrendData = {
  seasonalDiseases: [
    {
      disease: 'Fever',
      currentMonth: 245,
      lastMonth: 198,
      trend: 'up',
      percentage: 23.7,
      severity: 'moderate',
      affectedVillages: 12
    },
    {
      disease: 'Cough',
      currentMonth: 189,
      lastMonth: 234,
      trend: 'down',
      percentage: -19.2,
      severity: 'low',
      affectedVillages: 8
    },
    {
      disease: 'Diarrhea',
      currentMonth: 89,
      lastMonth: 67,
      trend: 'up',
      percentage: 32.8,
      severity: 'high',
      affectedVillages: 15
    },
    {
      disease: 'Headache',
      currentMonth: 156,
      lastMonth: 142,
      trend: 'up',
      percentage: 9.9,
      severity: 'low',
      affectedVillages: 6
    },
    {
      disease: 'Stomach Pain',
      currentMonth: 123,
      lastMonth: 145,
      trend: 'down',
      percentage: -15.2,
      severity: 'moderate',
      affectedVillages: 9
    },
    {
      disease: 'Skin Rash',
      currentMonth: 76,
      lastMonth: 45,
      trend: 'up',
      percentage: 68.9,
      severity: 'high',
      affectedVillages: 11
    }
  ],
  emergingConcerns: [
    {
      symptom: 'Respiratory Issues',
      cases: 67,
      regions: ['North District', 'Central District'],
      urgency: 'high',
      firstReported: '2024-01-10'
    },
    {
      symptom: 'Joint Pain in Elderly',
      cases: 43,
      regions: ['South District'],
      urgency: 'moderate',
      firstReported: '2024-01-08'
    },
    {
      symptom: 'Eye Irritation',
      cases: 29,
      regions: ['East District', 'West District'],
      urgency: 'low',
      firstReported: '2024-01-12'
    }
  ]
};

const Trends = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const handleSearch = (query: string, filters: any) => {
    console.log('Search trends:', query, filters);
  };

  // Prepare data for pie chart
  const pieChartData = mockTrendData.seasonalDiseases.map(disease => ({
    name: disease.disease,
    value: disease.currentMonth,
    fill: disease.severity === 'high' ? '#ef4444' : disease.severity === 'moderate' ? '#f59e0b' : '#10b981'
  }));

  const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

  // Prepare trend comparison data
  const trendComparisonData = mockTrendData.seasonalDiseases.map(disease => ({
    name: disease.disease,
    current: disease.currentMonth,
    previous: disease.lastMonth
  }));

  const getTrendInfo = (trend: string, percentage: number) => {
    if (trend === 'up') {
      return {
        icon: TrendingUp,
        color: percentage > 30 ? 'text-destructive' : percentage > 15 ? 'text-warning' : 'text-success',
        bgColor: percentage > 30 ? 'bg-destructive/10' : percentage > 15 ? 'bg-warning/10' : 'bg-success/10'
      };
    } else {
      return {
        icon: TrendingDown,
        color: 'text-success',
        bgColor: 'bg-success/10'
      };
    }
  };

  const getSeverityInfo = (severity: string) => {
    switch (severity) {
      case 'high':
        return { color: 'bg-destructive text-destructive-foreground', text: 'High Risk' };
      case 'moderate':
        return { color: 'bg-warning text-warning-foreground', text: 'Moderate' };
      case 'low':
        return { color: 'bg-success text-success-foreground', text: 'Low Risk' };
      default:
        return { color: 'bg-muted text-muted-foreground', text: 'Unknown' };
    }
  };

  const getUrgencyInfo = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return { color: 'bg-destructive text-destructive-foreground', text: 'High Priority' };
      case 'moderate':
        return { color: 'bg-warning text-warning-foreground', text: 'Moderate' };
      case 'low':
        return { color: 'bg-success text-success-foreground', text: 'Low Priority' };
      default:
        return { color: 'bg-muted text-muted-foreground', text: 'Unknown' };
    }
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
                <h1 className="text-3xl font-bold">{t('diseaseSymptomTrends')}</h1>
                <p className="text-muted-foreground mt-2">
                  Monitor disease patterns and emerging health concerns across regions
                </p>
              </div>

              {/* Summary Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tracked Diseases</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockTrendData.seasonalDiseases.length}</div>
                    <p className="text-xs text-muted-foreground">Current monitoring</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Rising Trends</CardTitle>
                    <TrendingUp className="h-4 w-4 text-destructive" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">
                      {mockTrendData.seasonalDiseases.filter(d => d.trend === 'up').length}
                    </div>
                    <p className="text-xs text-muted-foreground">Need attention</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Emerging Concerns</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-warning" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-warning">
                      {mockTrendData.emergingConcerns.length}
                    </div>
                    <p className="text-xs text-muted-foreground">Under investigation</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockTrendData.seasonalDiseases.reduce((sum, disease) => sum + disease.currentMonth, 0)}
                    </div>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>
              </div>

              {/* Disease Trends with Charts */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Disease Distribution Pie Chart */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Disease Distribution
                    </CardTitle>
                    <CardDescription>
                      Current month disease cases distribution
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Trend Comparison Bar Chart */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Trend Comparison
                    </CardTitle>
                    <CardDescription>
                      Current vs Previous month comparison
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={trendComparisonData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="current" fill="#10b981" name="Current Month" />
                          <Bar dataKey="previous" fill="#6b7280" name="Previous Month" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Disease List */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Detailed Disease Trends
                  </CardTitle>
                  <CardDescription>
                    Month-over-month comparison of common diseases and symptoms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTrendData.seasonalDiseases.map((disease, index) => {
                      const trendInfo = getTrendInfo(disease.trend, Math.abs(disease.percentage));
                      const severityInfo = getSeverityInfo(disease.severity);
                      const TrendIcon = trendInfo.icon;
                      
                      return (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium text-lg mb-1">{disease.disease}</div>
                            <div className="text-sm text-muted-foreground mb-2">
                              Affected villages: {disease.affectedVillages}
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-sm">
                                Current: <span className="font-medium">{disease.currentMonth}</span>
                              </div>
                              <div className="text-sm">
                                Previous: <span className="font-medium">{disease.lastMonth}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${trendInfo.bgColor}`}>
                              <TrendIcon className={`h-4 w-4 ${trendInfo.color}`} />
                              <span className={`text-sm font-medium ${trendInfo.color}`}>
                                {Math.abs(disease.percentage).toFixed(1)}%
                              </span>
                            </div>
                            <Badge className={severityInfo.color}>
                              {severityInfo.text}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Emerging Concerns */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Emerging Health Concerns
                  </CardTitle>
                  <CardDescription>
                    New symptoms and patterns requiring investigation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {mockTrendData.emergingConcerns.map((concern, index) => {
                      const urgencyInfo = getUrgencyInfo(concern.urgency);
                      
                      return (
                        <Card key={index} className="border-2">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg">{concern.symptom}</CardTitle>
                              <Badge className={urgencyInfo.color}>
                                {urgencyInfo.text}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="text-center p-3 bg-accent/50 rounded-lg">
                              <div className="text-2xl font-bold text-primary">{concern.cases}</div>
                              <div className="text-sm text-muted-foreground">Total Cases</div>
                            </div>
                            
                            <div>
                              <div className="text-sm font-medium mb-1">Affected Regions:</div>
                              <div className="flex flex-wrap gap-1">
                                {concern.regions.map((region, i) => (
                                  <Badge key={i} variant="outline" className="text-xs">
                                    {region}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              First reported: {concern.firstReported}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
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

export default Trends;