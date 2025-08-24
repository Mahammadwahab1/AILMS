import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent
} from './ui/sidebar';
import { 
  Home, 
  BookOpen, 
  User, 
  Settings, 
  LogOut,
  Crown,
  Building2,
  Users,
  TrendingUp,
  BarChart3,
  Plus,
  MessageSquare,
  CheckCircle,
  Database,
  Code,
  Palette,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ElementType;
  page?: string;
  action?: () => void;
  badge?: string | number;
  isActive?: boolean;
}

interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

export function AppSidebar() {
  const { state, dispatch } = useApp();
  const { user, userRole, currentPage, userSkills, projects } = state;

  if (!user || !userRole) return null;

  const handleLogout = () => {
    localStorage.clear();
    dispatch({ type: 'LOGOUT' });
  };

  const navigateToPage = (page: string) => {
    dispatch({ type: 'SET_PAGE', payload: page as any });
  };

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const isActivePage = (page: string) => {
    return currentPage === page;
  };

  // Platform Owner Sidebar Configuration
  const getPlatformOwnerSections = (): SidebarSection[] => [
    {
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: Home,
          page: 'owner-dashboard',
          isActive: isActivePage('owner-dashboard')
        },
        {
          id: 'tenants',
          label: 'Tenants',
          icon: Building2,
          page: 'tenant-management',
          badge: state.tenants.length,
          isActive: isActivePage('tenant-management')
        },
        {
          id: 'templates',
          label: 'Course Templates',
          icon: BookOpen,
          page: 'course-management',
          badge: state.courseTemplates.length,
          isActive: isActivePage('course-management')
        },
        {
          id: 'analytics',
          label: 'Analytics',
          icon: BarChart3,
          page: 'owner-dashboard'
        }
      ]
    },
    {
      title: 'Management',
      items: [
        {
          id: 'add-tenant',
          label: 'Add Tenant',
          icon: Plus,
          page: 'tenant-management'
        },
        {
          id: 'create-course',
          label: 'Create Course',
          icon: Plus,
          page: 'course-management'
        },
        {
          id: 'announcements',
          label: 'Announcements',
          icon: MessageSquare,
          action: () => console.log('Manage announcements')
        }
      ]
    }
  ];

  // Tenant Admin Sidebar Configuration
  const getTenantAdminSections = (): SidebarSection[] => [
    {
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: Home,
          page: 'tenant-dashboard',
          isActive: isActivePage('tenant-dashboard')
        },
        {
          id: 'students',
          label: 'Students',
          icon: Users,
          page: 'tenant-dashboard'
        },
        {
          id: 'projects',
          label: 'Project Reviews',
          icon: CheckCircle,
          page: 'tenant-dashboard',
          badge: projects.filter(p => p.status === 'pending').length
        },
        {
          id: 'analytics',
          label: 'Analytics',
          icon: TrendingUp,
          page: 'tenant-dashboard'
        }
      ]
    },
    {
      title: 'Quick Actions',
      items: [
        {
          id: 'add-student',
          label: 'Add Students',
          icon: Plus,
          action: () => console.log('Add students')
        },
        {
          id: 'announcements',
          label: 'Announcements',
          icon: MessageSquare,
          action: () => console.log('Create announcement')
        }
      ]
    }
  ];

  // Student Sidebar Configuration
  const getStudentSections = (): SidebarSection[] => {
    const skillIcons = {
      'SQL': Database,
      'Python': Code,
      'JavaScript': Code,
      'React': Code,
      'Tableau': BarChart3,
      'Power BI': BarChart3,
      'Figma': Palette,
      'Adobe XD': Palette,
    };

    const sections: SidebarSection[] = [
      {
        items: [
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: Home,
            page: 'dashboard',
            isActive: isActivePage('dashboard')
          },
          {
            id: 'profile',
            label: 'Profile',
            icon: User,
            page: 'profile',
            isActive: isActivePage('profile')
          }
        ]
      }
    ];

    // Add learning paths if user has skills
    if (userSkills && userSkills.skills.length > 0) {
      sections.push({
        title: 'Learning Paths',
        items: userSkills.skills.map(skill => {
          const skillProgress = state.roadmaps[skill.toLowerCase()];
          const completedStages = skillProgress?.filter(stage => stage.isCompleted).length || 0;
          const totalStages = skillProgress?.length || 0;
          const progress = totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;
          
          return {
            id: skill.toLowerCase(),
            label: skill,
            icon: skillIcons[skill as keyof typeof skillIcons] || Code,
            badge: progress < 100 ? `${progress}%` : undefined,
            action: () => {
              dispatch({ type: 'SET_CURRENT_SKILL', payload: skill.toLowerCase() });
              navigateToPage('roadmap');
            },
            isActive: isActivePage('roadmap') && state.currentSkill === skill.toLowerCase()
          };
        })
      });
    }

    return sections;
  };

  // Get sections based on user role
  const getSections = (): SidebarSection[] => {
    switch (userRole.role) {
      case 'PlatformOwner':
        return getPlatformOwnerSections();
      case 'TenantAdmin':
        return getTenantAdminSections();
      case 'Student':
        return getStudentSections();
      default:
        return [];
    }
  };

  const sections = getSections();

  const getRoleIcon = () => {
    switch (userRole.role) {
      case 'PlatformOwner':
        return Crown;
      case 'TenantAdmin':
        return Building2;
      case 'Student':
        return User;
      default:
        return User;
    }
  };

  const getRoleLabel = () => {
    switch (userRole.role) {
      case 'PlatformOwner':
        return 'Platform Owner';
      case 'TenantAdmin':
        return 'Admin';
      case 'Student':
        return 'Student';
      default:
        return 'User';
    }
  };

  const RoleIcon = getRoleIcon();

  return (
    <Sidebar collapsible="icon" className="glass-card border-r border-white/20 sidebar-smooth">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-lg">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h1 className="font-bold gradient-text">AL-LMS</h1>
            <p className="text-xs text-gray-600">Learning Management</p>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
              {getUserInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="font-medium text-sm truncate">{user.name}</p>
            <div className="flex items-center gap-1">
              <RoleIcon className="w-3 h-3 text-gray-500" />
              <span className="text-xs text-gray-500">{getRoleLabel()}</span>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {sections.map((section, sectionIndex) => (
          <SidebarGroup key={sectionIndex}>
            {section.title && (
              <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2">
                {section.title}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.isActive || false;
                  
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.label}
                        onClick={() => {
                          if (item.page) {
                            navigateToPage(item.page);
                          } else if (item.action) {
                            item.action();
                          }
                        }}
                        className={`sidebar-smooth ${isActive 
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:from-indigo-700 hover:to-purple-700" 
                          : "hover:bg-white/70"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                        {item.badge && (
                          <SidebarMenuBadge className={isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}>
                            {item.badge}
                          </SidebarMenuBadge>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Help & Support"
              onClick={() => console.log('Help')}
              className="hover:bg-white/70 sidebar-smooth"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Help & Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Settings"
              onClick={() => console.log('Settings')}
              className="hover:bg-white/70 sidebar-smooth"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              onClick={handleLogout}
              className="hover:bg-red-50 text-red-600 sidebar-smooth"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}