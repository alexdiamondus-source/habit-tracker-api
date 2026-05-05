import { addDaysUtc, todayUtcDateOnly } from './date.util';

export interface StreakMetrics {
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
}

export function calculateStreakMetrics(
  checkInDates: string[],
  today: string = todayUtcDateOnly(),
): StreakMetrics {
  // The database already enforces unique dates per habit. Keeping the Set here makes
  // the pure function safe to call from tests, seed data, or future imports too.
  const dates = Array.from(new Set(checkInDates)).sort();

  return {
    currentStreak: calculateCurrentStreak(dates, today),
    longestStreak: calculateLongestStreak(dates),
    totalCheckIns: dates.length,
  };
}

function calculateCurrentStreak(sortedDates: string[], today: string): number {
  const dates = new Set(sortedDates);
  let cursor = today;
  let streak = 0;

  // Per the assignment wording, the current streak must end today. A habit checked
  // yesterday but not today has a current streak of zero, not one.
  while (dates.has(cursor)) {
    streak += 1;
    cursor = addDaysUtc(cursor, -1);
  }

  return streak;
}

function calculateLongestStreak(sortedDates: string[]): number {
  const firstDate = sortedDates[0];

  if (firstDate === undefined) {
    return 0;
  }

  let previousDate = firstDate;
  let currentRun = 1;
  let longestRun = 1;

  for (const date of sortedDates.slice(1)) {
    if (addDaysUtc(previousDate, 1) === date) {
      currentRun += 1;
    } else {
      currentRun = 1;
    }

    longestRun = Math.max(longestRun, currentRun);
    previousDate = date;
  }

  return longestRun;
}
