import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Users, 
  TrendingUp, 
  BookOpen, 
  CheckCircle, 
  UserPlus, 
  MessageSquare, 
  FileText, 
  Settings, 
  LogOut,
  Building2,
  BarChart3,
  Calendar,
  Award,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function TenantAdminDashboard() {
  const { state, dispatch } = useApp();
  const { projects, user, userRole, tenants } = state;
  const [activeTab, setActiveTab] = useState('overview');
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);

  // Get current tenant info with proper null checks
  const currentTenant = tenants.find(t => t.id === userRole?.tenantId) || tenants[0];
  
  // If no tenant is found, show error state
  if (!currentTenant || !user || !userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">No Organization Found</h1>
          <p className="text-gray-600 mb-4">Unable to load tenant information.</p>
          <Button onClick={() => dispatch({ type: 'LOGOUT' })}>
            Return to Login
          </Button>
        </div>
      </div>
    );
  }
  
  // Mock data for tenant admin
  const tenantProjects = projects.filter(p => p.status === 'pending').slice(0, 5);
  const avgProgress = 73; // Mock average progress
  const completionRate = 85; // Mock completion rate

  const handleApproveProject = (projectId: string) => {
    // In real implementation, update project status in Supabase
    console.log('Approving project:', projectId);
  };

  const handleAddAnnouncement = () => {
    const newAnnouncement = {
      id: 'ann-' + Date.now(),
      title: 'New Course Available',
      content: 'We have added a new advanced SQL course to your learning path.',
      type: 'info' as const,
      targetAudience: 'students' as const,
      tenantId: currentTenant.id,
      createdAt: new Date().toISOString(),
      isActive: true,
    };
    dispatch({ type: 'ADD_ANNOUNCEMENT', payload: newAnnouncement });
    setIsAnnouncementOpen(false);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl gradient-text font-bold">
                {currentTenant.name}
              </h1>
              <p className="text-gray-600 mt-1">
                Admin Dashboard - Welcome back, {user?.name}!
              </p>
            </div>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentTenant.activeStudents}</div>
              <p className="text-xs text-muted-foreground">
                {currentTenant.maxStudents - currentTenant.activeStudents} slots remaining
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgProgress}%</div>
              <p className="text-xs text-muted-foreground">
                +5% from last week
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <Award className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                Stage completion this month
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Projects</CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tenantProjects.length}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting your review
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <Dialog open={isAddStudentOpen} onOpenChange={setIsAddStudentOpen}>
            <DialogTrigger asChild>
              <Button className="h-12 bg-gradient-to-r from-blue-600 to-indigo-600">
                <UserPlus className="w-4 h-4 mr-2" />
                Add Students
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Students</DialogTitle>
                <DialogDescription>
                  Bulk upload students or add them individually
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Email Address" />
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sql">SQL Mastery</SelectItem>
                    <SelectItem value="python">Python Basics</SelectItem>
                    <SelectItem value="data-analysis">Data Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button onClick={() => setIsAddStudentOpen(false)}>
                  Add Student
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button variant="outline" className="h-12">
            <CheckCircle className="w-4 h-4 mr-2" />
            Review Projects ({tenantProjects.length})
          </Button>

          <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="h-12">
                <MessageSquare className="w-4 h-4 mr-2" />
                Post Announcement
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Announcement</DialogTitle>
                <DialogDescription>
                  Send a message to all your students
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Announcement Title" />
                <Textarea placeholder="Announcement content..." rows={4} />
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Information</SelectItem>
                    <SelectItem value="success">Good News</SelectItem>
                    <SelectItem value="warning">Important</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button onClick={handleAddAnnouncement}>
                  Post Announcement
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="projects">Project Reviews</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Progress Overview */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Student Progress Overview</CardTitle>
                    <CardDescription>Stage completion breakdown</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">SQL Basics</span>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                      <Progress value={78} />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Data Analysis</span>
                        <span className="text-sm font-medium">65%</span>
                      </div>
                      <Progress value={65} />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Python Basics</span>
                        <span className="text-sm font-medium">45%</span>
                      </div>
                      <Progress value={45} />
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest student actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Sarah completed SQL Quiz</p>
                          <p className="text-xs text-gray-500">2 minutes ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">John submitted capstone project</p>
                          <p className="text-xs text-gray-500">1 hour ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Users className="w-4 h-4 text-purple-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">5 new students enrolled</p>
                          <p className="text-xs text-gray-500">3 hours ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="students" className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Student Management</CardTitle>
                  <CardDescription>Manage your enrolled students</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Last Active</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Sarah Johnson</TableCell>
                        <TableCell>sarah@email.com</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={85} className="w-20" />
                            <span className="text-sm">85%</span>
                          </div>
                        </TableCell>
                        <TableCell>2 hours ago</TableCell>
                        <TableCell><Badge variant="default">Active</Badge></TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">View</Button>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">John Smith</TableCell>
                        <TableCell>john@email.com</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={62} className="w-20" />
                            <span className="text-sm">62%</span>
                          </div>
                        </TableCell>
                        <TableCell>1 day ago</TableCell>
                        <TableCell><Badge variant="secondary">Learning</Badge></TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">View</Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Capstone Project Reviews</CardTitle>
                  <CardDescription>Review and approve student projects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tenantProjects.map((project) => (
                      <div key={project.id} className="p-4 border border-gray-200 rounded-lg space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">{project.title}</h4>
                            <p className="text-sm text-gray-600">{project.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Submitted by Student ID: {project.userId} on {new Date(project.submittedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge>{project.status}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleApproveProject(project.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Approve
                          </Button>
                          <Button size="sm" variant="outline">
                            Request Changes
                          </Button>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                    {tenantProjects.length === 0 && (
                      <p className="text-center text-gray-500 py-8">
                        No projects pending review
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Completion Rates</CardTitle>
                    <CardDescription>Student progress analytics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg">
                      <p className="text-gray-500">Analytics Chart Placeholder</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Engagement Metrics</CardTitle>
                    <CardDescription>Student activity over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg">
                      <p className="text-gray-500">Engagement Chart Placeholder</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}