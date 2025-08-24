import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { GraduationCap, Mail, Chrome, Crown, Building2, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function AuthPage() {
  const { dispatch } = useApp();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showRoleSelect, setShowRoleSelect] = useState(false);

  const handleEmailSignIn = async () => {
    setIsLoading(true);
    
    // Mock authentication - in real app, use Supabase
    // const { data, error } = await supabase.auth.signInWithOtp({ email });
    
    setTimeout(() => {
      setShowRoleSelect(true);
      setIsLoading(false);
    }, 1500);
  };

  const handleRoleSelection = (role: 'PlatformOwner' | 'TenantAdmin' | 'Student') => {
    const mockUser = {
      id: 'user-' + Date.now(),
      email: email || 'demo@example.com',
      name: role === 'PlatformOwner' ? 'Alex Morgan' : role === 'TenantAdmin' ? 'Sarah Johnson' : 'John Doe',
      hasSkills: role === 'Student' ? false : true,
      createdAt: new Date().toISOString(),
    };

    const userRole = {
      role,
      tenantId: role === 'TenantAdmin' || role === 'Student' ? 'tenant-1' : undefined,
      permissions: role === 'PlatformOwner' ? ['manage_platform', 'view_all_data'] : 
                  role === 'TenantAdmin' ? ['manage_students', 'approve_projects'] :
                  ['view_courses', 'submit_projects']
    };

    dispatch({ type: 'SET_USER', payload: mockUser });
    dispatch({ type: 'SET_USER_ROLE', payload: userRole });
    
    // Route based on role
    if (role === 'PlatformOwner') {
      dispatch({ type: 'SET_PAGE', payload: 'owner-dashboard' });
    } else if (role === 'TenantAdmin') {
      dispatch({ type: 'SET_PAGE', payload: 'tenant-dashboard' });
    } else {
      dispatch({ type: 'SET_PAGE', payload: 'select-path' });
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    
    // Mock Google auth - in real app, use Supabase
    // const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
    
    setTimeout(() => {
      setShowRoleSelect(true);
      setIsLoading(false);
    }, 1500);
  };

  if (showRoleSelect) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl"
        >
          <Card className="glass-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl gradient-text">Select Your Role</CardTitle>
              <CardDescription>
                Choose how you'll be using AL-LMS
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Platform Owner */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="cursor-pointer border-2 border-transparent hover:border-purple-300 transition-all"
                  onClick={() => handleRoleSelection('PlatformOwner')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full">
                        <Crown className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">Platform Owner</h3>
                        <p className="text-sm text-gray-600">
                          Manage global platform settings, tenants, and revenue metrics
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">Global Access</Badge>
                          <Badge variant="outline">Revenue Dashboard</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Tenant Admin */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="cursor-pointer border-2 border-transparent hover:border-blue-300 transition-all"
                  onClick={() => handleRoleSelection('TenantAdmin')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">Tenant Admin</h3>
                        <p className="text-sm text-gray-600">
                          Manage students, approve projects, and track organization progress
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">Student Management</Badge>
                          <Badge variant="outline">Project Reviews</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Student */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="cursor-pointer border-2 border-transparent hover:border-green-300 transition-all"
                  onClick={() => handleRoleSelection('Student')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">Student</h3>
                        <p className="text-sm text-gray-600">
                          Access courses, track progress, and submit capstone projects
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">Learning Dashboard</Badge>
                          <Badge variant="outline">Progress Tracking</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="glass-card">
          <CardHeader className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-4"
            >
              <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <CardTitle className="text-2xl gradient-text">Welcome to AL-LMS</CardTitle>
            <CardDescription>
              Your AI-powered learning companion for college success
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                size="lg"
              >
                <Chrome className="w-5 h-5 mr-2" />
                Continue with Google
              </Button>
            </motion.div>

            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-white px-2 text-sm text-gray-500">or</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
              <Button
                onClick={handleEmailSignIn}
                disabled={isLoading || !email}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                size="lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                {isLoading ? 'Signing in...' : 'Continue with Email'}
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-center text-gray-500 mt-4"
            >
              By continuing, you agree to our Terms of Service and Privacy Policy
            </motion.p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}