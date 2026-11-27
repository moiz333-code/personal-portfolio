"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { MeetingDialog } from "./MeetingDialog";

type BookingContextValue = {
  openBooking: () => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const closedAt = useRef(0);
  const openBooking = useCallback(() => {
    if (Date.now() - closedAt.current < 400) return;
    setOpen(true);
  }, []);
  const closeBooking = useCallback(() => {
    closedAt.current = Date.now();
    setOpen(false);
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
