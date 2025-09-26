import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { AlertTriangle, Plus, Send, Clock, CheckCircle, XCircle } from 'lucide-react';

const mockAlerts = [
  {
    id: 1,
    title: 'Dengue Outbreak Alert',
    message: 'Increased dengue cases reported in Rajapuram village. Immediate preventive measures required.',
    priority: 'high',
    village: 'Rajapuram',
    timestamp: '2024-06-30 14:30',
    status: 'active',
    recipients: 45
  },
  {
    id: 2,
    title: 'Medicine Stock Critical',
    message: 'Paracetamol stock critically low across 3 health centers. Urgent restocking needed.',
    priority: 'critical',
    village: 'All Villages',
    timestamp: '2024-06-30 09:15',
    status: 'resolved',
    recipients: 78
  },
  {
    id: 3,
    title: 'Water Quality Issue',
    message: 'Water contamination reported in Srikakulam. Boil water advisory issued.',
    priority: 'medium',
    village: 'Srikakulam',
    timestamp: '2024-06-29 16:45',
    status: 'active',
    recipients: 23
  },
  {
    id: 4,
    title: 'Doctor Unavailable',
    message: 'Dr. Kumar is on emergency leave. Alternative arrangements made.',
    priority: 'low',
    village: 'Narsinghpur',
    timestamp: '2024-06-29 11:20',
    status: 'acknowledged',
    recipients: 12
  }
];

interface EmergencyAlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyAlertsModal: React.FC<EmergencyAlertsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    title: '',
    message: '',
    priority: '',
    village: ''
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-blue-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-destructive text-destructive-foreground';
      case 'resolved': return 'bg-success text-success-foreground';
      case 'acknowledged': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <AlertTriangle className="h-4 w-4" />;
      case 'resolved': return <CheckCircle className="h-4 w-4" />;
      case 'acknowledged': return <Clock className="h-4 w-4" />;
      default: return <XCircle className="h-4 w-4" />;
    }
  };

  const handleCreateAlert = () => {
    console.log('Creating alert:', newAlert);
    setShowCreateForm(false);
    setNewAlert({ title: '', message: '', priority: '', village: '' });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            {t('emergencyAlerts')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Create Alert Button */}
          <div className="flex justify-between items-center">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-destructive">{mockAlerts.filter(a => a.status === 'active').length}</div>
                  <p className="text-sm text-muted-foreground">Active Alerts</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-success">{mockAlerts.filter(a => a.status === 'resolved').length}</div>
                  <p className="text-sm text-muted-foreground">Resolved</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-warning">{mockAlerts.filter(a => a.priority === 'critical').length}</div>
                  <p className="text-sm text-muted-foreground">Critical</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-primary">{mockAlerts.reduce((sum, a) => sum + a.recipients, 0)}</div>
                  <p className="text-sm text-muted-foreground">Total Recipients</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Button 
            onClick={() => setShowCreateForm(!showCreateForm)} 
            className="bg-destructive hover:bg-destructive/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Emergency Alert
          </Button>

          {/* Create Alert Form */}
          {showCreateForm && (
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-destructive">Create New Emergency Alert</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Alert title"
                    value={newAlert.title}
                    onChange={(e) => setNewAlert({...newAlert, title: e.target.value})}
                  />
                  <Select onValueChange={(value) => setNewAlert({...newAlert, priority: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Select onValueChange={(value) => setNewAlert({...newAlert, village: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Target Village(s)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Villages</SelectItem>
                    <SelectItem value="rajapuram">Rajapuram</SelectItem>
                    <SelectItem value="srikakulam">Srikakulam</SelectItem>
                    <SelectItem value="narsinghpur">Narsinghpur</SelectItem>
                    <SelectItem value="bhimavaram">Bhimavaram</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder="Alert message details..."
                  value={newAlert.message}
                  onChange={(e) => setNewAlert({...newAlert, message: e.target.value})}
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button onClick={handleCreateAlert} className="bg-destructive">
                    <Send className="h-4 w-4 mr-2" />
                    Send Alert
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Alerts List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recent Emergency Alerts</h3>
            {mockAlerts.map((alert) => (
              <Card key={alert.id} className="shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{alert.title}</h4>
                        <Badge className={getPriorityColor(alert.priority)}>
                          {alert.priority.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(alert.status)}>
                          {getStatusIcon(alert.status)}
                          <span className="ml-1 capitalize">{alert.status}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Village: {alert.village}</span>
                        <span>Recipients: {alert.recipients}</span>
                        <span>Time: {alert.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {alert.status === 'active' && (
                        <Button size="sm" variant="outline">
                          Resolve
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </div>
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