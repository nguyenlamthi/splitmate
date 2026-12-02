import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate.ts';

describe('formatDate', () => {
  it('formats single-digit day and month with leading zeros as dd/mm/yyyy', () => {
    const localDate = new Date(2026, 2, 5, 14, 30, 0).toISOString();
    expect(formatDate(localDate)).toBe('05/03/2026');
  });

  it('formats double-digit day and month as dd/mm/yyyy', () => {
    const localDate = new Date(2026, 11, 25, 9, 0, 0).toISOString();
    expect(formatDate(localDate)).toBe('25/12/2026');
  });

  it('returns fallback placeholder for invalid date string', () => {
    expect(formatDate('not-a-date')).toBe('--/--/----');
  });
});
