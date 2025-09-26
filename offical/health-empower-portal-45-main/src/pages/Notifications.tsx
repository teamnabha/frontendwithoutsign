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
  Bell, 
  AlertTriangle, 
  Package, 
  Users, 
  Activity,
  Clock,
  Check,
  X,
  Info,
  ArrowLeft
} from 'lucide-react';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    type: 'critical',
    title: 'Critical Medicine Shortage',
    message: 'ORS Packets stock critically low (150 units remaining) at Primary Health Center. Immediate restocking required.',
    timestamp: '2024-01-15T10:30:00Z',
    isRead: false,
    priority: 'high',
    category: 'medicine',
    actionRequired: true,
    location: 'Primary Health Center'
  },
  {
    id: '2',
    type: 'warning',
    title: 'Disease Outbreak Alert',
    message: 'Unusual increase in diarrhea cases (89 cases, +32.8%) reported across 15 villages. Investigation recommended.',
    timestamp: '2024-01-15T09:15:00Z',
    isRead: false,
    priority: 'high',
    category: 'disease',
    actionRequired: true,
    location: 'Multiple Villages'
  },
  {
    id: '3',
    type: 'info',
    title: 'Doctor Availability Update',
    message: 'Dr. Sharma will be available for consultations at राजापुरम village clinic from Jan 16-18.',
    timestamp: '2024-01-15T08:45:00Z',
    isRead: true,
    priority: 'medium',
    category: 'staff',
    actionRequired: false,
    location: 'राजापुरम'
  },
  {
    id: '4',
    type: 'warning',
    title: 'Stock Threshold Alert',
    message: 'Amoxicillin 250mg stock below threshold (340/500 units) at multiple locations. Reorder suggested.',
    timestamp: '2024-01-14T16:20:00Z',
    isRead: false,
    priority: 'medium',
    category: 'medicine',
    actionRequired: true,
    location: 'Multiple Locations'
  },
  {
    id: '5',
    type: 'success',
    title: 'Monthly Report Generated',
    message: 'December 2023 health statistics report has been successfully generated and is ready for review.',
    timestamp: '2024-01-14T14:10:00Z',
    isRead: true,
    priority: 'low',
    category: 'system',
    actionRequired: false,
    location: 'System'
  },
  {
    id: '6',
    type: 'info',
    title: 'New Village Registration',
    message: 'Bhimavaram village has been successfully registered in the system with 203 total consultations.',
    timestamp: '2024-01-14T11:30:00Z',
    isRead: true,
    priority: 'low',
    category: 'system',
    actionRequired: false,
    location: 'Bhimavaram'
  },
  {
    id: '7',
    type: 'critical',
    title: 'Emergency Response Required',
    message: 'Cough Syrup stock critical (89 units) with multiple pending prescriptions. Urgent supply needed.',
    timestamp: '2024-01-12T13:45:00Z',
    isRead: false,
    priority: 'high',
    category: 'medicine',
    actionRequired: true,
    location: 'Primary Health Center'
  }
];

const Notifications = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const handleSearch = (query: string, filters: any) => {
    console.log('Search notifications:', query, filters);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return AlertTriangle;
      case 'warning':
        return Bell;
      case 'info':
        return Info;
      case 'success':
        return Check;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'info':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'success':
        return 'text-success bg-success/10 border-success/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive text-destructive-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'low':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'medicine':
        return Package;
      case 'disease':
        return Activity;
      case 'staff':
        return Users;
      case 'system':
        return Info;
      default:
        return Bell;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;
  const criticalCount = mockNotifications.filter(n => n.type === 'critical').length;
  const actionRequiredCount = mockNotifications.filter(n => n.actionRequired && !n.isRead).length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 p-6">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">{t('notifications')}</h1>
                <p className="text-muted-foreground mt-2">
                  Stay updated with important alerts and system notifications
                </p>
              </div>

              {/* Summary Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
                    <Bell className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockNotifications.length}</div>
                    <p className="text-xs text-muted-foreground">All notifications</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Unread</CardTitle>
                    <Clock className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">{unreadCount}</div>
                    <p className="text-xs text-muted-foreground">Need attention</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Critical</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">{criticalCount}</div>
                    <p className="text-xs text-muted-foreground">Urgent alerts</p>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Action Required</CardTitle>
                    <Activity className="h-4 w-4 text-warning" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-warning">{actionRequiredCount}</div>
                    <p className="text-xs text-muted-foreground">Pending actions</p>
                  </CardContent>
                </Card>
              </div>

              {/* Notifications List */}
              <Card className="shadow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Notifications</CardTitle>
                      <CardDescription>Latest alerts and system updates</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Mark All Read
                      </Button>
                      <Button variant="outline" size="sm">
                        Filter
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockNotifications.map((notification) => {
                      const NotificationIcon = getNotificationIcon(notification.type);
                      const CategoryIcon = getCategoryIcon(notification.category);
                      
                      return (
                        <div
                          key={notification.id}
                          className={`p-4 border-2 rounded-lg transition-all ${
                            getNotificationColor(notification.type)
                          } ${!notification.isRead ? 'shadow-md' : 'opacity-75'}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="flex-shrink-0 mt-1">
                                <NotificationIcon className="h-5 w-5" />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-sm">{notification.title}</h3>
                                  {!notification.isRead && (
                                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                  )}
                                </div>
                                
                                <p className="text-sm text-muted-foreground mb-2">
                                  {notification.message}
                                </p>
                                
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <CategoryIcon className="h-3 w-3" />
                                    <span className="capitalize">{notification.category}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{formatTimestamp(notification.timestamp)}</span>
                                  </div>
                                  <div>
                                    📍 {notification.location}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                              <Badge className={getPriorityBadge(notification.priority)}>
                                {notification.priority}
                              </Badge>
                              
                              {notification.actionRequired && (
                                <Button size="sm" variant="default">
                                  Action
                                </Button>
                              )}
                              
                              <Button size="sm" variant="ghost">
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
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

export default Notifications;