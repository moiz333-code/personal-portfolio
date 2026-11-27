import type { Metadata } from "next";
import { BookScheduler } from "./BookScheduler";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Schedule a 30-minute Google Meet with Moiz Hassan.",
};

export default function BookPage() {
  return (
    <div className="border-t border-[#dedede] pb-28">
      <div className="mx-auto max-w-[1080px] px-4 py-8 sm:px-6 sm:py-10 md:px-8">
        <BookScheduler />
      </div>
    </div>
  );
}
