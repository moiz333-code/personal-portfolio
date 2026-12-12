"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type ResultItem = {
  value: string;
  label: string;
};

export function ResultsCards({ items }: { items: ResultItem[] }) {
  const rootRef = useRef<HTMLDListElement>(null);
  const [play, setPlay] = useState(false);
  const [runId, setRunId] = useState(0);
  const pathname = usePathname();

  // Fresh run whenever home is opened from another route (or remounted).
  useEffect(() => {
    if (pathname !== "/") return;
    setPlay(false);
    setRunId((id) => id + 1);
  }, [pathname]);

  // Also replay when returning via browser back/forward cache.
  useEffect(() => {
    function onPageShow(event: PageTransitionEvent) {
      if (!event.persisted) return;
      setPlay(false);
      setRunId((id) => id + 1);
    }
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlay(true);
      return;
    }

    const start = () => {
      setPlay(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPlay(true));
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
        } else {
          // Reset so the next visit / scroll-in plays again.
          setPlay(false);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);

    // If already in view on arrival (e.g. /#results from another page), play now.
    const rect = node.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.06;
    if (inView) start();

    return () => observer.disconnect();
  }, [runId]);

  return (
    <dl ref={rootRef} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
      {items.map((item, index) => (
        <div
          key={`${runId}-${item.label}`}
          className={`result-card rounded-3xl border border-black/10 bg-white p-6 ${
            index < 4 ? "lg:col-span-3" : "lg:col-span-4"
          } ${index === items.length - 1 ? "sm:col-span-2" : ""} ${play ? "is-on" : ""}`}
          style={{ ["--result-delay"]: `${index * 70}ms` } as CSSProperties}
        >
          <dt className="font-serif text-4xl tracking-tight text-neutral-950 md:text-5xl">{item.value}</dt>
          <dd className="mt-2 text-sm leading-5 text-neutral-600">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}
