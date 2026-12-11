export type TopicStatus = 'not_started' | 'learning' | 'needs_review' | 'done';

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface Topic {
  id: string;
  weekNumber: number;
  name: string;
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
  number: number;
  hours: number;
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
  weeks: Week[];
  portfolioChecklist: PortfolioChecklistItem[];
  user: UserState;
}

export type ActiveTab =
  | 'dashboard'
  | 'week'
  | 'topic'
  | 'review'
  | 'projects'
  | 'settings';

export type ToastVariant = 'info' | 'success' | 'streak' | 'welcome';

export interface ToastMessage {
  id: string;
  message: string;
  variant: ToastVariant;
}
