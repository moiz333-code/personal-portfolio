import type { Metadata } from "next";
import { BookButton } from "@/app/components/booking/BookButton";
import { OpenBooking } from "@/app/components/booking/OpenBooking";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Schedule a 30-minute Google Meet with Moiz Hassan.",
};

export default function BookPage() {
  return (
    <div className="border-t border-[#dedede] pb-28">
      <OpenBooking />
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm text-neutral-500">30-minute Google Meet</p>
        <h1 className="mt-2 text-4xl font-medium tracking-tight">Book a call</h1>
        <p className="mt-4 text-base leading-7 text-neutral-700">
          Pick a day and time. A Google Meet link is created, and both of you get it by email.
        </p>
        <BookButton className="mt-8 inline-flex rounded-full bg-black px-5 py-2.5 text-sm text-white">
          Open the calendar
        </BookButton>
      </div>
    </div>
  );
}
