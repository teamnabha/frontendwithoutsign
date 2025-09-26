import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileText, TrendingUp, Users, Calendar } from 'lucide-react';

const reportData = [
  { month: 'Jan', consultations: 245, prescriptions: 189 },
  { month: 'Feb', consultations: 289, prescriptions: 234 },
  { month: 'Mar', consultations: 312, prescriptions: 267 },
  { month: 'Apr', consultations: 298, prescriptions: 245 },
  { month: 'May', consultations: 334, prescriptions: 289 },
  { month: 'Jun', consultations: 356, prescriptions: 312 }
];

interface ViewReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ViewReportsModal: React.FC<ViewReportsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t('viewReports')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Monthly Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">2,234</div>
                <p className="text-sm text-muted-foreground">{t('totalConsultations')}</p>
                <Badge className="mt-2 bg-success/20 text-success">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15% {t('fromLastMonth')}
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">567</div>
                <p className="text-sm text-muted-foreground">New Consultations</p>
                <Badge className="mt-2 bg-warning/20 text-warning">
                  +8% from last week
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Active Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">12</div>
                <p className="text-sm text-muted-foreground">Health Programs</p>
                <Badge className="mt-2 bg-primary/20 text-primary">
                  Running
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Consultation Trends</CardTitle>
              <CardDescription>Consultations and prescriptions over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="consultations" fill="#3b82f6" name="Consultations" />
                    <Bar dataKey="prescriptions" fill="#10b981" name="Prescriptions" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Health Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { title: 'Monthly Health Summary - June 2024', status: 'completed', date: '2024-06-30' },
                  { title: 'Disease Outbreak Analysis', status: 'pending', date: '2024-06-28' },
                  { title: 'Medicine Distribution Report', status: 'completed', date: '2024-06-25' },
                  { title: 'Village Health Assessment', status: 'in-progress', date: '2024-06-23' }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{report.title}</div>
                      <div className="text-sm text-muted-foreground">{report.date}</div>
                    </div>
                    <Badge variant={report.status === 'completed' ? 'default' : report.status === 'pending' ? 'destructive' : 'secondary'}>
                      {report.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};