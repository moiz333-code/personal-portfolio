"use client";

import { FormEvent, useEffect, useState } from "react";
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

export function BookScheduler() {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [loadError, setLoadError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const google = params.get("google");
    if (google === "connected") setNotice("Google Calendar and Meet are connected. New bookings will email you.");
    if (google === "denied") setNotice("Google connection was cancelled. Bookings stay offline until you connect.");
    if (google === "error") setNotice(params.get("message") || "Google connection failed.");
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/book/slots", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load open times.");
        const data = (await response.json()) as Schedule;
        if (cancelled) return;
        setSchedule(data);
        setSelectedDate(data.days[0]?.date ?? "");
      } catch (error) {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : "Could not load open times.");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedDay = schedule?.days.find((day) => day.date === selectedDate) ?? schedule?.days[0];

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start: selectedSlot.start,
          name,
          email,
          note,
        }),
      });
      const data = (await response.json()) as { error?: string; meetUri?: string; emailSent?: boolean; start?: string };
      if (!response.ok) throw new Error(data.error || "Could not book that time.");
      setConfirmation({
        start: data.start || selectedSlot.start,
        meetUri: data.meetUri || "",
        emailSent: Boolean(data.emailSent),
      });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not book that time.");
    } finally {
      setSubmitting(false);
    }
  }

  const when = confirmation
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: bookingConfig.timezone,
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(confirmation.start))
    : "";

  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-sm text-neutral-500">30-minute Google Meet</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl md:text-6xl">Book a call</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-neutral-700">
          Pick a time that works for you. A Google Meet link is created, and both of you get it by email.
        </p>
      </div>

      {notice ? (
        <p className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{notice}</p>
      ) : null}

      <div className="mt-8 max-w-full overflow-hidden rounded-[28px] border border-[#dedede] bg-white">
        <div className="grid lg:max-h-[min(720px,calc(100dvh-10rem))] lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)]">
          <aside className="border-b border-[#dedede] p-4 sm:p-6 lg:overflow-y-auto lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-4 lg:block">
              <img src="/images/dp.jpg" alt="Moiz Hassan" className="h-14 w-14 shrink-0 rounded-full object-cover object-top sm:h-16 sm:w-16" />
              <div>
                <p className="text-sm text-neutral-500 lg:mt-5">{schedule?.hostName ?? "Moiz Hassan"}</p>
                <h2 className="text-xl font-medium tracking-tight sm:text-2xl">{schedule?.meetingTitle ?? "Intro call"}</h2>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-700 lg:mt-6 lg:block lg:space-y-3">
              <li>30 minutes</li>
              <li>Google Meet</li>
              <li>{schedule?.timezoneLabel ?? "Pakistan Time (PKT)"}</li>
              <li>Monday to Friday, 11:00 AM – 5:00 PM</li>
            </ul>
          </aside>

          <div className="flex min-h-0 min-w-0 flex-col p-4 sm:p-6 md:p-8 lg:overflow-y-auto">
            {confirmation ? (
              <div>
                <p className="text-sm text-neutral-500">Confirmed</p>
                <h2 className="mt-2 text-3xl font-medium tracking-tight">You&apos;re booked</h2>
                <p className="mt-4 text-neutral-700">
                  {when} ({schedule?.timezoneLabel ?? "Pakistan Time"})
                </p>
                {confirmation.meetUri ? (
                  <a
                    href={confirmation.meetUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex rounded-full bg-black px-5 py-2.5 text-sm text-white"
                  >
                    Open Google Meet
                  </a>
                ) : null}
                <p className="mt-4 max-w-md text-sm leading-6 text-neutral-600">
                  {confirmation.emailSent
                    ? "A calendar invite is on its way, and Moiz has been emailed about this booking."
                    : "The meeting is on the calendar. If the extra email is delayed, use the Meet link above and the calendar invite."}
                </p>
              </div>
            ) : loadError ? (
              <p className="text-sm text-red-700">{loadError}</p>
            ) : !schedule ? (
              <p className="text-sm text-neutral-500">Loading open times…</p>
            ) : (
              <>
                {schedule.setupAllowed && !schedule.connected ? (
                  <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
                    {schedule.configured ? (
                      <>
                        Google is set up, but this site is not connected yet.{" "}
                        <a href="/api/book/google/start" className="font-medium underline">
                          Connect Google Calendar, Meet, and Gmail
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        Add <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> to <code>.env.local</code>, enable
                        the Google Meet, Calendar, and Gmail APIs, and set the redirect URI to{" "}
                        <code>http://localhost:3000/api/book/google/callback</code>. Then refresh and connect.
                      </>
                    )}
                  </div>
                ) : null}

                {schedule.days.length === 0 ? (
                  <p className="text-sm text-neutral-600">No open times in the next two weeks. Email contact@mmoizhassan.com.</p>
                ) : (
                  <>
                    <p className="text-sm font-medium">Select a day</p>
                    <div className="mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:thin]">
                      {schedule.days.map((day) => {
                        const active = day.date === selectedDay?.date;
                        return (
                          <button
                            key={day.date}
                            type="button"
                            onClick={() => {
                              setSelectedDate(day.date);
                              setSelectedSlot(null);
                              setFormError("");
                            }}
                            className={`flex h-16 w-[4.25rem] shrink-0 snap-start touch-manipulation flex-col items-center justify-center rounded-2xl border text-sm sm:h-20 sm:w-16 ${
                              active ? "border-black bg-black text-white" : "border-[#dedede] bg-[#f7f7f7] text-neutral-950"
                            }`}
                            aria-pressed={active}
                          >
                            <span className={active ? "text-white/70" : "text-neutral-500"}>{day.weekday}</span>
                            <span className="text-lg font-medium">{day.day}</span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-6 text-sm font-medium">{selectedDay?.label}</p>
                    <div className="mt-3 max-h-64 overflow-y-auto overscroll-y-contain pr-1 sm:max-h-72 lg:max-h-[min(18rem,42dvh)] [scrollbar-width:thin]">
                      <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3">
                      {selectedDay?.slots.map((slot) => {
                        const active = selectedSlot?.start === slot.start;
                        return (
                          <button
                            key={slot.start}
                            type="button"
                            onClick={() => {
                              setSelectedSlot(slot);
                              setFormError("");
                            }}
                            className={`min-h-11 touch-manipulation rounded-full border px-3 py-2.5 text-sm ${
                              active ? "border-black bg-black text-white" : "border-[#dedede] hover:border-black"
                            }`}
                            aria-pressed={active}
                          >
                            {slot.label}
                          </button>
                        );
                      })}
                      </div>
                    </div>

                    {selectedSlot ? (
                      <form onSubmit={onSubmit} className="mt-8 w-full max-w-md space-y-4">
                        <p className="text-sm text-neutral-600">
                          {selectedDay?.label} at {selectedSlot.label}
                        </p>
                        <label className="block text-sm">
                          Name
                          <input
                            required
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#dedede] bg-white px-3 py-2.5 text-base outline-none focus:border-black"
                            autoComplete="name"
                          />
                        </label>
                        <label className="block text-sm">
                          Email
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#dedede] bg-white px-3 py-2.5 text-base outline-none focus:border-black"
                            autoComplete="email"
                          />
                        </label>
                        <label className="block text-sm">
                          What do you want to talk about?
                          <textarea
                            value={note}
                            onChange={(event) => setNote(event.target.value)}
                            rows={3}
                            className="mt-1 w-full rounded-xl border border-[#dedede] bg-white px-3 py-2.5 text-base outline-none focus:border-black"
                          />
                        </label>
                        {formError ? <p className="text-sm text-red-700">{formError}</p> : null}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="min-h-11 w-full touch-manipulation rounded-full bg-black px-5 py-2.5 text-sm text-white disabled:opacity-60 sm:w-auto"
                        >
                          {submitting ? "Booking…" : "Confirm booking"}
                        </button>
                      </form>
                    ) : null}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
