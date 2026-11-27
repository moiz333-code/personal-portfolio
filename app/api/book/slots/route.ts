import { NextResponse } from "next/server";
import { bookingConfig, hostEmail } from "@/app/lib/booking/config";
import { googleConfigured, readGoogleAuth } from "@/app/lib/booking/google";
import { availableDays } from "@/app/lib/booking/slots";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const host = new URL(request.url).hostname;
  const [days, auth] = await Promise.all([availableDays(), readGoogleAuth()]);

  return NextResponse.json({
    timezone: bookingConfig.timezone,
    timezoneLabel: bookingConfig.timezoneLabel,
    durationMinutes: bookingConfig.durationMinutes,
    hostName: bookingConfig.hostName,
    meetingTitle: bookingConfig.meetingTitle,
    hostEmail: hostEmail(),
    configured: googleConfigured(),
    connected: Boolean(auth?.refresh_token),
    setupAllowed: host === "localhost" || host === "127.0.0.1",
    days,
  });
}
