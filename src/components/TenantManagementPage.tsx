import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Building2, 
  Users, 
  Settings, 
  MoreHorizontal,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  CreditCard,
  Globe
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Tenant } from '../types';

export function TenantManagementPage() {
  const { state, dispatch } = useApp();
  const { tenants } = state;
  
  const [isCreateTenantOpen, setIsCreateTenantOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isEditTenantOpen, setIsEditTenantOpen] = useState(false);

  const handleCreateTenant = (formData: any) => {
    const newTenant: Tenant = {
      id: 'tenant-' + Date.now(),
      name: formData.name,
      domain: formData.domain,
      plan: formData.plan,
      activeStudents: 0,
      maxStudents: getPlanLimits(formData.plan).maxStudents,
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    dispatch({ type: 'ADD_TENANT', payload: newTenant });
    setIsCreateTenantOpen(false);
  };

  const handleUpdateTenant = (tenant: Tenant) => {
    dispatch({ type: 'UPDATE_TENANT', payload: tenant });
    setIsEditTenantOpen(false);
    setSelectedTenant(null);
  };

  const handleDeleteTenant = (tenantId: string) => {
    if (window.confirm('Are you sure you want to delete this tenant? This action cannot be undone.')) {
      dispatch({ type: 'DELETE_TENANT', payload: tenantId });
    }
  };

  const getPlanLimits = (plan: string) => {
    switch (plan) {
      case 'starter':
        return { maxStudents: 500, price: 99 };
      case 'pro':
        return { maxStudents: 2000, price: 299 };
      case 'enterprise':
        return { maxStudents: 5000, price: 999 };
      default:
        return { maxStudents: 100, price: 0 };
    }
  };

  const getPlanBadgeVariant = (plan: string) => {
    switch (plan) {
      case 'starter':
        return 'outline';
      case 'pro':
        return 'secondary';
      case 'enterprise':
        return 'default';
      default:
        return 'outline';
    }
  };

  const getUsagePercentage = (tenant: Tenant) => {
    return (tenant.activeStudents / tenant.maxStudents) * 100;
  };

  const getUsageStatus = (percentage: number) => {
    if (percentage >= 90) return { color: 'text-red-600', icon: AlertTriangle };
    if (percentage >= 70) return { color: 'text-yellow-600', icon: AlertTriangle };
    return { color: 'text-green-600', icon: CheckCircle };
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl gradient-text font-bold">Tenant Management</h1>
            <p className="text-gray-600 mt-1">Manage organizations using your platform</p>
          </div>
          
          <Dialog open={isCreateTenantOpen} onOpenChange={setIsCreateTenantOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Tenant
              </Button>
            </DialogTrigger>
            <CreateTenantDialog onSubmit={handleCreateTenant} />
          </Dialog>
        </motion.div>

        {/* Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tenants</CardTitle>
              <Building2 className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tenants.length}</div>
              <p className="text-xs text-muted-foreground">
                {tenants.filter(t => t.isActive).length} active
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {tenants.reduce((sum, t) => sum + t.activeStudents, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <CreditCard className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${tenants.reduce((sum, t) => sum + getPlanLimits(t.plan).price, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Total MRR
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Utilization</CardTitle>
              <Globe className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(
                  tenants.reduce((sum, t) => sum + getUsagePercentage(t), 0) / tenants.length
                )}%
              </div>
              <p className="text-xs text-muted-foreground">
                Student slots used
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tenants Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>All Tenants</CardTitle>
              <CardDescription>
                Manage all organizations and their subscriptions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Organization</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Utilization</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tenants.map((tenant) => {
                      const usagePercentage = getUsagePercentage(tenant);
                      const usageStatus = getUsageStatus(usagePercentage);
                      const StatusIcon = usageStatus.icon;
                      
                      return (
                        <TableRow key={tenant.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{tenant.name}</div>
                              <div className="text-sm text-gray-500 flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {tenant.domain}
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="space-y-1">
                              <Badge variant={getPlanBadgeVariant(tenant.plan)} className="capitalize">
                                {tenant.plan}
                              </Badge>
                              <div className="text-xs text-gray-500">
                                ${getPlanLimits(tenant.plan).price}/mo
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium">
                                {tenant.activeStudents.toLocaleString()} / {tenant.maxStudents.toLocaleString()}
                              </div>
                              <Progress value={usagePercentage} className="w-20 h-2" />
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className={`flex items-center gap-1 ${usageStatus.color}`}>
                              <StatusIcon className="w-4 h-4" />
                              <span className="font-medium">{Math.round(usagePercentage)}%</span>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Calendar className="w-3 h-3" />
                              {new Date(tenant.createdAt).toLocaleDateString()}
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <Badge variant={tenant.isActive ? 'default' : 'destructive'}>
                              {tenant.isActive ? (
                                <>
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Active
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3 h-3 mr-1" />
                                  Inactive
                                </>
                              )}
                            </Badge>
                          </TableCell>
                          
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedTenant(tenant);
                                  setIsEditTenantOpen(true);
                                }}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteTenant(tenant.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {tenants.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Building2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No tenants yet</p>
                  <p className="text-sm">Add your first tenant to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Edit Tenant Dialog */}
        <Dialog open={isEditTenantOpen} onOpenChange={setIsEditTenantOpen}>
          <EditTenantDialog 
            tenant={selectedTenant} 
            onSubmit={handleUpdateTenant}
            onClose={() => {
              setIsEditTenantOpen(false);
              setSelectedTenant(null);
            }}
          />
        </Dialog>
      </div>
    </div>
  );
}

// Create Tenant Dialog Component
function CreateTenantDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    domain: '',
    plan: 'starter',
    contactEmail: '',
    contactName: '',
    description: ''
  });

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      name: '',
      domain: '',
      plan: 'starter',
      contactEmail: '',
      contactName: '',
      description: ''
    });
  };

  const getPlanDetails = (plan: string) => {
    const limits = {
      starter: { maxStudents: 500, price: 99, features: ['Basic Support', 'Standard Templates', 'Basic Analytics'] },
      pro: { maxStudents: 2000, price: 299, features: ['Priority Support', 'Custom Templates', 'Advanced Analytics', 'Integrations'] },
      enterprise: { maxStudents: 5000, price: 999, features: ['Dedicated Support', 'Custom Development', 'Full Analytics Suite', 'API Access', 'SSO'] }
    };
    return limits[plan as keyof typeof limits] || limits.starter;
  };

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle>Add New Tenant</DialogTitle>
        <DialogDescription>
          Create a new organization account on your platform
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="orgName">Organization Name *</Label>
            <Input
              id="orgName"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Acme University"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="domain">Domain *</Label>
            <Input
              id="domain"
              value={formData.domain}
              onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
              placeholder="e.g., acme.edu"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Brief description of the organization..."
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contactName">Contact Person</Label>
            <Input
              id="contactName"
              value={formData.contactName}
              onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
              placeholder="Primary contact name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input
              id="contactEmail"
              type="email"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              placeholder="contact@acme.edu"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Subscription Plan *</Label>
          <div className="grid grid-cols-1 gap-3">
            {['starter', 'pro', 'enterprise'].map((plan) => {
              const details = getPlanDetails(plan);
              return (
                <div
                  key={plan}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    formData.plan === plan 
                      ? 'border-indigo-300 bg-indigo-50' 
                      : 'border-gray-200 hover:border-indigo-200'
                  }`}
                  onClick={() => setFormData({ ...formData, plan })}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          checked={formData.plan === plan}
                          onChange={() => setFormData({ ...formData, plan })}
                          className="text-indigo-600"
                        />
                        <h4 className="font-medium capitalize">{plan}</h4>
                        <Badge variant="outline">${details.price}/month</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Up to {details.maxStudents.toLocaleString()} students
                      </p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex flex-wrap gap-1">
                      {details.features.slice(0, 3).map((feature) => (
                        <span key={feature} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                      {details.features.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{details.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleSubmit} className="bg-gradient-to-r from-indigo-600 to-purple-600">
          Create Tenant
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// Edit Tenant Dialog Component
function EditTenantDialog({ 
  tenant, 
  onSubmit, 
  onClose 
}: { 
  tenant: Tenant | null; 
  onSubmit: (tenant: Tenant) => void;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: tenant?.name || '',
    domain: tenant?.domain || '',
    plan: tenant?.plan || 'starter',
    isActive: tenant?.isActive || true
  });

  React.useEffect(() => {
    if (tenant) {
      setFormData({
        name: tenant.name,
        domain: tenant.domain,
        plan: tenant.plan,
        isActive: tenant.isActive
      });
    }
  }, [tenant]);

  const handleSubmit = () => {
    if (!tenant) return;
    
    const updatedTenant: Tenant = {
      ...tenant,
      name: formData.name,
      domain: formData.domain,
      plan: formData.plan,
      isActive: formData.isActive,
      maxStudents: {
        starter: 500,
        pro: 2000,
        enterprise: 5000
      }[formData.plan]
    };
    
    onSubmit(updatedTenant);
  };

  if (!tenant) return null;

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit Tenant</DialogTitle>
        <DialogDescription>
          Update tenant information and settings
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="editName">Organization Name</Label>
            <Input
              id="editName"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="editDomain">Domain</Label>
            <Input
              id="editDomain"
              value={formData.domain}
              onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="editPlan">Subscription Plan</Label>
          <Select value={formData.plan} onValueChange={(value) => setFormData({ ...formData, plan: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="starter">Starter - $99/month (500 students)</SelectItem>
              <SelectItem value="pro">Pro - $299/month (2,000 students)</SelectItem>
              <SelectItem value="enterprise">Enterprise - $999/month (5,000 students)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isActive"
            checked={formData.isActive}
            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
            className="rounded border-gray-300"
          />
          <Label htmlFor="isActive" className="text-sm">
            Active tenant
          </Label>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg text-sm">
          <h4 className="font-medium mb-1">Current Usage</h4>
          <p className="text-gray-600">
            {tenant.activeStudents.toLocaleString()} of {tenant.maxStudents.toLocaleString()} students 
            ({Math.round((tenant.activeStudents / tenant.maxStudents) * 100)}% utilization)
          </p>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit}>Update Tenant</Button>
      </DialogFooter>
    </DialogContent>
  );
}