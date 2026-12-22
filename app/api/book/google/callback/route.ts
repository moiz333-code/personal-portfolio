import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { exchangeCode, redirectUriFrom } from "@/app/lib/booking/google";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const destination = new URL("/", url.origin);
  destination.hash = "book";
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookieStore = await cookies();
  const expected = cookieStore.get("google_oauth_state")?.value;

  if (!code || !state || state !== expected) {
    destination.searchParams.set("google", "denied");
    return NextResponse.redirect(destination);
  }

  try {
    await exchangeCode(code, redirectUriFrom(url.origin));
    cookieStore.delete("google_oauth_state");
    destination.searchParams.set("google", "connected");
  } catch (error) {
    destination.searchParams.set("google", "error");
    destination.searchParams.set("message", error instanceof Error ? error.message : "Google connection failed.");
  }

  return NextResponse.redirect(destination);
}
