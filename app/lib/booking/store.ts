import { promises as fs } from "fs";
import os from "os";
import path from "path";

export type StoredBooking = {
  start: string;
  end: string;
  name: string;
  email: string;
  note: string;
  status: "pending" | "confirmed";
  createdAt: string;
  meetUri?: string;
  eventId?: string;
};

const dataDir = process.env.VERCEL
  ? path.join(os.tmpdir(), "mmoizhassan-booking")
  : path.join(process.cwd(), ".data");
const bookingsPath = path.join(dataDir, "bookings.json");

let queue: Promise<unknown> = Promise.resolve();

export function withBookingLock<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function readBookings(): Promise<StoredBooking[]> {
  try {
    const raw = await fs.readFile(bookingsPath, "utf8");
    const parsed = JSON.parse(raw) as StoredBooking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeBookings(bookings: StoredBooking[]) {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(bookingsPath, JSON.stringify(bookings, null, 2));
  } catch (error) {
    console.error("Could not persist bookings", error);
  }
}

export function activeBookings(bookings: StoredBooking[], now = Date.now()) {
  return bookings.filter((booking) => {
    if (booking.status === "confirmed") return true;
    return now - Date.parse(booking.createdAt) < 10 * 60 * 1000;
  });
}
