import { calculateStreakMetrics } from './streak.util';

describe('calculateStreakMetrics', () => {
  // These tests pin the assignment's interpretation of current streaks and gaps.
  it('returns zeroes when there are no check-ins', () => {
    expect(calculateStreakMetrics([], '2026-05-05')).toEqual({
      currentStreak: 0,
      longestStreak: 0,
      totalCheckIns: 0,
    });
  });

  it('counts a current streak ending today', () => {
    expect(
      calculateStreakMetrics(['2026-05-03', '2026-05-04', '2026-05-05'], '2026-05-05'),
    ).toEqual({
      currentStreak: 3,
      longestStreak: 3,
      totalCheckIns: 3,
    });
  });

  it('returns current streak zero when today is missing', () => {
    expect(
      calculateStreakMetrics(['2026-05-02', '2026-05-03', '2026-05-04'], '2026-05-05'),
    ).toEqual({
      currentStreak: 0,
      longestStreak: 3,
      totalCheckIns: 3,
    });
  });

  it('finds the longest historical streak across gaps', () => {
    expect(
      calculateStreakMetrics(
        ['2026-04-28', '2026-04-29', '2026-05-01', '2026-05-03', '2026-05-04', '2026-05-05'],
        '2026-05-05',
      ),
    ).toEqual({
      currentStreak: 3,
      longestStreak: 3,
      totalCheckIns: 6,
    });
  });

  it('deduplicates duplicate dates before calculating metrics', () => {
    expect(
      calculateStreakMetrics(['2026-05-04', '2026-05-04', '2026-05-05'], '2026-05-05'),
    ).toEqual({
      currentStreak: 2,
      longestStreak: 2,
      totalCheckIns: 2,
    });
  });
});
