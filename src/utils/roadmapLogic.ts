import type { Topic, Week } from '../types/roadmap';
import { addDaysToLocalDate, diffDays, getLocalDateKey } from './dateUtils';

export const SPACED_REPETITION_INTERVALS = [1, 3, 7, 21, 45] as const;

export function getIntervalForReviewCount(previousReviewCount: number): number {
  const index = Math.min(
    Math.max(0, previousReviewCount),
    SPACED_REPETITION_INTERVALS.length - 1
  );
  return SPACED_REPETITION_INTERVALS[index];
}

export function getNextReviewDate(
  previousReviewCount: number,
  fromDateKey: string = getLocalDateKey()
): string {
  const days = getIntervalForReviewCount(previousReviewCount);
  return addDaysToLocalDate(fromDateKey, days);
}

export function isWeekComplete(week: Week): boolean {
  return week.topics.length > 0 && week.topics.every((t) => t.status === 'done');
}

export const CAPSTONE_GROUPS: Record<number, number[]> = {
  23: [23, 24],
  24: [23, 24],
  25: [25, 26, 27],
  26: [25, 26, 27],
  27: [25, 26, 27],
  28: [28, 29],
  29: [28, 29],
};

export function isCapstoneCompletedForWeek(
  weeks: Week[],
  weekNumber: number
): boolean {
  const group = CAPSTONE_GROUPS[weekNumber];
  if (!group) return false;
  return group.every((num) => {
    const w = weeks.find((item) => item.number === num);
    return Boolean(w && isWeekComplete(w));
  });
}

export function getWeekProgress(week: Week): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = week.topics.length;
  const completed = week.topics.filter((t) => t.status === 'done').length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export type NextActionResult =
  | {
      type: 'review_due';
      topic: Topic;
      overdueDays: number;
    }
  | {
      type: 'learning_step';
      topic: Topic;
      stepLabel: string;
      stepKind: 'outcome' | 'task';
    }
  | {
      type: 'start_topic';
      topic: Topic;
    }
  | {
      type: 'all_done';
    };

export function getNextAction(weeks: Week[], todayKey: string): NextActionResult {
  const allTopics = weeks.flatMap((w) => w.topics);

  // 1) Oldest topic due for spaced-repetition review (nextReviewAt <= today)
  const dueReviews = allTopics
    .filter((t) => t.nextReviewAt !== null && t.nextReviewAt <= todayKey)
    .sort((a, b) => (a.nextReviewAt || '').localeCompare(b.nextReviewAt || ''));

  if (dueReviews.length > 0) {
    const topic = dueReviews[0];
    const overdueDays = Math.max(0, diffDays(topic.nextReviewAt!, todayKey));
    return { type: 'review_due', topic, overdueDays };
  }

  // 2) Active `learning` topic with an unticked outcome or task step
  for (const week of weeks) {
    for (const topic of week.topics) {
      if (topic.status === 'learning') {
        const nextOutcome = topic.outcomes.find((o) => !o.checked);
        if (nextOutcome) {
          return {
            type: 'learning_step',
            topic,
            stepLabel: nextOutcome.label,
            stepKind: 'outcome',
          };
        }
        const nextTask = topic.taskChecklist.find((c) => !c.checked);
        if (nextTask) {
          return {
            type: 'learning_step',
            topic,
            stepLabel: nextTask.label,
            stepKind: 'task',
          };
        }
      }
    }
  }

  // 3) First `not_started` topic in the earliest incomplete week
  for (const week of weeks) {
    if (!isWeekComplete(week)) {
      const nextNotStarted = week.topics.find((t) => t.status === 'not_started');
      if (nextNotStarted) {
        return { type: 'start_topic', topic: nextNotStarted };
      }
    }
  }

  // 4) Fallback if there are any incomplete topics in core weeks
  const anyIncomplete = allTopics.find((t) => t.status !== 'done');
  if (anyIncomplete) {
    return { type: 'start_topic', topic: anyIncomplete };
  }

  return { type: 'all_done' };
}

export function getOverallStats(
  weeks: Week[],
  hoursPerWeek: number,
  todayKey: string
) {
  const totalWeeks = weeks.length;
  const allTopics = weeks.flatMap((w) => w.topics);
  const totalTopics = allTopics.length;
  const completedTopics = allTopics.filter((t) => t.status === 'done').length;
  const progressPercent =
    totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100);

  const firstIncompleteWeek = weeks.find((w) => !isWeekComplete(w));
  const currentWeekNumber = firstIncompleteWeek ? firstIncompleteWeek.number : totalWeeks;

  let remainingHours = 0;
  for (const week of weeks) {
    const total = week.topics.length;
    if (total === 0) continue;
    const remaining = week.topics.filter((t) => t.status !== 'done').length;
    remainingHours += week.hours * (remaining / total);
  }

  const safeHoursPerWeek = Math.max(1, hoursPerWeek);
  const weeksRemaining = remainingHours / safeHoursPerWeek;
  const daysRemaining = Math.ceil(weeksRemaining * 7);
  const estimatedCompletionDate = addDaysToLocalDate(todayKey, daysRemaining);

  return {
    totalWeeks,
    totalTopics,
    completedTopics,
    progressPercent,
    currentWeekNumber,
    remainingHours: Math.round(remainingHours * 10) / 10,
    estimatedCompletionDate,
    allDone: totalTopics > 0 && completedTopics === totalTopics,
  };
}
