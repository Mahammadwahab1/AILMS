import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Activity,
  MessageSquare,
  Monitor,
  Plus,
  Settings,
  BarChart3,
  Calendar,
  Target
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { TenantManagementPage } from './TenantManagementPage';
import { CourseManagementPage } from './CourseManagementPage';
import { AnnouncementManagementPage } from './AnnouncementManagementPage';
import { AdsManagementPage } from './AdsManagementPage';

export function PlatformOwnerDashboard() {
  const { state, dispatch } = useApp();
  const { tenants, courseTemplates, announcements, advertisements } = state;
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate statistics
  const totalStudents = tenants.reduce((sum, tenant) => sum + tenant.activeStudents, 0);
  const totalTenants = tenants.length;
  const activeTenants = tenants.filter(t => t.isActive).length;
  const totalTemplates = courseTemplates.length;
  const activeAnnouncements = announcements.filter(a => a.isActive).length;
  const activeAds = advertisements.filter(a => a.isActive).length;
  
  // Calculate revenue (mock data)
  const monthlyRevenue = tenants.reduce((sum, tenant) => {
    const planRevenue = {
      starter: 29,
      pro: 99,
      enterprise: 299
    };
    return sum + (planRevenue[tenant.plan] || 0);
  }, 0);

  const getGrowthRate = () => {
    // Mock growth calculation
    return Math.round(Math.random() * 20 + 5);
  };

  const getTabContent = () => {
    switch (activeTab) {
      case 'tenants':
        return <TenantManagementPage />;
      case 'courses':
        return <CourseManagementPage />;
      case 'announcements':
        return <AnnouncementManagementPage />;
      case 'ads':
        return <AdsManagementPage />;
      default:
        return <OverviewContent />;
    }
  };

  function OverviewContent() {
    return (
      <div className="space-y-6">
        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents.toLocaleString()}</div>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +{getGrowthRate()}% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
              <Building2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeTenants}</div>
              <p className="text-xs text-muted-foreground">
                {totalTenants} total organizations
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${monthlyRevenue.toLocaleString()}</div>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +{Math.round(getGrowthRate() * 1.2)}% growth
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Course Templates</CardTitle>
              <Activity className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalTemplates}</div>
              <p className="text-xs text-muted-foreground">
                Global learning paths
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Platform Activity
                </CardTitle>
                <CardDescription>Recent platform updates and metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Announcements</p>
                        <p className="text-xs text-gray-500">{activeAnnouncements} active notifications</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('announcements')}
                    >
                      Manage
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-sm">Advertisements</p>
                        <p className="text-xs text-gray-500">{activeAds} running campaigns</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('ads')}
                    >
                      Manage
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="font-medium text-sm">Organizations</p>
                        <p className="text-xs text-gray-500">{activeTenants} active tenants</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('tenants')}
                    >
                      View All
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Common management tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setActiveTab('announcements')}
                  >
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">New Announcement</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setActiveTab('ads')}
                  >
                    <Monitor className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Create Ad</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setActiveTab('tenants')}
                  >
                    <Building2 className="w-5 h-5 text-purple-600" />
                    <span className="text-sm">Add Tenant</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setActiveTab('courses')}
                  >
                    <Activity className="w-5 h-5 text-orange-600" />
                    <span className="text-sm">Course Template</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Tenant Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Tenant Performance</CardTitle>
              <CardDescription>Overview of all tenant organizations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tenants.map((tenant) => (
                  <div
                    key={tenant.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-medium">
                        {tenant.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-medium">{tenant.name}</h4>
                        <p className="text-sm text-gray-500">{tenant.domain}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {tenant.activeStudents.toLocaleString()} students
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs capitalize">
                            {tenant.plan}
                          </Badge>
                          <Badge variant={tenant.isActive ? 'default' : 'secondary'} className="text-xs">
                            {tenant.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="text-right text-sm">
                        <p className="font-medium text-green-600">
                          ${tenant.plan === 'starter' ? '29' : tenant.plan === 'pro' ? '99' : '299'}/mo
                        </p>
                        <p className="text-xs text-gray-500">
                          {Math.round((tenant.activeStudents / tenant.maxStudents) * 100)}% capacity
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl gradient-text font-bold">Platform Owner Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your multi-tenant learning platform</p>
        </motion.div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="tenants" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Tenants
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="announcements" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="ads" className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Ads
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {getTabContent()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}