import { bookingConfig } from "./config";
import { busyIntervals } from "./google";
import { activeBookings, readBookings } from "./store";
import {
  addCalendarDays,
  dateKey,
  formatInZone,
  isWeekday,
  todayInZone,
  weekdayInZone,
  zonedDateTimeToUtc,
} from "./time";

export type BookingSlot = {
  start: string;
  end: string;
  label: string;
};

export type BookingDay = {
  date: string;
  weekday: string;
  day: string;
  label: string;
  slots: BookingSlot[];
};

function overlaps(start: number, end: number, busyStart: number, busyEnd: number) {
  return start < busyEnd && end > busyStart;
}

export async function availableDays() {
  const timeZone = bookingConfig.timezone;
  const today = todayInZone(timeZone);
  const first = zonedDateTimeToUtc(today.year, today.month, today.day, 0, 0, timeZone);
  const lastDate = addCalendarDays(today, bookingConfig.daysAhead);
  const last = zonedDateTimeToUtc(lastDate.year, lastDate.month, lastDate.day, 23, 59, timeZone);
  const earliest = Date.now() + bookingConfig.leadMinutes * 60 * 1000;

  const [calendarBusy, stored] = await Promise.all([
    busyIntervals(first.toISOString(), last.toISOString()),
    readBookings(),
  ]);

  const blocked = [
    ...calendarBusy.map((interval) => ({
      start: Date.parse(interval.start),
      end: Date.parse(interval.end),
    })),
    ...activeBookings(stored).map((booking) => ({
      start: Date.parse(booking.start),
      end: Date.parse(booking.end),
    })),
  ].filter((interval) => Number.isFinite(interval.start) && Number.isFinite(interval.end));

  const days: BookingDay[] = [];

  for (let offset = 0; offset <= bookingConfig.daysAhead; offset += 1) {
    const date = addCalendarDays(today, offset);
    if (!isWeekday(date, timeZone)) continue;

    const slots: BookingSlot[] = [];
    for (let hour = bookingConfig.dayStartHour; hour < bookingConfig.dayEndHour; hour += 1) {
      for (const minute of [0, 30]) {
        const startDate = zonedDateTimeToUtc(date.year, date.month, date.day, hour, minute, timeZone);
        const endDate = new Date(startDate.getTime() + bookingConfig.durationMinutes * 60 * 1000);
        if (startDate.getTime() < earliest) continue;
        const taken = blocked.some((interval) =>
          overlaps(startDate.getTime(), endDate.getTime(), interval.start, interval.end),
        );
        if (taken) continue;
        slots.push({
          start: startDate.toISOString(),
          end: endDate.toISOString(),
          label: formatInZone(startDate, { hour: "numeric", minute: "2-digit" }),
        });
      }
    }

    if (slots.length === 0) continue;
    const noon = zonedDateTimeToUtc(date.year, date.month, date.day, 12, 0, timeZone);
    days.push({
      date: dateKey(date),
      weekday: weekdayInZone(date, timeZone),
      day: String(date.day),
      label: formatInZone(noon, { weekday: "long", month: "long", day: "numeric" }),
      slots,
    });
  }

  return days;
}

export async function findOpenSlot(startIso: string) {
  const days = await availableDays();
  for (const day of days) {
    const slot = day.slots.find((item) => item.start === startIso);
    if (slot) return slot;
  }
  return null;
}
