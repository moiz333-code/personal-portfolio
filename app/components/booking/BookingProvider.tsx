"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MeetingDialog } from "./MeetingDialog";

type BookingContextValue = {
  openBooking: () => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

function bookHref() {
  const search = window.location.pathname === "/" ? window.location.search : "";
  return `/${search}#book`;
}

function onBookHash() {
  return window.location.hash === "#book";
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const closedAt = useRef(0);
  const returnTo = useRef("/");

  const openBooking = useCallback(() => {
    if (Date.now() - closedAt.current < 400) return;
    if (!onBookHash()) {
      returnTo.current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (window.location.pathname !== "/") {
        window.location.assign("/#book");
        return;
      }
      window.history.pushState(null, "", bookHref());
    }
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    closedAt.current = Date.now();
    setOpen(false);
    if (onBookHash()) {
      const back = returnTo.current || "/";
      const backPath = back.split(/[?#]/)[0] || "/";
      if (backPath !== window.location.pathname) {
        window.location.assign(back);
        return;
      }
      window.history.replaceState(null, "", back);
    }
  }, []);

  useEffect(() => {
    function syncFromUrl() {
      if (onBookHash()) {
        setOpen(true);
        return;
      }
      setOpen(false);
    }

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, []);

  const value = useMemo(() => ({ openBooking, closeBooking }), [openBooking, closeBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <MeetingDialog open={open} onClose={closeBooking} />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const value = useContext(BookingContext);
  if (!value) {
    throw new Error("Booking controls must be rendered inside BookingProvider.");
  }
  return value;
}
