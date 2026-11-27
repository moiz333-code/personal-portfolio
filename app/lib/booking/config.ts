export const bookingConfig = {
  timezone: "Asia/Karachi",
  timezoneLabel: "Pakistan Time (PKT)",
  durationMinutes: 30,
  daysAhead: 14,
  dayStartHour: 11,
  dayEndHour: 17,
  leadMinutes: 120,
  hostName: "Moiz Hassan",
  meetingTitle: "Intro call",
};

export function hostEmail() {
  return process.env.HOST_EMAIL || "contact@mmoizhassan.com";
}

export const googleScopes = [
  "https://www.googleapis.com/auth/meetings.space.created",
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/userinfo.email",
];
