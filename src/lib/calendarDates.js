/**
 * Calendar date helpers.
 *
 * Bookings are stored as plain wall-clock text (YYYY-MM-DD and HH:MM) in the
 * clinic's time zone. Days stay as YYYY-MM-DD keys throughout, and all date maths
 * runs in UTC, so a booking cannot move to another date on any device.
 */

const CLINIC_TIME_ZONE = 'Asia/Kolkata';
const DAY_MS = 86400000;

// Bookings have no stored duration; timeline blocks are drawn at this length
export const BLOCK_MINUTES = 60;

const toKey = (ms) => new Date(ms).toISOString().slice(0, 10);

const toMs = (key) => {
  const [year, month, day] = key.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
};

/** Current date and time at the clinic, whatever the device's time zone. */
export function getClinicNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: CLINIC_TIME_ZONE,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value])
  );
  return {
    key: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Returns a YYYY-MM-DD key, or null for free text and impossible dates. */
export function parseDateKey(value) {
  const key = String(value || '').match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (!key) return null;
  const ms = toMs(key);
  return !Number.isNaN(ms) && toKey(ms) === key ? key : null;
}

/** Minutes after midnight, or null when the slot is not a clock time. */
export function parseMinutes(value) {
  const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?$/i);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  if (match[3]) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (match[3].toLowerCase() === 'pm' ? 12 : 0);
  }
  return hour < 24 && minute < 60 ? hour * 60 + minute : null;
}

export const addDays = (key, days) => toKey(toMs(key) + days * DAY_MS);

/** Moves by whole months, keeping the day where possible (31 Jan to 28 Feb). */
export function addMonths(key, months) {
  const [year, month, day] = key.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return toKey(Date.UTC(year, month - 1 + months, Math.min(day, lastDay)));
}

export const getWeekday = (key) => new Date(toMs(key)).getUTCDay();

export const getDayNumber = (key) => Number(key.slice(8));

export const formatDay = (key, options) =>
  new Intl.DateTimeFormat('en-IN', { ...options, timeZone: 'UTC' }).format(toMs(key));

export function getWeekDays(key) {
  const start = addDays(key, -getWeekday(key));
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

/** Sunday-first weeks covering the month that contains key. */
export function getMonthWeeks(key) {
  const month = key.slice(0, 7);
  const weeks = [];
  let start = getWeekDays(`${month}-01`)[0];
  do {
    weeks.push(getWeekDays(start));
    start = addDays(start, 7);
  } while (start.slice(0, 7) === month);
  return weeks;
}

export function formatMinutes(minutes) {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour % 12 || 12}:${minute} ${hour >= 12 ? 'PM' : 'AM'}`;
}

/** First and last hour of the timeline: 9 to 19, widened to fit every booking. */
export function getHourRange(bookings) {
  const starts = bookings.map((b) => b.minutes).filter((m) => m !== null);
  return {
    startHour: Math.min(9, ...starts.map((m) => Math.floor(m / 60))),
    endHour: Math.max(19, ...starts.map((m) => Math.ceil((m + BLOCK_MINUTES) / 60))),
  };
}

/** Gives overlapping bookings their own column: [{ booking, column, columns }] */
export function layoutOverlaps(bookings) {
  const placed = [];
  let group = [];
  let columnEnds = [];

  const closeGroup = () => {
    group.forEach((item) => placed.push({ ...item, columns: columnEnds.length }));
    group = [];
    columnEnds = [];
  };

  [...bookings]
    .sort((a, b) => a.minutes - b.minutes)
    .forEach((booking) => {
      if (columnEnds.every((end) => end <= booking.minutes)) closeGroup();
      const free = columnEnds.findIndex((end) => end <= booking.minutes);
      const column = free === -1 ? columnEnds.length : free;
      columnEnds[column] = booking.minutes + BLOCK_MINUTES;
      group.push({ booking, column });
    });
  closeGroup();
  return placed;
}
