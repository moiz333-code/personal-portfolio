"use client";

import { useEffect } from "react";
import { useBooking } from "./BookingProvider";

export function OpenBooking() {
  const { openBooking } = useBooking();
  useEffect(() => {
    openBooking();
  }, [openBooking]);
  return null;
}
