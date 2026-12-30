import { AppDateFormat, AppDateInput } from '../../models/date-format.model';

/**
 * One date/time format for the whole app, always rendered in UTC:
 *
 *   datetime        → 29 Sep 2026, 06:01 UTC
 *   datetimeSeconds → 29 Sep 2026, 06:01:45 UTC
 *   date            → 29 Sep 2026
 *   time            → 06:01 UTC
 *   localDatetime   → 29 Sep 2026, 11:31 IST  (viewer's own time zone)
 *   localTime       → 11:31 IST               (viewer's own time zone)
 *
 * API timestamps are UTC. Some arrive without an offset
 * ("2026-09-29T06:01:00"), which `new Date()` would read as local time and
 * then shift when shown in UTC — so an offset-less string is treated as
 * UTC here. That includes the "2026/09/29 06:01:00" shape (slashes, space
 * separator) that login's lastLoginOn uses.
 */
// Split in two to keep each pattern readable: the date with an optional
// trailing time, then the time itself checked separately.
const DATE_WITHOUT_OFFSET = /^(\d{4})[-/](\d{2})[-/](\d{2})(?:[T ](.+))?$/;
const TIME_WITHOUT_OFFSET = /^\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/;

/** Rebuilds an offset-less "yyyy-mm-dd[ hh:mm[:ss[.fff]]]" value as UTC ISO;
 *  anything else is returned unchanged. */
function offsetlessToIso(raw: string): string {
  const m = DATE_WITHOUT_OFFSET.exec(raw);
  if (!m) return raw;
  const [, year, month, day, time] = m;
  const date = `${year}-${month}-${day}`;
  if (time === undefined) return date;
  return TIME_WITHOUT_OFFSET.test(time) ? `${date}T${time}Z` : raw;
}

// Built by hand rather than with Intl: newer ICU data renders en-GB
// September as "Sept", which would break the fixed "dd MMM yyyy" shape.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (n: number): string => String(n).padStart(2, '0');

function utcDatePart(d: Date): string {
  return `${pad(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function utcTimePart(d: Date, seconds = false): string {
  const hm = `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
  return seconds ? `${hm}:${pad(d.getUTCSeconds())}` : hm;
}

/**
 * Same "29 Sep 2026" shape as formatAppDate(…, 'date'), but in the viewer's
 * local time — for dates the user picked on a calendar (range filters),
 * which are local midnights and would show as the previous day in UTC.
 */
export function formatCalendarDate(value: AppDateInput, fallback = '—'): string {
  if (value === null || value === undefined || value === '') return fallback;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

/** Short zone name for the viewer's time zone at `date`, e.g. "IST", "BST". */
function localZoneName(date: Date): string {
  try {
    return (
      new Intl.DateTimeFormat('en-IN', { timeZoneName: 'short' })
        .formatToParts(date)
        .find((p) => p.type === 'timeZoneName')?.value ?? ''
    );
  } catch {
    return '';
  }
}

/**
 * Same "29 Sep 2026, 11:31" shape as formatAppDate's 'datetime', but in the
 * viewer's own time zone with its short name (e.g. "IST") — for timestamps
 * people act on locally, such as when the next sync runs.
 */
function formatLocalDateTime(date: Date): string {
  return [`${formatCalendarDate(date)},`, formatLocalTime(date)].join(' ');
}

function formatLocalTime(date: Date): string {
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return [time, localZoneName(date)].filter(Boolean).join(' ');
}

export function toUtcDate(value: AppDateInput): Date | null {
  if (value === null || value === undefined || value === '') return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'number') return new Date(value);
  const raw = value.trim();
  if (!raw) return null;
  // Rebuild offset-less values as ISO so they parse as UTC. Date-only ISO is
  // already UTC, but the slash form ("2026/09/29") would parse as local.
  const date = new Date(offsetlessToIso(raw));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatAppDate(
  value: AppDateInput,
  format: AppDateFormat = 'datetime',
  fallback = '—',
): string {
  const date = toUtcDate(value);
  if (!date) return fallback;
  switch (format) {
    case 'date':
      return utcDatePart(date);
    case 'time':
      return `${utcTimePart(date)} UTC`;
    case 'localDatetime':
      return formatLocalDateTime(date);
    case 'localTime':
      return formatLocalTime(date);
    case 'datetimeSeconds':
      return `${utcDatePart(date)}, ${utcTimePart(date, true)} UTC`;
    default:
      return `${utcDatePart(date)}, ${utcTimePart(date)} UTC`;
  }
}
