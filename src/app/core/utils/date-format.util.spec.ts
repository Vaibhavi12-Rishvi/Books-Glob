import { formatCalendarDate, formatAppDate, toUtcDate } from './date-format.util';

describe('formatAppDate', () => {
  it('formats a date-time as "dd MMM yyyy, HH:mm UTC" by default', () => {
    expect(formatAppDate('2026-09-29T06:01:45Z')).toBe('29 Sep 2026, 06:01 UTC');
  });

  it('supports date, time and seconds variants', () => {
    const iso = '2026-09-29T06:01:45Z';
    expect(formatAppDate(iso, 'date')).toBe('29 Sep 2026');
    expect(formatAppDate(iso, 'time')).toBe('06:01 UTC');
    expect(formatAppDate(iso, 'datetimeSeconds')).toBe('29 Sep 2026, 06:01:45 UTC');
  });

  it('renders in UTC regardless of the offset the value carries', () => {
    expect(formatAppDate('2026-09-29T00:30:00+02:00')).toBe('28 Sep 2026, 22:30 UTC');
  });

  it('treats an offset-less ISO date-time as UTC', () => {
    expect(formatAppDate('2026-09-29T06:01:00')).toBe('29 Sep 2026, 06:01 UTC');
  });

  it('treats an offset-less "yyyy/MM/dd HH:mm:ss" value (login lastLoginOn) as UTC', () => {
    expect(formatAppDate('2026/10/13 07:46:12')).toBe('13 Oct 2026, 07:46 UTC');
    expect(formatAppDate('2026/10/13', 'date')).toBe('13 Oct 2026');
  });

  it('returns the fallback for empty or invalid input', () => {
    expect(formatAppDate(null)).toBe('—');
    expect(formatAppDate('')).toBe('—');
    expect(formatAppDate('not a date', 'date', '')).toBe('');
  });

  it('accepts Date objects and epoch numbers', () => {
    const d = new Date(Date.UTC(2026, 8, 29, 6, 1));
    expect(formatAppDate(d)).toBe('29 Sep 2026, 06:01 UTC');
    expect(formatAppDate(d.getTime(), 'date')).toBe('29 Sep 2026');
    expect(toUtcDate(d)).toBe(d);
  });
});

describe('formatCalendarDate', () => {
  it('formats a local calendar date as "dd MMM yyyy"', () => {
    expect(formatCalendarDate(new Date(2026, 8, 29))).toBe('29 Sep 2026');
  });

  it('returns the fallback for empty input', () => {
    expect(formatCalendarDate(null)).toBe('—');
  });
});
