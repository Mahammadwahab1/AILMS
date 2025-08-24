import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { User, UserSkills, RoadmapStage, ProjectSubmission, Page, UserRole, Tenant, CourseTemplate, Announcement, TenantCourse, Advertisement, NotificationPopup, Batch } from '../types';

interface AppState {
  currentPage: Page;
  user: User | null;
  userRole: UserRole | null;
  userSkills: UserSkills | null;
  roadmaps: Record<string, RoadmapStage[]>;
  projects: ProjectSubmission[];
  currentSkill: string | null;
  currentStage: string | null;
  streak: number;
  totalXP: number;
  // Multi-tenant data
  tenants: Tenant[];
  courseTemplates: CourseTemplate[];
  tenantCourses: TenantCourse[];
  announcements: Announcement[];
  advertisements: Advertisement[];
  notifications: NotificationPopup[];
  batches: Batch[];
}

type AppAction = 
  | { type: 'SET_PAGE'; payload: Page }
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_USER_ROLE'; payload: UserRole }
  | { type: 'SET_USER_SKILLS'; payload: UserSkills }
  | { type: 'SET_CURRENT_SKILL'; payload: string }
  | { type: 'SET_CURRENT_STAGE'; payload: string }
  | { type: 'UPDATE_PROGRESS'; payload: { skillId: string; stageId: string; progress: number } }
  | { type: 'COMPLETE_STAGE'; payload: { skillId: string; stageId: string } }
  | { type: 'SUBMIT_PROJECT'; payload: ProjectSubmission }
  | { type: 'UPDATE_STREAK'; payload: number }
  | { type: 'ADD_TENANT'; payload: Tenant }
  | { type: 'UPDATE_TENANT'; payload: Tenant }
  | { type: 'DELETE_TENANT'; payload: string }
  | { type: 'ADD_COURSE_TEMPLATE'; payload: CourseTemplate }
  | { type: 'UPDATE_COURSE_TEMPLATE'; payload: CourseTemplate }
  | { type: 'DELETE_COURSE_TEMPLATE'; payload: string }
  | { type: 'ADD_TENANT_COURSE'; payload: TenantCourse }
  | { type: 'UPDATE_TENANT_COURSE'; payload: TenantCourse }
  | { type: 'ADD_ANNOUNCEMENT'; payload: Announcement }
  | { type: 'UPDATE_ANNOUNCEMENT'; payload: Announcement }
  | { type: 'DELETE_ANNOUNCEMENT'; payload: string }
  | { type: 'MARK_ANNOUNCEMENT_READ'; payload: { announcementId: string; userId: string } }
  | { type: 'ADD_ADVERTISEMENT'; payload: Advertisement }
  | { type: 'UPDATE_ADVERTISEMENT'; payload: Advertisement }
  | { type: 'DELETE_ADVERTISEMENT'; payload: string }
  | { type: 'INCREMENT_AD_CLICKS'; payload: string }
  | { type: 'INCREMENT_AD_IMPRESSIONS'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: NotificationPopup }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'ADD_BATCH'; payload: Batch }
  | { type: 'UPDATE_BATCH'; payload: Batch }
  | { type: 'DELETE_BATCH'; payload: string }
  | { type: 'LOGOUT' };

const initialState: AppState = {
  currentPage: 'auth',
  user: null,
  userRole: null,
  userSkills: null,
  roadmaps: {},
  projects: [],
  currentSkill: null,
  currentStage: null,
  streak: 0,
  totalXP: 0,
  tenants: [],
  courseTemplates: [],
  tenantCourses: [],
  announcements: [],
  advertisements: [],
  notifications: [],
  batches: [],
};

// Mock multi-tenant data
const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'University of Technology',
    domain: 'utech.edu',
    plan: 'pro',
    activeStudents: 1250,
    maxStudents: 2000,
    createdAt: '2024-01-15T00:00:00Z',
    isActive: true,
  },
  {
    id: 'tenant-2',
    name: 'DataCorp Training',
    domain: 'datacorp.com',
    plan: 'enterprise',
    activeStudents: 850,
    maxStudents: 5000,
    createdAt: '2024-02-01T00:00:00Z',
    isActive: true,
  },
  {
    id: 'tenant-3',
    name: 'Tech Skills Academy',
    domain: 'techskills.org',
    plan: 'starter',
    activeStudents: 120,
    maxStudents: 500,
    createdAt: '2024-03-10T00:00:00Z',
    isActive: true,
  },
];

const mockCourseTemplates: CourseTemplate[] = [
  {
    id: 'template-sql',
    title: 'SQL Mastery Program',
    description: 'Complete SQL learning path from basics to advanced',
    category: 'Data Analysis',
    stages: [
      {
        id: 'sql-basics',
        title: 'SQL Basics',
        description: 'Learn fundamental SQL concepts and syntax',
        concepts: [
          { 
            id: 'sql-1', 
            title: 'Introduction to Databases', 
            type: 'video', 
            duration: '15 min', 
            isCompleted: false,
            order: 0,
            content: {
              video: {
                id: 'video-sql-1',
                title: 'Introduction to Databases',
                youtubeId: 'HXV3zeQKqGY',
                youtubeUrl: 'https://www.youtube.com/watch?v=HXV3zeQKqGY',
                duration: '15 min',
                isWatched: false,
                description: 'Learn the fundamentals of databases and SQL'
              }
            },
            aiPrompt: {
              id: 'ai-sql-1',
              systemPrompt: 'You are an expert SQL instructor. Help students understand database fundamentals.',
              context: 'This is an introductory lesson about databases.',
              examples: [],
              temperature: 0.7,
              maxTokens: 1000
            }
          },
          { 
            id: 'sql-2', 
            title: 'SQL Syntax Overview', 
            type: 'article', 
            duration: '10 min', 
            isCompleted: false,
            order: 1,
            content: {
              article: {
                id: 'article-sql-2',
                title: 'SQL Syntax Overview',
                summary: 'Learn the basic SQL syntax and structure',
                content: 'SQL (Structured Query Language) is a programming language...',
                readTime: '10 min',
                isRead: false
              }
            }
          },
          { 
            id: 'sql-3', 
            title: 'Basic Queries Quiz', 
            type: 'quiz', 
            duration: '5 min', 
            isCompleted: false,
            order: 2
          },
        ],
        isCompleted: false,
        progress: 0,
        learningObjectives: ['Understand database structure', 'Learn SQL basics'],
        prerequisites: [],
        estimatedDuration: '2 hours',
        difficulty: 'beginner',
        order: 0
      }
    ],
    isGlobal: true,
    createdBy: 'platform-owner',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
    version: 1,
    tags: ['SQL', 'Database', 'Beginner'],
    difficulty: 'beginner',
    estimatedDuration: '4-6 weeks',
    learningOutcomes: ['Write complex SQL queries', 'Understand database design', 'Optimize query performance']
  },
  {
    id: 'template-python',
    title: 'Python for Data Science',
    description: 'Learn Python programming with focus on data analysis',
    category: 'Programming',
    stages: [],
    isGlobal: true,
    createdBy: 'platform-owner',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
    version: 1,
    tags: ['Python', 'Data Science', 'Programming'],
    difficulty: 'intermediate',
    estimatedDuration: '6-8 weeks',
    learningOutcomes: ['Master Python syntax', 'Use pandas for data analysis', 'Create data visualizations']
  },
];

const mockAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New AI Features Released!',
    content: 'We have added new AI-powered learning assistance to help you learn faster.',
    type: 'success',
    targetAudience: 'all',
    createdAt: '2024-08-20T00:00:00Z',
    isActive: true,
    createdBy: 'platform-owner',
    priority: 'medium',
    readBy: []
  },
  {
    id: 'ann-2',
    title: 'Scheduled Maintenance',
    content: 'Platform will undergo maintenance on August 25th from 2-4 AM EST.',
    type: 'warning',
    targetAudience: 'all',
    createdAt: '2024-08-22T00:00:00Z',
    isActive: true,
    createdBy: 'platform-owner',
    priority: 'high',
    readBy: []
  },
];

const mockAdvertisements: Advertisement[] = [
  {
    id: 'ad-1',
    title: 'Master Data Science with Coursera',
    description: 'Get 30% off on all Data Science courses. Limited time offer!',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
    clickUrl: 'https://www.coursera.org',
    type: 'banner',
    placement: 'dashboard',
    targetAudience: 'students',
    isActive: true,
    startDate: '2024-08-01T00:00:00Z',
    endDate: '2024-09-01T00:00:00Z',
    clickCount: 45,
    impressionCount: 1200,
    createdBy: 'platform-owner',
    createdAt: '2024-08-01T00:00:00Z',
    priority: 1
  },
  {
    id: 'ad-2',
    title: 'Join our SQL Bootcamp',
    description: 'Intensive 4-week SQL bootcamp starting next month. Register now!',
    type: 'sidebar',
    placement: 'lesson',
    targetAudience: 'students',
    isActive: true,
    startDate: '2024-08-10T00:00:00Z',
    endDate: '2024-10-01T00:00:00Z',
    clickCount: 23,
    impressionCount: 680,
    createdBy: 'platform-owner',
    createdAt: '2024-08-10T00:00:00Z',
    priority: 2
  },
];

const mockBatches: Batch[] = [
  {
    id: 'batch-1',
    name: 'Data Science Batch 2024A',
    tenantId: 'tenant-1',
    studentIds: ['student-1', 'student-2', 'student-3'],
    courseId: 'template-sql',
    startDate: '2024-08-01T00:00:00Z',
    endDate: '2024-12-01T00:00:00Z',
    isActive: true
  },
  {
    id: 'batch-2',
    name: 'Web Development Cohort',
    tenantId: 'tenant-2',
    studentIds: ['student-4', 'student-5'],
    courseId: 'template-python',
    startDate: '2024-09-01T00:00:00Z',
    isActive: true
  },
];

// Mock data for demonstration
const mockRoadmaps: Record<string, RoadmapStage[]> = {
  'sql': [
    {
      id: 'sql-basics',
      title: 'SQL Basics',
      description: 'Learn fundamental SQL concepts and syntax',
      concepts: [
        { id: 'sql-1', title: 'Introduction to Databases', type: 'video', duration: '15 min', isCompleted: false },
        { id: 'sql-2', title: 'SQL Syntax Overview', type: 'article', duration: '10 min', isCompleted: false },
        { id: 'sql-3', title: 'Basic Queries Quiz', type: 'quiz', duration: '5 min', isCompleted: false },
      ],
      isCompleted: false,
      progress: 0,
    },
    {
      id: 'filtering-sorting',
      title: 'Filtering & Sorting',
      description: 'Master WHERE clauses and ORDER BY statements',
      concepts: [
        { id: 'filter-1', title: 'WHERE Clause Deep Dive', type: 'video', duration: '20 min', isCompleted: false },
        { id: 'filter-2', title: 'Sorting Data', type: 'video', duration: '15 min', isCompleted: false },
        { id: 'filter-3', title: 'Filtering Case Study', type: 'case-study', duration: '25 min', isCompleted: false },
      ],
      isCompleted: false,
      progress: 0,
    },
    {
      id: 'aggregations',
      title: 'Aggregations',
      description: 'Learn COUNT, SUM, AVG, GROUP BY and HAVING',
      concepts: [
        { id: 'agg-1', title: 'Aggregate Functions', type: 'video', duration: '18 min', isCompleted: false },
        { id: 'agg-2', title: 'GROUP BY Fundamentals', type: 'article', duration: '12 min', isCompleted: false },
        { id: 'agg-3', title: 'Aggregation Quiz', type: 'quiz', duration: '8 min', isCompleted: false },
      ],
      isCompleted: false,
      progress: 0,
    },
    {
      id: 'joins-subqueries',
      title: 'Joins & Sub-queries',
      description: 'Connect tables and write complex queries',
      concepts: [
        { id: 'join-1', title: 'Inner vs Outer Joins', type: 'video', duration: '22 min', isCompleted: false },
        { id: 'join-2', title: 'Subquery Patterns', type: 'article', duration: '15 min', isCompleted: false },
        { id: 'join-3', title: 'Complex Query Case Study', type: 'case-study', duration: '30 min', isCompleted: false },
      ],
      isCompleted: false,
      progress: 0,
    },
    {
      id: 'optimization',
      title: 'Optimization Basics',
      description: 'Write efficient and performant SQL queries',
      concepts: [
        { id: 'opt-1', title: 'Query Performance', type: 'video', duration: '25 min', isCompleted: false },
        { id: 'opt-2', title: 'Indexing Strategies', type: 'article', duration: '18 min', isCompleted: false },
        { id: 'opt-3', title: 'Optimization Quiz', type: 'quiz', duration: '10 min', isCompleted: false },
      ],
      isCompleted: false,
      progress: 0,
    },
  ],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_USER_ROLE':
      return { ...state, userRole: action.payload };
    case 'SET_USER_SKILLS':
      return { 
        ...state, 
        userSkills: action.payload,
        roadmaps: action.payload.skills.reduce((acc, skill) => {
          acc[skill.toLowerCase()] = mockRoadmaps[skill.toLowerCase()] || [];
          return acc;
        }, {} as Record<string, RoadmapStage[]>)
      };
    case 'SET_CURRENT_SKILL':
      return { ...state, currentSkill: action.payload };
    case 'SET_CURRENT_STAGE':
      return { ...state, currentStage: action.payload };
    case 'UPDATE_PROGRESS':
      return {
        ...state,
        roadmaps: {
          ...state.roadmaps,
          [action.payload.skillId]: state.roadmaps[action.payload.skillId]?.map(stage =>
            stage.id === action.payload.stageId
              ? { ...stage, progress: action.payload.progress }
              : stage
          ) || []
        }
      };
    case 'COMPLETE_STAGE':
      return {
        ...state,
        roadmaps: {
          ...state.roadmaps,
          [action.payload.skillId]: state.roadmaps[action.payload.skillId]?.map(stage =>
            stage.id === action.payload.stageId
              ? { ...stage, isCompleted: true, progress: 100 }
              : stage
          ) || []
        },
        streak: state.streak + 1,
        totalXP: state.totalXP + 100,
      };
    case 'SUBMIT_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload]
      };
    case 'UPDATE_STREAK':
      return { ...state, streak: action.payload };
    case 'ADD_TENANT':
      return {
        ...state,
        tenants: [...state.tenants, action.payload]
      };
    case 'UPDATE_TENANT':
      return {
        ...state,
        tenants: state.tenants.map(t => 
          t.id === action.payload.id ? action.payload : t
        )
      };
    case 'DELETE_TENANT':
      return {
        ...state,
        tenants: state.tenants.filter(t => t.id !== action.payload)
      };
    case 'ADD_COURSE_TEMPLATE':
      return {
        ...state,
        courseTemplates: [...state.courseTemplates, action.payload]
      };
    case 'UPDATE_COURSE_TEMPLATE':
      const updatedTemplate = action.payload;
      const updatedTemplates = state.courseTemplates.map(ct => 
        ct.id === updatedTemplate.id ? updatedTemplate : ct
      );
      
      // Update student roadmaps if they're using this template
      const updatedRoadmaps = { ...state.roadmaps };
      
      // Find skills that might be affected by this template update
      Object.keys(updatedRoadmaps).forEach(skillKey => {
        // Check if this skill uses stages from the updated template
        const templateStage = updatedTemplate.stages.find(stage => 
          stage.title.toLowerCase().includes(skillKey) || 
          skillKey.includes(updatedTemplate.title.toLowerCase().substring(0, 3))
        );
        
        if (templateStage && updatedTemplate.isGlobal) {
          // Update the roadmap with new template data while preserving student progress
          updatedRoadmaps[skillKey] = updatedTemplate.stages.map(stage => ({
            ...stage,
            // Preserve existing progress if stage exists
            ...updatedRoadmaps[skillKey]?.find(existingStage => existingStage.id === stage.id),
            concepts: stage.concepts.map(concept => ({
              ...concept,
              // Preserve completion status
              ...updatedRoadmaps[skillKey]
                ?.find(existingStage => existingStage.id === stage.id)
                ?.concepts.find(existingConcept => existingConcept.id === concept.id)
            }))
          }));
        }
      });
      
      return {
        ...state,
        courseTemplates: updatedTemplates,
        roadmaps: updatedRoadmaps
      };
    case 'DELETE_COURSE_TEMPLATE':
      return {
        ...state,
        courseTemplates: state.courseTemplates.filter(ct => ct.id !== action.payload)
      };
    case 'ADD_TENANT_COURSE':
      return {
        ...state,
        tenantCourses: [...state.tenantCourses, action.payload]
      };
    case 'UPDATE_TENANT_COURSE':
      return {
        ...state,
        tenantCourses: state.tenantCourses.map(tc => 
          tc.id === action.payload.id ? action.payload : tc
        )
      };
    case 'ADD_ANNOUNCEMENT':
      return {
        ...state,
        announcements: [...state.announcements, action.payload]
      };
    case 'UPDATE_ANNOUNCEMENT':
      return {
        ...state,
        announcements: state.announcements.map(a => 
          a.id === action.payload.id ? action.payload : a
        )
      };
    case 'DELETE_ANNOUNCEMENT':
      return {
        ...state,
        announcements: state.announcements.filter(a => a.id !== action.payload)
      };
    case 'MARK_ANNOUNCEMENT_READ':
      return {
        ...state,
        announcements: state.announcements.map(a => 
          a.id === action.payload.announcementId 
            ? { ...a, readBy: [...a.readBy, action.payload.userId] } 
            : a
        )
      };
    case 'ADD_ADVERTISEMENT':
      return {
        ...state,
        advertisements: [...state.advertisements, action.payload]
      };
    case 'UPDATE_ADVERTISEMENT':
      return {
        ...state,
        advertisements: state.advertisements.map(ad => 
          ad.id === action.payload.id ? action.payload : ad
        )
      };
    case 'DELETE_ADVERTISEMENT':
      return {
        ...state,
        advertisements: state.advertisements.filter(ad => ad.id !== action.payload)
      };
    case 'INCREMENT_AD_CLICKS':
      return {
        ...state,
        advertisements: state.advertisements.map(ad => 
          ad.id === action.payload ? { ...ad, clickCount: ad.clickCount + 1 } : ad
        )
      };
    case 'INCREMENT_AD_IMPRESSIONS':
      return {
        ...state,
        advertisements: state.advertisements.map(ad => 
          ad.id === action.payload ? { ...ad, impressionCount: ad.impressionCount + 1 } : ad
        )
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload]
      };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => 
          n.id === action.payload ? { ...n, isRead: true } : n
        )
      };
    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: []
      };
    case 'ADD_BATCH':
      return {
        ...state,
        batches: [...state.batches, action.payload]
      };
    case 'UPDATE_BATCH':
      return {
        ...state,
        batches: state.batches.map(b => 
          b.id === action.payload.id ? action.payload : b
        )
      };
    case 'DELETE_BATCH':
      return {
        ...state,
        batches: state.batches.filter(b => b.id !== action.payload)
      };
    case 'LOGOUT':
      return { ...initialState };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, {
    ...initialState,
    tenants: mockTenants,
    courseTemplates: mockCourseTemplates,
    announcements: mockAnnouncements,
    advertisements: mockAdvertisements,
    batches: mockBatches,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('al-lms-user');
    const savedRole = localStorage.getItem('al-lms-role');
    const savedSkills = localStorage.getItem('al-lms-skills');
    
    if (savedUser) {
      const user = JSON.parse(savedUser);
      dispatch({ type: 'SET_USER', payload: user });
      
      if (savedRole) {
        const role = JSON.parse(savedRole);
        dispatch({ type: 'SET_USER_ROLE', payload: role });
        
        // Route based on role
        if (role.role === 'PlatformOwner') {
          dispatch({ type: 'SET_PAGE', payload: 'owner-dashboard' });
        } else if (role.role === 'TenantAdmin') {
          dispatch({ type: 'SET_PAGE', payload: 'tenant-dashboard' });
        } else {
          if (savedSkills) {
            const skills = JSON.parse(savedSkills);
            dispatch({ type: 'SET_USER_SKILLS', payload: skills });
            dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
          } else if (user.hasSkills) {
            dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
          } else {
            dispatch({ type: 'SET_PAGE', payload: 'select-path' });
          }
        }
      }
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('al-lms-user', JSON.stringify(state.user));
    }
    if (state.userRole) {
      localStorage.setItem('al-lms-role', JSON.stringify(state.userRole));
    }
    if (state.userSkills) {
      localStorage.setItem('al-lms-skills', JSON.stringify(state.userSkills));
    }
  }, [state.user, state.userRole, state.userSkills]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

// Supabase integration hooks (to be implemented)
export function useSupabaseAuth() {
  // TODO: Implement Supabase auth
  // const { auth } = useSupabaseClient();
  // return { signIn, signOut, user };
}

export function useSupabaseRoadmaps() {
  // TODO: Implement Supabase roadmap data
  // const { data, error } = useSupabaseQuery('roadmaps');
  // return { roadmaps: data, loading, error };
}

export function useSupabaseProjects() {
  // TODO: Implement Supabase project submissions
  // const { mutate } = useSupabaseMutation('project_submissions');
  // return { submitProject: mutate };
}