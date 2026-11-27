"use client";

import { usePathname } from "next/navigation";
import { siteMetadata } from "app/data/siteMetadata";
import { useBooking } from "./booking/BookingProvider";

export function SpeakDock() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  if (pathname.startsWith("/book")) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 shadow-lg">
      <div className="min-w-0 pr-1">
        <p className="text-sm font-medium leading-none">Speak to me</p>
        <p className="mt-1 text-xs text-neutral-500">Email or book a call</p>
      </div>
      <a href={siteMetadata.email} aria-label="Email" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 6h16v12H4z" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      </a>
      <button type="button" onClick={openBooking} aria-label="Book a call" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </svg>
      </button>
    </div>
  );
}
