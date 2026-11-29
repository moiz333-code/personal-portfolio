"use client";

import { useEffect, useState } from "react";
import { SectionWash } from "./SectionWash";

const reviews = [
  {
    quote:
      "Working with Moiz felt like hiring the service in-house. The site he built makes Exact Fillings easier to trust, and enquiries now arrive from people who already know what we do.",
    name: "Sajid Ali",
    role: "CEO of Exact Fillings SMC Private Limited",
  },
  {
    quote:
      "Moiz took a crowded trading platform and made it feel clear. Traders find their way without a walkthrough, and our team spends far less time explaining the same screens.",
    name: "Leah Mensah",
    role: "Head of Operations at GLOBAL4EX",
  },
  {
    quote:
      "He turned a rough brief into a site that looks as considered as the work behind FTM. Clients ask about the service before they ask about anything else.",
    name: "Omar Siddiqui",
    role: "Marketing Director at FTM",
  },
  {
    quote:
      "The new Funded Roll site explains the process in one pass and looks credible from the first scroll. Applicants arrive already understanding how funding works.",
    name: "Nora Hale",
    role: "Partnerships Lead at Funded Roll",
  },
];

type Phase = "shown" | "leaving" | "off";

export function ReviewSlider() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    if (phase !== "shown") return;
    const timer = window.setTimeout(() => setPhase("leaving"), 7000);
    return () => window.clearTimeout(timer);
  }, [phase, index]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % reviews.length);
      setPhase("off");
    }, 500);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "off") return;
    let second = 0;
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => setPhase("shown"));
    });
    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
    };
  }, [phase]);

  const review = reviews[index];
  const timing =
    phase === "off" ? "transition-none" : phase === "leaving" ? "transition-opacity duration-500 ease-out" : "transition-[transform,opacity] duration-700 ease-out";
  const opacity = phase === "shown" ? "opacity-100" : "opacity-0";

  return (
    <section className="relative border-b border-[#dedede]" aria-live="polite">
      <SectionWash tone="pink" />
      <div className="relative mx-auto w-full max-w-[1080px] overflow-hidden">
        <div
          className={`w-full py-20 ${timing} ${opacity}`}
          style={phase === "off" ? { transform: "translateX(calc((min(100%, 48rem) - 100%) / 2))" } : undefined}
        >
          <div className="mx-auto max-w-3xl px-8 text-center">
            <p className="min-h-[8.5rem] text-2xl font-medium leading-snug tracking-tight md:min-h-[11rem] md:text-4xl">“{review.quote}”</p>
            <p className="mt-6 text-sm font-medium">{review.name}</p>
            <p className="text-sm text-neutral-500">{review.role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
