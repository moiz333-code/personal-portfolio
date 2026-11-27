"use client";

import { useBooking } from "./BookingProvider";

export function BookButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={openBooking} className={className}>
      {children}
    </button>
  );
}
