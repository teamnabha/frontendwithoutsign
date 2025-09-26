import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { Package, Plus, Edit, AlertTriangle, CheckCircle } from 'lucide-react';

const mockMedicines = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    category: 'Pain Relief',
    currentStock: 450,
    threshold: 100,
    totalCapacity: 1000,
    supplier: 'MedSupply Co.',
    expiryDate: '2025-03-15',
    status: 'normal'
  },
  {
    id: 2,
    name: 'Amoxicillin 250mg',
    category: 'Antibiotic',
    currentStock: 25,
    threshold: 50,
    totalCapacity: 500,
    supplier: 'PharmaCorp',
    expiryDate: '2024-12-10',
    status: 'critical'
  },
  {
    id: 3,
    name: 'ORS Packets',
    category: 'Rehydration',
    currentStock: 189,
    threshold: 80,
    totalCapacity: 300,
    supplier: 'HealthCare Ltd.',
    expiryDate: '2026-01-20',
    status: 'normal'
  },
  {
    id: 4,
    name: 'Insulin 100IU',
    category: 'Diabetes',
    currentStock: 35,
    threshold: 40,
    totalCapacity: 200,
    supplier: 'DiabetesCare Inc.',
    expiryDate: '2024-08-30',
    status: 'low'
  },
  {
    id: 5,
    name: 'Vitamin D3',
    category: 'Supplements',
    currentStock: 220,
    threshold: 100,
    totalCapacity: 400,
    supplier: 'NutriHealth',
    expiryDate: '2025-06-15',
    status: 'normal'
  }
];

interface StockManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StockManagementModal: React.FC<StockManagementModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMedicines = mockMedicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-success text-success-foreground';
      case 'low': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return <CheckCircle className="h-4 w-4" />;
      case 'low': 
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            {t('stockManagement')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Search and Add */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Search medicines by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button className="bg-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add New Medicine
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{mockMedicines.length}</div>
                <p className="text-sm text-muted-foreground">Total Items</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-success">{mockMedicines.filter(m => m.status === 'normal').length}</div>
                <p className="text-sm text-muted-foreground">Well Stocked</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-warning">{mockMedicines.filter(m => m.status === 'low').length}</div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-destructive">{mockMedicines.filter(m => m.status === 'critical').length}</div>
                <p className="text-sm text-muted-foreground">Critical</p>
              </CardContent>
            </Card>
          </div>

          {/* Medicines List */}
          <div className="space-y-4">
            {filteredMedicines.map((medicine) => (
              <Card key={medicine.id} className="shadow-card">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    {/* Medicine Info */}
                    <div className="lg:col-span-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">{medicine.name}</h3>
                        <Badge className={getStatusColor(medicine.status)}>
                          {getStatusIcon(medicine.status)}
                          <span className="ml-1 capitalize">{medicine.status}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Category: {medicine.category}</p>
                      <p className="text-sm text-muted-foreground">Supplier: {medicine.supplier}</p>
                      <p className="text-sm text-muted-foreground">Expiry: {medicine.expiryDate}</p>
                    </div>

                    {/* Stock Info */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t('current')}: {medicine.currentStock}</span>
                        <span>{t('threshold')}: {medicine.threshold}</span>
                      </div>
                      <Progress 
                        value={(medicine.currentStock / medicine.totalCapacity) * 100}
                        className="h-2"
                      />
                      <div className="text-xs text-muted-foreground">
                        Capacity: {medicine.totalCapacity} units
                      </div>
                    </div>

                    {/* Medicine Details */}
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">
                        Total Capacity: {medicine.totalCapacity} units
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Available: {medicine.currentStock} units
                      </div>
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