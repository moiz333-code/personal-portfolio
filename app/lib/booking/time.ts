import { bookingConfig } from "./config";

export type ZonedDate = {
  year: number;
  month: number;
  day: number;
};

function partsInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
  }).formatToParts(date);

  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  let hour = Number(pick("hour"));
  if (hour === 24) hour = 0;

  return {
    year: Number(pick("year")),
    month: Number(pick("month")),
    day: Number(pick("day")),
    hour,
    minute: Number(pick("minute")),
    second: Number(pick("second")),
    weekday: pick("weekday"),
  };
}

function zoneOffsetMs(date: Date, timeZone: string) {
  const zoned = partsInZone(date, timeZone);
  const asUtc = Date.UTC(
    zoned.year,
    zoned.month - 1,
    zoned.day,
    zoned.hour,
    zoned.minute,
    zoned.second,
  );
  return asUtc - date.getTime();
}

export function zonedDateTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
) {
  const guess = Date.UTC(year, month - 1, day, hour, minute, 0);
  const first = guess - zoneOffsetMs(new Date(guess), timeZone);
  return new Date(guess - zoneOffsetMs(new Date(first), timeZone));
}

export function todayInZone(timeZone = bookingConfig.timezone): ZonedDate {
  const now = partsInZone(new Date(), timeZone);
  return { year: now.year, month: now.month, day: now.day };
}

export function addCalendarDays(date: ZonedDate, days: number): ZonedDate {
  const shifted = new Date(Date.UTC(date.year, date.month - 1, date.day + days));
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

export function weekdayInZone(date: ZonedDate, timeZone = bookingConfig.timezone) {
  const instant = zonedDateTimeToUtc(date.year, date.month, date.day, 12, 0, timeZone);
  return partsInZone(instant, timeZone).weekday;
}

export function isWeekday(date: ZonedDate, timeZone = bookingConfig.timezone) {
  const weekday = weekdayInZone(date, timeZone);
  return weekday !== "Sat" && weekday !== "Sun";
}

export function formatInZone(
  date: Date,
  options: Intl.DateTimeFormatOptions,
  timeZone = bookingConfig.timezone,
) {
  return new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(date);
}

export function dateKey(date: ZonedDate) {
  const month = String(date.month).padStart(2, "0");
  const day = String(date.day).padStart(2, "0");
  return `${date.year}-${month}-${day}`;
}
