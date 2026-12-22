"use client";

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { bookingConfig } from "@/app/lib/booking/config";

type Slot = { start: string; end: string; label: string };
type Day = { date: string; weekday: string; day: string; label: string; slots: Slot[] };
type Schedule = {
  timezoneLabel: string;
  durationMinutes: number;
  hostName: string;
  meetingTitle: string;
  configured: boolean;
  connected: boolean;
  setupAllowed: boolean;
  days: Day[];
};
type Confirmation = { start: string; meetUri: string; emailSent: boolean };
type Step = "date" | "time" | "details" | "done";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function todayKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: bookingConfig.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function monthCells(year: number, month: number) {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: Array<number | null> = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= count; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function monthStamp(year: number, month: number) {
  return year * 12 + month;
}

function formatSlot(iso: string, hour12: boolean) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: bookingConfig.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12,
  }).format(new Date(iso));
}

export function MeetingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hour12, setHour12] = useState(true);
  const [cursor, setCursor] = useState(() => {
    const [year, month] = todayKey().split("-").map(Number);
    return { year, month };
  });
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [step, setStep] = useState<Step>("date");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!open) {
      setStep("date");
      setSelectedSlot(null);
      setFormError("");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const google = params.get("google");
    if (google === "connected") setNotice("Google Calendar and Meet are connected.");
    if (google === "denied") setNotice("Google connection was cancelled.");
    if (google === "error") setNotice(params.get("message") || "Google connection failed.");
  }, [open]);

  useEffect(() => {
    if (!open || schedule) return;
    let cancelled = false;
    setLoading(true);
    fetch("/api/book/slots", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load open times.");
        return (await response.json()) as Schedule;
      })
      .then((data) => {
        if (cancelled) return;
        setSchedule(data);
        const first = data.days[0]?.date;
        if (first) {
          const [year, month] = first.split("-").map(Number);
          setCursor({ year, month });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : "Could not load open times.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, schedule]);

  const byDate = useMemo(() => new Map((schedule?.days ?? []).map((day) => [day.date, day])), [schedule]);
  const selectedDay = byDate.get(selectedDate);
  const today = todayKey();
  const cells = monthCells(cursor.year, cursor.month);
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(cursor.year, cursor.month - 1, 1)),
  );

  const bounds = useMemo(() => {
    const keys = schedule?.days.map((day) => day.date) ?? [];
    if (keys.length === 0) return { min: monthStamp(cursor.year, cursor.month), max: monthStamp(cursor.year, cursor.month) };
    const first = keys[0].split("-").map(Number);
    const last = keys[keys.length - 1].split("-").map(Number);
    return { min: monthStamp(first[0], first[1]), max: monthStamp(last[0], last[1]) };
  }, [schedule, cursor.year, cursor.month]);

  const viewing = monthStamp(cursor.year, cursor.month);

  function shiftMonth(delta: number) {
    const next = cursor.month + delta;
    const year = cursor.year + Math.floor((next - 1) / 12);
    const month = ((next - 1) % 12 + 12) % 12 + 1;
    setCursor({ year, month });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: selectedSlot.start, name, email, note }),
      });
      const data = (await response.json()) as { error?: string; meetUri?: string; emailSent?: boolean; start?: string };
      if (!response.ok) throw new Error(data.error || "Could not book that time.");
      setConfirmation({
        start: data.start || selectedSlot.start,
        meetUri: data.meetUri || "",
        emailSent: Boolean(data.emailSent),
      });
      setStep("done");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not book that time.");
    } finally {
      setSubmitting(false);
    }
  }

  const confirmedWhen = confirmation
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: bookingConfig.timezone,
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(confirmation.start))
    : "";

  const title = step === "time" ? "Pick a time" : step === "details" ? "Your details" : step === "done" ? "You're booked" : "Pick a date";
  const subtitle =
    step === "time" || step === "details"
      ? selectedDay?.label
      : `30 min with ${schedule?.hostName ?? "Moiz"} · Google Meet`;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-[80]">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-[#14120e]/55 backdrop-blur-md transition duration-200 data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-stretch justify-center overflow-y-auto p-0 sm:items-center sm:p-6">
        <DialogPanel
          transition
          className="relative flex h-[100dvh] max-h-[100dvh] w-full max-w-none flex-col overflow-hidden rounded-none border-0 bg-[#f7f4ee] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-[#1c1915] shadow-[0_30px_80px_-30px_rgba(20,18,14,0.65)] transition duration-200 data-[closed]:scale-[0.98] data-[closed]:opacity-0 sm:my-auto sm:h-auto sm:max-h-[calc(100dvh-1.5rem)] sm:max-w-[420px] sm:rounded-[28px] sm:border sm:border-white/70 sm:pt-0 sm:pb-0"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-8 -top-16 h-40 w-40 rounded-full bg-emerald-300/40 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-8 h-28 w-28 rounded-full bg-amber-200/50 blur-3xl" />

          <div className="relative flex items-start gap-2 border-b border-black/8 px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
            <img src="/images/navbar-avatar.webp" alt="" className="h-10 w-10 shrink-0 rounded-full object-cover object-[center_18%] ring-2 ring-white sm:h-11 sm:w-11" />
            <div className="min-w-0 flex-1 pt-0.5">
              <DialogTitle className="text-[17px] font-semibold tracking-tight">{title}</DialogTitle>
              <p className="truncate text-sm text-[#6f675d]">{subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <div className="flex rounded-full bg-[#ece7de] p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setHour12(true)}
                  className={`min-h-8 rounded-full px-2 py-1 sm:px-2.5 ${hour12 ? "bg-white text-[#1c1915] shadow-sm" : "text-[#6f675d]"}`}
                  aria-pressed={hour12}
                >
                  12h
                </button>
                <button
                  type="button"
                  onClick={() => setHour12(false)}
                  className={`min-h-8 rounded-full px-2 py-1 sm:px-2.5 ${!hour12 ? "bg-white text-[#1c1915] shadow-sm" : "text-[#6f675d]"}`}
                  aria-pressed={!hour12}
                >
                  24h
                </button>
              </div>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onClose();
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1c1915] shadow-sm ring-1 ring-black/5 sm:h-8 sm:w-8"
                aria-label="Close"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-4 sm:px-5">
            {notice ? <p className="mb-3 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-900">{notice}</p> : null}
            {loadError ? (
              <div className="rounded-2xl bg-red-50 px-3 py-3 text-sm text-red-800">
                <p>{loadError}</p>
                <a href="/api/book/google/start" className="mt-2 inline-block font-medium underline">
                  Reconnect Google Calendar
                </a>
              </div>
            ) : null}
            {loading && !schedule ? <p className="py-16 text-center text-sm text-[#6f675d]">Loading open times…</p> : null}

            {schedule && step === "date" ? (
              <>
                {!schedule.connected ? (
                  <p className="mb-3 rounded-2xl bg-amber-50 px-3 py-2 text-sm text-amber-950">
                    Online booking is paused until Google Calendar is reconnected. Email{" "}
                    <a href="mailto:contact@mmoizhassan.com" className="font-medium underline">
                      contact@mmoizhassan.com
                    </a>{" "}
                    and Moiz will confirm a time.
                  </p>
                ) : null}
                {schedule.setupAllowed && !schedule.connected ? (
                  <p className="mb-3 rounded-2xl bg-amber-50 px-3 py-2 text-sm text-amber-950">
                    <a href="/api/book/google/start" className="font-medium underline">
                      Connect Google Calendar
                    </a>{" "}
                    so busy times stay blocked and new meetings land on your calendar.
                  </p>
                ) : null}
                <div className="flex items-center justify-between">
                  <p className="text-[15px] font-semibold">{monthName}</p>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => shiftMonth(-1)}
                      disabled={viewing <= bounds.min}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1c1915] hover:bg-white disabled:opacity-30"
                      aria-label="Previous month"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => shiftMonth(1)}
                      disabled={viewing >= bounds.max}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1c1915] hover:bg-white disabled:opacity-30"
                      aria-label="Next month"
                    >
                      ›
                    </button>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#9a9186]">
                  {WEEKDAYS.map((label, index) => (
                    <span key={`${label}-${index}`}>{label}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-y-1 overflow-x-hidden">
                  {cells.map((day, index) => {
                    if (!day) return <span key={`empty-${index}`} />;
                    const key = dateKey(cursor.year, cursor.month, day);
                    const available = byDate.has(key);
                    const selected = key === selectedDate;
                    const isToday = key === today;
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={!available}
                        onClick={() => {
                          setSelectedDate(key);
                          setSelectedSlot(null);
                          setStep("time");
                        }}
                        className={`mx-auto flex aspect-square w-full max-w-11 flex-col items-center justify-center rounded-2xl text-sm ${
                          selected
                            ? "bg-[#161410] font-semibold text-[#f4f1ea]"
                            : available
                              ? "font-semibold text-[#1c1915] hover:bg-white"
                              : "text-[#c8c1b6]"
                        }`}
                        aria-pressed={selected}
                        aria-label={byDate.get(key)?.label ?? key}
                      >
                        {day}
                        <span
                          className={`mt-0.5 h-1 w-1 rounded-full ${
                            selected ? "bg-[#f4f1ea]" : isToday ? "bg-rose-500" : available ? "bg-emerald-500" : "bg-transparent"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                {schedule.days.length === 0 ? (
                  <p className="mt-6 text-center text-sm text-[#6f675d]">No open times in the next two weeks.</p>
                ) : (
                  <p className="mt-5 text-center text-sm text-[#6f675d]">Pick a date to see open times</p>
                )}
              </>
            ) : null}

            {schedule && step === "time" && selectedDay ? (
              <>
                <button type="button" onClick={() => setStep("date")} className="mb-3 text-sm font-medium text-[#1c1915]">
                  ← Calendar
                </button>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
                  {selectedDay.slots.map((slot) => {
                    const active = selectedSlot?.start === slot.start;
                    return (
                      <button
                        key={slot.start}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setStep("details");
                        }}
                        className={`min-h-11 rounded-full border px-3 py-2.5 text-sm ${
                          active
                            ? "border-[#161410] bg-[#161410] text-[#f4f1ea]"
                            : "border-black/10 bg-white text-[#1c1915] hover:border-[#161410]"
                        }`}
                      >
                        {formatSlot(slot.start, hour12)}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : null}

            {schedule && step === "details" && selectedSlot ? (
              <form onSubmit={onSubmit} className="space-y-3">
                <button type="button" onClick={() => setStep("time")} className="text-sm font-medium text-[#1c1915]">
                  ← Times
                </button>
                <p className="text-sm text-[#6f675d]">
                  {selectedDay?.label} at {formatSlot(selectedSlot.start, hour12)} · {schedule.timezoneLabel}
                </p>
                <label className="block text-sm">
                  Name
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-[#161410]"
                  />
                </label>
                <label className="block text-sm">
                  Email
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-[#161410]"
                  />
                </label>
                <label className="block text-sm">
                  What do you want to talk about?
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    rows={3}
                    className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-[#161410]"
                  />
                </label>
                {formError ? <p className="text-sm text-red-700">{formError}</p> : null}
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-11 w-full rounded-full bg-[#161410] px-5 py-2.5 text-sm font-medium text-[#f4f1ea] disabled:opacity-60"
                >
                  {submitting ? "Booking…" : "Confirm booking"}
                </button>
              </form>
            ) : null}

            {step === "done" && confirmation ? (
              <div className="py-4">
                <p className="text-lg font-semibold">The call is on the calendar.</p>
                <p className="mt-2 text-sm leading-6 text-[#6f675d]">
                  {confirmedWhen} ({schedule?.timezoneLabel ?? "Pakistan Time"})
                </p>
                {confirmation.meetUri ? (
                  <a
                    href={confirmation.meetUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex rounded-full bg-[#161410] px-5 py-2.5 text-sm text-[#f4f1ea]"
                  >
                    Open Google Meet
                  </a>
                ) : null}
                <p className="mt-4 text-sm leading-6 text-[#6f675d]">
                  {confirmation.emailSent
                    ? "A confirmation is on its way to both of you."
                    : "Use the Meet link above if the email is delayed."}
                </p>
              </div>
            ) : null}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
