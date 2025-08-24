export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  hasSkills: boolean;
  createdAt: string;
}

export interface UserSkills {
  careerGoal: string;
  skills: string[];
  currentLevel: 'beginner' | 'intermediate' | 'pro';
  preferredLanguage: 'english' | 'telugu' | 'hindi' | 'tamil';
  completedAt: string;
}

export interface RoadmapStage {
  id: string;
  title: string;
  description: string;
  concepts: Concept[];
  isCompleted: boolean;
  progress: number;
  learningObjectives: string[];
  prerequisites: string[];
  estimatedDuration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  order: number;
}

export interface Concept {
  id: string;
  title: string;
  type: 'video' | 'article' | 'quiz' | 'case-study';
  duration: string;
  isCompleted: boolean;
  content?: {
    video?: VideoContent;
    article?: ArticleContent;
    quiz?: QuizContent;
    caseStudy?: CaseStudyContent;
  };
  aiPrompt?: AIPromptConfig;
  order: number;
}

export interface VideoContent {
  id: string;
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  duration: string;
  isWatched: boolean;
  description?: string;
}

export interface ArticleContent {
  id: string;
  title: string;
  summary: string;
  content: string;
  externalUrl?: string;
  readTime: string;
  isRead: boolean;
  author?: string;
}

export interface QuizContent {
  id: string;
  questions: QuizQuestion[];
  passingScore: number;
  timeLimit?: number;
  instructions?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface CaseStudyContent {
  id: string;
  title: string;
  scenario: string;
  context: string;
  questions: string[];
  solution: string;
  learningObjectives: string[];
  isCompleted: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface AIPromptConfig {
  id: string;
  systemPrompt: string;
  context: string;
  examples: string[];
  temperature: number;
  maxTokens: number;
}

export interface ProjectSubmission {
  id: string;
  userId: string;
  skillId: string;
  title: string;
  description: string;
  files: File[];
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  feedback?: string;
}

// Multi-tenant types
export interface Tenant {
  id: string;
  name: string;
  domain: string;
  plan: 'starter' | 'pro' | 'enterprise';
  activeStudents: number;
  maxStudents: number;
  createdAt: string;
  isActive: boolean;
}

export interface UserRole {
  role: 'PlatformOwner' | 'TenantAdmin' | 'Student';
  tenantId?: string; // For TenantAdmin and Student
  permissions: string[];
}

export interface CourseTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  stages: RoadmapStage[];
  isGlobal: boolean; // Available to all tenants
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  version: number;
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  learningOutcomes: string[];
}

export interface TenantCourse {
  id: string;
  tenantId: string;
  templateId: string;
  customizations?: {
    title?: string;
    description?: string;
    additionalContent?: any;
  };
  isActive: boolean;
  enrolledStudents: string[];
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
  targetAudience: 'all' | 'students' | 'admins' | 'batch';
  tenantId?: string;
  batchId?: string;
  createdAt: string;
  isActive: boolean;
  createdBy: string;
  priority: 'low' | 'medium' | 'high';
  expiresAt?: string;
  readBy: string[]; // Array of user IDs who have read the announcement
}

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  clickUrl?: string;
  type: 'banner' | 'popup' | 'sidebar' | 'inline';
  placement: 'dashboard' | 'lesson' | 'roadmap' | 'global';
  targetAudience: 'all' | 'students' | 'specific-batch';
  tenantId?: string;
  batchId?: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  clickCount: number;
  impressionCount: number;
  createdBy: string;
  createdAt: string;
  priority: number; // Higher number = higher priority
}

export interface NotificationPopup {
  id: string;
  type: 'announcement' | 'system' | 'achievement';
  title: string;
  message: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  showTime: number; // Duration in milliseconds
  isRead: boolean;
  createdAt: string;
  targetUserId?: string;
  actionButton?: {
    text: string;
    action: () => void;
  };
}

export interface Batch {
  id: string;
  name: string;
  tenantId: string;
  studentIds: string[];
  courseId: string;
  startDate: string;
  endDate?: string;
  isActive: boolean;
}

export type Page = 'auth' | 'select-path' | 'loading' | 'dashboard' | 'roadmap' | 'lesson' | 'profile' | 'owner-dashboard' | 'tenant-dashboard' | 'course-management' | 'tenant-management';