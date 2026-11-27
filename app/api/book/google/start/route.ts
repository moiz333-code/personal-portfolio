import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { authUrl, googleConfigured, redirectUriFrom } from "@/app/lib/booking/google";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  const key = url.searchParams.get("key");
  if (!local && (!process.env.BOOKING_SETUP_KEY || key !== process.env.BOOKING_SETUP_KEY)) {
    return NextResponse.json({ error: "Connect Google from the computer running this site." }, { status: 403 });
  }

  if (!googleConfigured()) {
    return NextResponse.json(
      {
        error:
          "Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env.local. In Google Cloud, enable the Google Meet API, Google Calendar API, and Gmail API, then add this redirect URI: http://localhost:3000/api/book/google/callback",
      },
      { status: 500 },
    );
  }

  const state = crypto.randomUUID();
  const cookieStore = await cookies();
  cookieStore.set("google_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: url.protocol === "https:",
    path: "/",
    maxAge: 600,
  });

  return NextResponse.redirect(authUrl(redirectUriFrom(url.origin), state));
}
