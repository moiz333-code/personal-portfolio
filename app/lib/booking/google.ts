import { promises as fs } from "fs";
import path from "path";
import { OAuth2Client } from "google-auth-library";
import { bookingConfig, googleScopes, hostEmail } from "./config";
import { hostingerMailConfigured, sendHostingerMail } from "./mail";

const tokenPath = path.join(process.cwd(), ".data", "google-oauth.json");

type StoredGoogleAuth = {
  refresh_token: string;
  email?: string;
};

export function googleConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function redirectUriFrom(origin: string) {
  return process.env.GOOGLE_REDIRECT_URI || `${origin}/api/book/google/callback`;
}

function oauthClient(redirectUri?: string) {
  return new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    redirectUri,
  );
}

export function authUrl(redirectUri: string, state: string) {
  return oauthClient(redirectUri).generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: googleScopes,
    state,
  });
}

export async function readGoogleAuth(): Promise<StoredGoogleAuth | null> {
  if (process.env.GOOGLE_REFRESH_TOKEN) {
    return {
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
      email: process.env.GOOGLE_ACCOUNT_EMAIL || hostEmail(),
    };
  }

  try {
    const raw = await fs.readFile(tokenPath, "utf8");
    const parsed = JSON.parse(raw) as StoredGoogleAuth;
    if (!parsed.refresh_token) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function saveGoogleAuth(auth: StoredGoogleAuth) {
  await fs.mkdir(path.dirname(tokenPath), { recursive: true });
  await fs.writeFile(tokenPath, JSON.stringify(auth, null, 2));
}

export async function exchangeCode(code: string, redirectUri: string) {
  const client = oauthClient(redirectUri);
  const { tokens } = await client.getToken(code);
  if (!tokens.refresh_token || !tokens.access_token) {
    throw new Error("Google did not return a refresh token. Remove the app's access in your Google Account and connect again.");
  }

  const profileResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  const profile = profileResponse.ok
    ? ((await profileResponse.json()) as { email?: string })
    : {};

  await saveGoogleAuth({
    refresh_token: tokens.refresh_token,
    email: profile.email,
  });

  return profile.email ?? "";
}

async function accessToken() {
  const stored = await readGoogleAuth();
  if (!stored || !googleConfigured()) return null;
  try {
    const client = oauthClient();
    client.setCredentials({ refresh_token: stored.refresh_token });
    const token = await client.getAccessToken();
    return token.token ?? null;
  } catch (error) {
    // invalid_grant / revoked refresh token must not crash slot loading
    console.error("Google access token failed", error);
    return null;
  }
}

/** True only when a refresh token can still mint an access token. */
export async function googleConnectionLive() {
  return Boolean(await accessToken());
}

async function googleFetch(url: string, token: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const text = await response.text();
  let body: Record<string, unknown> = {};
  try {
    body = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    if (!response.ok) throw new Error(text.slice(0, 300) || response.statusText);
  }
  if (!response.ok) {
    const message =
      typeof body.error === "object" && body.error && "message" in body.error
        ? String((body.error as { message?: string }).message)
        : text || response.statusText;
    throw new Error(message);
  }
  return body;
}

export async function busyIntervals(timeMin: string, timeMax: string) {
  const token = await accessToken();
  if (!token) return [];

  try {
    const body = await googleFetch("https://www.googleapis.com/calendar/v3/freeBusy", token, {
      method: "POST",
      body: JSON.stringify({
        timeMin,
        timeMax,
        timeZone: bookingConfig.timezone,
        items: [{ id: "primary" }],
      }),
    });
    const calendars = body.calendars as
      | Record<string, { busy?: { start: string; end: string }[] }>
      | undefined;
    return calendars?.primary?.busy ?? [];
  } catch (error) {
    console.error("Google Calendar free/busy failed", error);
    return [];
  }
}

async function createMeetSpace(token: string) {
  const space = await googleFetch("https://meet.googleapis.com/v2/spaces", token, {
    method: "POST",
    body: JSON.stringify({
      config: {
        accessType: "OPEN",
        entryPointAccess: "ALL",
      },
    }),
  });

  const meetingUri = typeof space.meetingUri === "string" ? space.meetingUri : "";
  const meetingCode = typeof space.meetingCode === "string" ? space.meetingCode : "";
  if (!meetingUri) throw new Error("Google Meet did not return a meeting link.");
  return { meetingUri, meetingCode };
}

function encodeSubject(subject: string) {
  const clean = subject.replace(/[\r\n]+/g, " ").slice(0, 180);
  return `=?UTF-8?B?${Buffer.from(clean).toString("base64")}?=`;
}

async function deliverMail(token: string, to: string, subject: string, html: string) {
  if (hostingerMailConfigured()) {
    await sendHostingerMail(to, subject, html);
    return;
  }
  await sendGmail(token, to, subject, html);
}

async function sendGmail(token: string, to: string, subject: string, html: string) {
  const raw = Buffer.from(
    [
      `To: ${to}`,
      `Subject: ${encodeSubject(subject)}`,
      "MIME-Version: 1.0",
      "Content-Type: text/html; charset=UTF-8",
      "",
      html,
    ].join("\r\n"),
  ).toString("base64url");

  await googleFetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", token, {
    method: "POST",
    body: JSON.stringify({ raw }),
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function createGoogleMeeting(input: {
  name: string;
  email: string;
  note: string;
  start: Date;
  end: Date;
}) {
  const token = await accessToken();
  if (!token) {
    throw new Error("Google Calendar is not connected yet.");
  }

  const stored = await readGoogleAuth();
  const when = new Intl.DateTimeFormat("en-US", {
    timeZone: bookingConfig.timezone,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(input.start);

  let meetingUri = "";
  let usedCalendarMeet = false;

  try {
    const space = await createMeetSpace(token);
    meetingUri = space.meetingUri;
  } catch (error) {
    console.error("Google Meet API failed, creating the Meet link from Calendar", error);
    usedCalendarMeet = true;
  }

  const description = [
    meetingUri ? `Google Meet: ${meetingUri}` : "Google Meet link will be attached to this invite.",
    "",
    `${input.name} (${input.email}) booked a ${bookingConfig.durationMinutes}-minute call.`,
    input.note ? `Note: ${input.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const eventBody: Record<string, unknown> = {
    summary: `${bookingConfig.meetingTitle} with ${input.name}`,
    description,
    location: meetingUri || undefined,
    start: { dateTime: input.start.toISOString(), timeZone: bookingConfig.timezone },
    end: { dateTime: input.end.toISOString(), timeZone: bookingConfig.timezone },
    attendees: [{ email: input.email, displayName: input.name }],
    reminders: { useDefault: true },
  };

  if (usedCalendarMeet) {
    eventBody.conferenceData = {
      createRequest: {
        requestId: crypto.randomUUID(),
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    };
  }

  const query = new URLSearchParams({ sendUpdates: "all" });
  if (usedCalendarMeet) query.set("conferenceDataVersion", "1");

  const event = await googleFetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?${query.toString()}`,
    token,
    { method: "POST", body: JSON.stringify(eventBody) },
  );

  if (!meetingUri && typeof event.hangoutLink === "string") {
    meetingUri = event.hangoutLink;
  }

  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeNote = escapeHtml(input.note);
  const safeWhen = escapeHtml(when);
  const safeLink = escapeHtml(meetingUri);
  const hostHtml = `
    <p><strong>${safeName}</strong> booked a ${bookingConfig.durationMinutes}-minute Google Meet.</p>
    <p>When: ${safeWhen} (${bookingConfig.timezoneLabel})</p>
    <p>Email: ${safeEmail}</p>
    ${safeNote ? `<p>Note: ${safeNote}</p>` : ""}
    ${safeLink ? `<p>Join: <a href="${safeLink}">${safeLink}</a></p>` : ""}
  `;

  const guestHtml = `
    <p>You're booked with ${escapeHtml(bookingConfig.hostName)}.</p>
    <p>When: ${safeWhen} (${bookingConfig.timezoneLabel})</p>
    <p>Length: ${bookingConfig.durationMinutes} minutes</p>
    ${safeLink ? `<p>Google Meet: <a href="${safeLink}">${safeLink}</a></p>` : "<p>The Google Meet link is in the calendar invite.</p>"}
  `;

  const recipients = Array.from(new Set([hostEmail(), stored?.email].filter((email): email is string => Boolean(email))));
  const mailErrors: string[] = [];

  for (const recipient of recipients) {
    try {
      await deliverMail(token, recipient, `New booking: ${input.name} on ${when}`, hostHtml);
    } catch (error) {
      mailErrors.push(error instanceof Error ? error.message : "Could not email the host.");
    }
  }

  try {
    await deliverMail(token, input.email, `Your call with ${bookingConfig.hostName} is booked`, guestHtml);
  } catch (error) {
    mailErrors.push(error instanceof Error ? error.message : "Could not email the guest.");
  }

  return {
    meetUri: meetingUri,
    eventId: typeof event.id === "string" ? event.id : "",
    eventLink: typeof event.htmlLink === "string" ? event.htmlLink : "",
    emailSent: mailErrors.length === 0,
    emailError: mailErrors[0] ?? "",
  };
}
