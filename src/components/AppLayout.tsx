import React from 'react';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarProvider, SidebarTrigger } from './ui/sidebar';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  User, 
  LogOut, 
  Menu, 
  Home, 
  BookOpen,
  Target,
  Trophy,
  Settings,
  Building2,
  Users,
  GraduationCap,
  MessageSquare,
  Monitor
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { AppSidebar } from './AppSidebar';
import { NotificationSystem } from './NotificationSystem';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { state, dispatch } = useApp();
  const { user, userRole } = state;

  const handleLogout = () => {
    localStorage.removeItem('al-lms-user');
    localStorage.removeItem('al-lms-role');
    localStorage.removeItem('al-lms-skills');
    dispatch({ type: 'LOGOUT' });
  };

  const getWelcomeMessage = () => {
    if (!userRole) return 'Welcome';
    
    switch (userRole.role) {
      case 'PlatformOwner':
        return 'Platform Owner';
      case 'TenantAdmin':
        return 'Tenant Admin';
      case 'Student':
        return 'Student';
      default:
        return 'Welcome';
    }
  };

  return (
    <SidebarProvider defaultOpen={false}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        
        <SidebarInset className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-40">
            <div className="flex h-16 items-center justify-between px-4">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div className="hidden md:block">
                  <h1 className="gradient-text font-bold text-xl">AL-LMS</h1>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Notification System */}
                <NotificationSystem />
                
                {/* User Menu */}
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-500">
                      <Badge variant="outline" className="text-xs">
                        {getWelcomeMessage()}
                      </Badge>
                    </p>
                  </div>
                  
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback>
                      {user?.name?.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </header>
          
          {/* Main Content */}
          <main className="flex-1 overflow-auto bg-gradient-to-br from-[#f8fbff] to-[#eef1f8]">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}