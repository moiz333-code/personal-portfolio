import { NextResponse } from "next/server";
import { createGoogleMeeting, googleConfigured, googleConnectionLive } from "@/app/lib/booking/google";
import { findOpenSlot } from "@/app/lib/booking/slots";
import { activeBookings, readBookings, withBookingLock, writeBookings } from "@/app/lib/booking/store";

export const dynamic = "force-dynamic";

type BookingRequest = {
  start?: string;
  name?: string;
  email?: string;
  note?: string;
};

function clean(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let payload: BookingRequest;
  try {
    payload = (await request.json()) as BookingRequest;
  } catch {
    return NextResponse.json({ error: "Send the booking as JSON." }, { status: 400 });
  }

  const name = clean(payload.name ?? "");
  const email = clean(payload.email ?? "").toLowerCase();
  const note = clean(payload.note ?? "").slice(0, 800);
  const start = payload.start ?? "";

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Enter your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!start) {
    return NextResponse.json({ error: "Choose a time." }, { status: 400 });
  }

  if (!googleConfigured() || !(await googleConnectionLive())) {
    return NextResponse.json(
      {
        error: "This calendar is not connected to Google yet. Email contact@mmoizhassan.com and Moiz will confirm a time.",
        code: "not_connected",
      },
      { status: 503 },
    );
  }

  try {
    return await withBookingLock(async () => {
    const slot = await findOpenSlot(start);
    if (!slot) {
      return NextResponse.json(
        { error: "That time was just taken. Pick another slot." },
        { status: 409 },
      );
    }

    const bookings = await readBookings();
    const pending = {
      start: slot.start,
      end: slot.end,
      name,
      email,
      note,
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    };
    const next = [...activeBookings(bookings), pending];
    await writeBookings(next);

    try {
      const meeting = await createGoogleMeeting({
        name,
        email,
        note,
        start: new Date(slot.start),
        end: new Date(slot.end),
      });
      const confirmed = next.map((booking) =>
        booking === pending
          ? {
              ...booking,
              status: "confirmed" as const,
              meetUri: meeting.meetUri,
              eventId: meeting.eventId,
            }
          : booking,
      );
      await writeBookings(confirmed);

      return NextResponse.json({
        ok: true,
        start: slot.start,
        end: slot.end,
        meetUri: meeting.meetUri,
        emailSent: meeting.emailSent,
      });
    } catch (error) {
      await writeBookings(next.filter((booking) => booking !== pending));
      const message = error instanceof Error ? error.message : "Google could not create the meeting.";
      return NextResponse.json({ error: message }, { status: 502 });
    }
    });
  } catch (error) {
    console.error("POST /api/book failed", error);
    return NextResponse.json({ error: "Could not book that time. Email contact@mmoizhassan.com." }, { status: 500 });
  }
}
