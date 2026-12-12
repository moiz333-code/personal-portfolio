"use client";

import { usePathname } from "next/navigation";
import { siteMetadata } from "app/data/siteMetadata";
import { useBooking } from "./booking/BookingProvider";

/** Set true to restore the floating Speak with us dock. */
const SHOW_SPEAK_DOCK = false;

export function SpeakDock() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  if (!SHOW_SPEAK_DOCK) return null;
  if (pathname.startsWith("/book")) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.28)]">
      <div className="min-w-0 pr-1">
        <p className="text-[13px] font-semibold leading-none tracking-tight text-neutral-950">Speak with us</p>
        <p className="mt-1 text-[11px] leading-none tracking-wide text-neutral-500">Email or book a call</p>
      </div>
      <a
        href={siteMetadata.email}
        aria-label="Email"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        </svg>
      </a>
      <button
        type="button"
        onClick={openBooking}
        aria-label="Book a call"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-neutral-950"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
          <rect x="2" y="6" width="14" height="12" rx="2" />
        </svg>
      </button>
    </div>
  );
}
