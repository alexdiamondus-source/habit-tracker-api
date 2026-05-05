const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function todayUtcDateOnly(): string {
  return formatUtcDateOnly(new Date());
}

export function formatUtcDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// Date-only math is kept in UTC to avoid local timezone shifts around midnight.
export function addDaysUtc(dateOnly: string, days: number): string {
  const [year, month, day] = parseDateOnly(dateOnly);
  const date = new Date(Date.UTC(year, month - 1, day));

  date.setUTCDate(date.getUTCDate() + days);

  return formatUtcDateOnly(date);
}

export function parseDateOnly(dateOnly: string): [number, number, number] {
  const match = DATE_ONLY_PATTERN.exec(dateOnly);

  if (!match) {
    throw new Error(`Invalid date-only value: ${dateOnly}`);
  }

  const [, year, month, day] = match;

  return [Number(year), Number(month), Number(day)];
}
