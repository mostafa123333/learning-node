export type TopicStatus = 'not_started' | 'learning' | 'needs_review' | 'done';

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface Topic {
  id: string;
  weekNumber: number; // 1-22 for core weeks, 0 for foundation (1-8), -1 for optional interview prep
  name: string;
  lessonRef: string; // e.g. "درس 9" or "دروس 33–39"
  durationLabel?: string; // e.g. "56m"
  resourceLabel: string;
  resourceUrl: string | null;
  status: TopicStatus;
  outcomes: ChecklistItem[];
  taskChecklist: ChecklistItem[];
  notes: string;
  reviewCount: number;
  lastReviewedAt: string | null;
  nextReviewAt: string | null;
}

export interface MilestoneProject {
  title: string;
  requirements: string[];
}

export interface Week {
  number: number; // 1-30
  title: string;
  hours: number;
  videoSummary?: string;
  task: string;
  topics: Topic[];
  project?: MilestoneProject;
}

export interface PortfolioChecklistItem {
  id: string;
  title: string;
  description: string;
  checked: boolean;
}

export interface UserState {
  hoursPerWeek: number;
  startDate: string;
  studyDates: string[];
  lastActiveDate: string;
}

export interface AppState {
  schemaVersion: number;
  foundationTopics: Topic[]; // Lessons 1-8 pre-marked done
  weeks: Week[]; // 22 core weeks
  interviewTopics: Topic[]; // Lessons 22-32 optional interview prep
  portfolioChecklist: PortfolioChecklistItem[];
  user: UserState;
}

export type ActiveTab =
  | 'dashboard'
  | 'week'
  | 'topic'
  | 'review'
  | 'projects'
  | 'interview'
  | 'settings';

export type ToastVariant = 'info' | 'success' | 'streak' | 'welcome';

export interface ToastMessage {
  id: string;
  message: string;
  variant: ToastVariant;
}
