import { NextResponse } from "next/server";
import { bookingConfig, hostEmail } from "@/app/lib/booking/config";
import { googleConfigured, googleConnectionLive } from "@/app/lib/booking/google";
import { availableDays } from "@/app/lib/booking/slots";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const host = new URL(request.url).hostname;
    const [days, connected] = await Promise.all([availableDays(), googleConnectionLive()]);

    return NextResponse.json({
      timezone: bookingConfig.timezone,
      timezoneLabel: bookingConfig.timezoneLabel,
      durationMinutes: bookingConfig.durationMinutes,
      hostName: bookingConfig.hostName,
      meetingTitle: bookingConfig.meetingTitle,
      hostEmail: hostEmail(),
      configured: googleConfigured(),
      connected,
      setupAllowed: host === "localhost" || host === "127.0.0.1",
      days,
    });
  } catch (error) {
    console.error("GET /api/book/slots failed", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not load open times." },
      { status: 500 },
    );
  }
}
