import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { 
  ChevronLeft, 
  User, 
  Mail, 
  Calendar, 
  Award, 
  Settings, 
  Crown, 
  Building2, 
  GraduationCap,
  CheckCircle,
  Trophy,
  Target
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function ProfilePage() {
  const { state, dispatch } = useApp();
  const { user, userRole, userSkills, projects, roadmaps, tenants } = state;
  const [isEditing, setIsEditing] = useState(false);

  if (!user || !userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h1>
          <p className="text-gray-600 mb-4">Unable to load profile information.</p>
          <Button onClick={() => dispatch({ type: 'LOGOUT' })}>
            Return to Login
          </Button>
        </div>
      </div>
    );
  }

  const currentTenant = tenants.find(t => t.id === userRole.tenantId);
  const approvedProjects = projects.filter(p => p.userId === user.id && p.status === 'approved');
  const totalSkills = userSkills?.skills.length || 0;
  const completedStages = Object.values(roadmaps).flat().filter(stage => stage.isCompleted).length;

  const handleBackToDashboard = () => {
    if (userRole.role === 'PlatformOwner') {
      dispatch({ type: 'SET_PAGE', payload: 'owner-dashboard' });
    } else if (userRole.role === 'TenantAdmin') {
      dispatch({ type: 'SET_PAGE', payload: 'tenant-dashboard' });
    } else {
      dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
    }
  };

  const getRoleIcon = () => {
    switch (userRole.role) {
      case 'PlatformOwner':
        return Crown;
      case 'TenantAdmin':
        return Building2;
      default:
        return GraduationCap;
    }
  };

  const getRoleColor = () => {
    switch (userRole.role) {
      case 'PlatformOwner':
        return 'from-purple-600 to-indigo-600';
      case 'TenantAdmin':
        return 'from-blue-600 to-indigo-600';
      default:
        return 'from-green-600 to-emerald-600';
    }
  };

  const RoleIcon = getRoleIcon();

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl gradient-text font-bold">Profile</h1>
            <p className="text-gray-600 mt-1">Manage your account and preferences</p>
          </div>
          
          <Button 
            variant={isEditing ? "default" : "outline"} 
            onClick={() => setIsEditing(!isEditing)}
          >
            <Settings className="w-4 h-4 mr-2" />
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="glass-card">
                <CardContent className="p-6 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-2xl">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h2 className="text-xl font-bold mb-1">{user.name}</h2>
                  <p className="text-gray-600 mb-3">{user.email}</p>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${getRoleColor()} text-white text-sm font-medium`}>
                    <RoleIcon className="w-4 h-4" />
                    {userRole.role === 'PlatformOwner' ? 'Platform Owner' : 
                     userRole.role === 'TenantAdmin' ? 'Tenant Admin' : 'Student'}
                  </div>

                  {currentTenant && (
                    <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Organization</p>
                      <p className="font-medium">{currentTenant.name}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Role Stats */}
            {userRole.role === 'Student' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Learning Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-5 h-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">{approvedProjects.length} Projects</p>
                        <p className="text-sm text-gray-600">Completed & Approved</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">{totalSkills} Skills</p>
                        <p className="text-sm text-gray-600">In Learning Path</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">{completedStages} Stages</p>
                        <p className="text-sm text-gray-600">Successfully Completed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        value={user.name} 
                        disabled={!isEditing}
                        className={!isEditing ? "bg-gray-50" : ""}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        value={user.email} 
                        disabled={!isEditing}
                        className={!isEditing ? "bg-gray-50" : ""}
                      />
                    </div>
                  </div>

                  {userRole.role === 'Student' && userSkills && (
                    <>
                      <Separator />
                      <div className="space-y-4">
                        <h4 className="font-medium">Learning Preferences</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="career">Career Goal</Label>
                            <Input 
                              id="career" 
                              value={userSkills.careerGoal} 
                              disabled={!isEditing}
                              className={!isEditing ? "bg-gray-50" : ""}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="level">Current Level</Label>
                            <Select value={userSkills.currentLevel} disabled={!isEditing}>
                              <SelectTrigger className={!isEditing ? "bg-gray-50" : ""}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="beginner">Beginner</SelectItem>
                                <SelectItem value="intermediate">Intermediate</SelectItem>
                                <SelectItem value="pro">Pro</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Skills in Learning Path</Label>
                          <div className="flex flex-wrap gap-2">
                            {userSkills.skills.map((skill) => (
                              <Badge key={skill} variant="outline">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="language">Preferred Language</Label>
                          <Select value={userSkills.preferredLanguage} disabled={!isEditing}>
                            <SelectTrigger className={!isEditing ? "bg-gray-50" : ""}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="english">English</SelectItem>
                              <SelectItem value="telugu">Telugu</SelectItem>
                              <SelectItem value="hindi">Hindi</SelectItem>
                              <SelectItem value="tamil">Tamil</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements/Projects */}
            {userRole.role === 'Student' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-600" />
                      Completed Projects
                    </CardTitle>
                    <CardDescription>Your approved capstone projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {approvedProjects.length > 0 ? (
                      <div className="space-y-3">
                        {approvedProjects.map((project) => (
                          <div key={project.id} className="p-3 border border-green-200 bg-green-50 rounded-lg">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium text-green-800">{project.title}</h4>
                                <p className="text-sm text-green-600">{project.description}</p>
                                <p className="text-xs text-green-500 mt-1">
                                  Approved on {new Date(project.reviewedAt || project.submittedAt).toLocaleDateString()}
                                </p>
                              </div>
                              <Badge className="bg-green-600">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Approved
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-gray-500">
                        <Trophy className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>No approved projects yet</p>
                        <p className="text-sm">Complete your learning stages to unlock capstone projects</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Account Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>System and account details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">Member since:</span>
                    <span className="font-medium">{new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">User ID:</span>
                    <span className="font-mono text-xs">{user.id}</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">Account type:</span>
                    <Badge variant="outline">{userRole.role}</Badge>
                  </div>

                  {userRole.permissions && (
                    <div className="pt-3 border-t">
                      <p className="text-sm text-gray-600 mb-2">Permissions:</p>
                      <div className="flex flex-wrap gap-1">
                        {userRole.permissions.map((permission) => (
                          <Badge key={permission} variant="secondary" className="text-xs">
                            {permission.replace('_', ' ')}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}