import {
  INITIAL_FOUNDATION_TOPICS,
  INITIAL_INTERVIEW_TOPICS,
  INITIAL_PORTFOLIO_CHECKLIST,
  INITIAL_WEEKS,
} from '../data/roadmapSeed';
import type { AppState } from '../types/roadmap';
import { getLocalDateKey } from './dateUtils';

export const STORAGE_KEY = 'v2_course_roadmap';
export const SCHEMA_VERSION = 2;

export function createInitialState(): AppState {
  const today = getLocalDateKey();
  return {
    schemaVersion: SCHEMA_VERSION,
    foundationTopics: structuredClone(INITIAL_FOUNDATION_TOPICS),
    weeks: structuredClone(INITIAL_WEEKS),
    interviewTopics: structuredClone(INITIAL_INTERVIEW_TOPICS),
    portfolioChecklist: structuredClone(INITIAL_PORTFOLIO_CHECKLIST),
    user: {
      hoursPerWeek: 6,
      startDate: today,
      studyDates: [],
      lastActiveDate: today,
    },
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return validateAndNormalizeState(parsed);
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function validateAndNormalizeState(parsed: Partial<AppState>): AppState {
  const fallback = createInitialState();
  if (!parsed || typeof parsed !== 'object') {
    return fallback;
  }

  if (
    parsed.schemaVersion !== SCHEMA_VERSION ||
    !Array.isArray(parsed.weeks) ||
    parsed.weeks.length !== INITIAL_WEEKS.length
  ) {
    return fallback;
  }

  const foundationTopics = Array.isArray(parsed.foundationTopics)
    ? parsed.foundationTopics
    : fallback.foundationTopics;

  const interviewTopics = Array.isArray(parsed.interviewTopics)
    ? parsed.interviewTopics
    : fallback.interviewTopics;

  const portfolioChecklist = Array.isArray(parsed.portfolioChecklist)
    ? parsed.portfolioChecklist
    : fallback.portfolioChecklist;

  const user =
    parsed.user && typeof parsed.user === 'object'
      ? {
          hoursPerWeek:
            typeof parsed.user.hoursPerWeek === 'number' &&
            parsed.user.hoursPerWeek >= 1 &&
            parsed.user.hoursPerWeek <= 40
              ? parsed.user.hoursPerWeek
              : 6,
          startDate:
            typeof parsed.user.startDate === 'string'
              ? parsed.user.startDate
              : fallback.user.startDate,
          studyDates: Array.isArray(parsed.user.studyDates)
            ? parsed.user.studyDates.filter((d): d is string => typeof d === 'string')
            : [],
          lastActiveDate:
            typeof parsed.user.lastActiveDate === 'string'
              ? parsed.user.lastActiveDate
              : fallback.user.lastActiveDate,
        }
      : fallback.user;

  return {
    schemaVersion: SCHEMA_VERSION,
    foundationTopics,
    weeks: parsed.weeks,
    interviewTopics,
    portfolioChecklist,
    user,
  };
}

export function exportStateAsJson(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `nodejs-course-backup-${getLocalDateKey()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}
