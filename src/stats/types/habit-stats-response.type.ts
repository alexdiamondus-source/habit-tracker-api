// Aggregated stats returned by the stats endpoints; derived values are never stored directly.
export interface HabitStatsResponse {
  habitId: number;
  name: string;
  archived: boolean;
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
}
