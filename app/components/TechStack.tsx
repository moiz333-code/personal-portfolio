"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type Ref,
} from "react";
import paths from "./stack-paths.json";

const colors: Record<keyof typeof paths, string> = {
  "Next.js": "#000000",
  React: "#61DAFB",
  TypeScript: "#3178C6",
  Tailwind: "#06B6D4",
  Figma: "#F24E1E",
  Claude: "#D97757",
  Express: "#000000",
  FastAPI: "#009688",
  Postgres: "#4169E1",
  MySQL: "#4479A1",
  MongoDB: "#47A248",
  Redis: "#FF4438",
  Rails: "#D30001",
  Twilio: "#F22F46",
  Cloudinary: "#3448C5",
  Rust: "#000000",
  Python: "#3776AB",
  Go: "#00ADD8",
  "C++": "#00599C",
  Java: "#5382A1",
  Docker: "#2496ED",
  AWS: "#232F3E",
  Vercel: "#000000",
  Heroku: "#430098",
  "GitHub Actions": "#2088FF",
  WordPress: "#21759B",
  GitHub: "#181717",
  Stripe: "#635BFF",
  Shopify: "#7AB55C",
  WooCommerce: "#96588A",
  Elementor: "#92003B",
  Meta: "#0467DF",
  "Google Ads": "#4285F4",
  Photoshop: "#31A8FF",
  Illustrator: "#FF9A00",
  "After Effects": "#6A6AD4",
  "Premiere Pro": "#9999FF",
  Trustpilot: "#00B67A",
};

type Tip = { label: string; x: number; y: number };

const TipContext = createContext<(tip: Tip | null) => void>(() => {});

function Tile({ label, brand, children }: { label: string; brand?: string; children: React.ReactNode }) {
  const setTip = useContext(TipContext);
  return (
    <span
      role="img"
      aria-label={label}
      className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-black"
      style={brand ? ({ "--brand": brand } as React.CSSProperties) : undefined}
      onMouseEnter={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        setTip({ label, x: box.left + box.width / 2, y: box.top });
      }}
      onMouseLeave={() => setTip(null)}
    >
      {children}
    </span>
  );
}

function Logo({ label, title }: { label: keyof typeof paths; title?: string }) {
  return (
    <Tile label={title ?? label} brand={colors[label]}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" style={{ color: colors[label] }} aria-hidden="true">
        <path fill="currentColor" d={paths[label]} />
      </svg>
    </Tile>
  );
}

function Row() {
  return (
    <div className="flex shrink-0 gap-1">
      <Logo label="Next.js" />
      <Logo label="React" />
      <Logo label="TypeScript" />
      <Logo label="Tailwind" />
      <Tile label="Figma">
        <svg viewBox="0 0 38 57" className="h-6 w-6" aria-hidden="true">
          <path className="fill-[#1ABCFE]" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
          <path className="fill-[#0ACF83]" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
          <path className="fill-[#FF7262]" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
          <path className="fill-[#F24E1E]" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
          <path className="fill-[#A259FF]" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
        </svg>
      </Tile>
      <Tile label="Stitch">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" strokeWidth="1.8" strokeLinecap="round">
          <path className="stroke-[#4285F4]" d="M8 5c2.2 0 3 1.4 3 2.6S9.4 10 8 10s-4 .8-4 2.6S6.2 16 8.5 16 12 14.8 12 13" />
          <path className="stroke-[#EA4335]" d="M16 19c-2.2 0-3-1.4-3-2.6s1.6-2.4 3-2.4 4-.8 4-2.6S17.8 8 15.5 8 12 9.2 12 11" />
        </svg>
      </Tile>
      <Logo label="Claude" />
      <Logo label="Express" />
      <Logo label="FastAPI" />
      <Tile label="REST" brand="#2563EB">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--brand)]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M9 6C6.5 7.2 5 9 5 12s1.5 4.8 4 6M15 6c2.5 1.2 4 3 4 6s-1.5 4.8-4 6" />
        </svg>
      </Tile>
      <Logo label="Postgres" />
      <Logo label="MySQL" />
      <Logo label="MongoDB" />
      <Logo label="Redis" />
      <Tile label="BullMQ" brand="#E11D48">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--brand)]" aria-hidden="true">
          <path fill="currentColor" d="M3.2 8.2C4.6 7 6.2 8 7.6 9.6 8.8 7.4 10 6.2 12 6.2s3.2 1.2 4.4 3.4C17.8 8 19.4 7 20.8 8.2 20.4 11.4 19 13.6 17 15v2.2c0 2.8-2.2 5-5 5s-5-2.2-5-5V15C5 13.6 3.6 11.4 3.2 8.2Z" />
          <circle cx="10" cy="14.2" r=".7" fill="white" />
          <circle cx="14" cy="14.2" r=".7" fill="white" />
        </svg>
      </Tile>
      <Logo label="Rails" />
      <Logo label="Twilio" />
      <Logo label="Cloudinary" />
      <Logo label="Rust" />
      <Logo label="Python" />
      <Logo label="Go" />
      <Logo label="C++" />
      <Logo label="Java" />
      <Logo label="Docker" />
      <Logo label="AWS" />
      <Logo label="Vercel" />
      <Logo label="Heroku" />
      <Logo label="GitHub Actions" />
      <Tile label="GPU inference" brand="#76B900">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--brand)]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="13" height="12" rx="1.6" />
          <path d="M16 9h4v6h-4M6.5 9.5v5M9.5 9.5v5M12.5 9.5v5" />
        </svg>
      </Tile>
      <Logo label="WordPress" />
      <Logo label="GitHub" />
    </div>
  );
}

function ToolsLogos() {
  return (
    <>
      <Logo label="Stripe" />
      <Logo label="Shopify" />
      <Tile label="WooCommerce">
        <span className="relative flex h-10 w-10 items-center justify-center">
          <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path className="fill-[#96588A]" d="M3.4 2.4h17.2A2.2 2.2 0 0 1 22.8 4.6v8.2a2.2 2.2 0 0 1-2.2 2.2H10.2L5.6 20.2v-5.2H3.4A2.2 2.2 0 0 1 1.2 12.8V4.6A2.2 2.2 0 0 1 3.4 2.4Z" />
          </svg>
          <span className="relative -mt-1.5 text-[11px] font-extrabold leading-none tracking-tight text-white">WOO</span>
        </span>
      </Tile>
      <Logo label="Elementor" />
      <Logo label="Meta" title="Meta Ads" />
      <Logo label="Google Ads" />
      <Logo label="Photoshop" title="Adobe Photoshop" />
      <Logo label="Illustrator" title="Adobe Illustrator" />
      <Logo label="After Effects" title="Adobe After Effects" />
      <Logo label="Premiere Pro" title="Adobe Premiere Pro" />
      <Logo label="Trustpilot" />
      <Logo label="WordPress" />
      <Logo label="GitHub" />
      <Logo label="Docker" />
      <Logo label="AWS" />
      <Logo label="Vercel" />
      <Logo label="Claude" />
      <Logo label="Python" />
      <Logo label="TypeScript" />
      <Logo label="React" />
    </>
  );
}

function ToolsRow() {
  return (
    <div className="flex shrink-0 gap-1">
      <ToolsLogos />
      <ToolsLogos />
    </div>
  );
}

const TOP_MARQUEE_SECONDS = 48;

function Track({
  reverse,
  durationSec = TOP_MARQUEE_SECONDS,
  trackRef,
  children,
}: {
  reverse?: boolean;
  durationSec?: number;
  trackRef?: Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden">
      <div
        ref={trackRef}
        className={`${reverse ? "stack-marquee-reverse" : "stack-marquee"} flex w-max`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        {children}
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

const serviceItems: { id: string; label: string }[] = [
  { id: "Next.js", label: "Next.js" },
  { id: "React", label: "React" },
  { id: "TypeScript", label: "TypeScript" },
  { id: "Tailwind", label: "Tailwind" },
  { id: "Figma", label: "Figma" },
  { id: "Stitch", label: "Stitch" },
  { id: "Claude", label: "Claude" },
  { id: "Express", label: "Express" },
  { id: "FastAPI", label: "FastAPI" },
  { id: "REST", label: "REST" },
  { id: "Postgres", label: "Postgres" },
  { id: "MySQL", label: "MySQL" },
  { id: "MongoDB", label: "MongoDB" },
  { id: "Redis", label: "Redis" },
  { id: "BullMQ", label: "BullMQ" },
  { id: "Rails", label: "Rails" },
  { id: "Twilio", label: "Twilio" },
  { id: "Cloudinary", label: "Cloudinary" },
  { id: "Rust", label: "Rust" },
  { id: "Python", label: "Python" },
  { id: "Go", label: "Go" },
  { id: "C++", label: "C++" },
  { id: "Java", label: "Java" },
  { id: "Docker", label: "Docker" },
  { id: "AWS", label: "AWS" },
  { id: "Vercel", label: "Vercel" },
  { id: "Heroku", label: "Heroku" },
  { id: "GitHub Actions", label: "GitHub Actions" },
  { id: "GPU inference", label: "GPU inference" },
  { id: "WordPress", label: "WordPress" },
  { id: "GitHub", label: "GitHub" },
  { id: "Stripe", label: "Stripe" },
  { id: "Shopify", label: "Shopify" },
  { id: "WooCommerce", label: "WooCommerce" },
  { id: "Elementor", label: "Elementor" },
  { id: "Meta", label: "Meta Ads" },
  { id: "Google Ads", label: "Google Ads" },
  { id: "Photoshop", label: "Adobe Photoshop" },
  { id: "Illustrator", label: "Adobe Illustrator" },
  { id: "After Effects", label: "Adobe After Effects" },
  { id: "Premiere Pro", label: "Adobe Premiere Pro" },
  { id: "Trustpilot", label: "Trustpilot" },
];

function StackGlyph({ id }: { id: string }) {
  if (id === "Figma") {
    return (
      <svg viewBox="0 0 38 57" className="h-5 w-5" aria-hidden="true">
        <path fill="currentColor" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="currentColor" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="currentColor" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="currentColor" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="currentColor" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    );
  }
  if (id === "Stitch") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M8 5c2.2 0 3 1.4 3 2.6S9.4 10 8 10s-4 .8-4 2.6S6.2 16 8.5 16 12 14.8 12 13" />
        <path d="M16 19c-2.2 0-3-1.4-3-2.6s1.6-2.4 3-2.4 4-.8 4-2.6S17.8 8 15.5 8 12 9.2 12 11" />
      </svg>
    );
  }
  if (id === "REST") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M9 6C6.5 7.2 5 9 5 12s1.5 4.8 4 6M15 6c2.5 1.2 4 3 4 6s-1.5 4.8-4 6" />
      </svg>
    );
  }
  if (id === "BullMQ") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="currentColor" d="M3.2 8.2C4.6 7 6.2 8 7.6 9.6 8.8 7.4 10 6.2 12 6.2s3.2 1.2 4.4 3.4C17.8 8 19.4 7 20.8 8.2 20.4 11.4 19 13.6 17 15v2.2c0 2.8-2.2 5-5 5s-5-2.2-5-5V15C5 13.6 3.6 11.4 3.2 8.2Z" />
      </svg>
    );
  }
  if (id === "GPU inference") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="13" height="12" rx="1.6" />
        <path d="M16 9h4v6h-4M6.5 9.5v5M9.5 9.5v5M12.5 9.5v5" />
      </svg>
    );
  }
  if (id === "WooCommerce") {
    return (
      <span className="relative flex h-6 w-6 items-center justify-center">
        <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path fill="currentColor" d="M3.4 2.4h17.2A2.2 2.2 0 0 1 22.8 4.6v8.2a2.2 2.2 0 0 1-2.2 2.2H10.2L5.6 20.2v-5.2H3.4A2.2 2.2 0 0 1 1.2 12.8V4.6A2.2 2.2 0 0 1 3.4 2.4Z" />
        </svg>
        <span className="relative -mt-0.5 text-[6px] font-extrabold leading-none text-black">WOO</span>
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="currentColor" d={paths[id as keyof typeof paths]} />
    </svg>
  );
}

const pageSize = 7;
const pageCount = Math.ceil(serviceItems.length / pageSize);

function brandFor(id: string) {
  if (id in colors) return colors[id as keyof typeof colors];
  if (id === "Stitch") return "#4285F4";
  if (id === "REST") return "#2563EB";
  if (id === "BullMQ") return "#E11D48";
  if (id === "GPU inference") return "#76B900";
  return "#111111";
}

function brandTint(hex: string, alpha: number) {
  const value = Number.parseInt(hex.slice(1), 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export function ServiceCycle() {
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(true);
  const hovering = useRef(false);

  useEffect(() => {
    let fadeTimer = 0;
    const cycle = window.setInterval(() => {
      if (hovering.current) return;
      setShown(false);
      fadeTimer = window.setTimeout(() => {
        setPage((current) => (current + 1) % pageCount);
        setShown(true);
      }, 500);
    }, 5000);
    return () => {
      window.clearInterval(cycle);
      window.clearTimeout(fadeTimer);
    };
  }, []);

  const items = serviceItems.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div
      className={`service-cycle w-[16.5rem] space-y-4 transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}
      aria-live="polite"
      onMouseEnter={() => {
        hovering.current = true;
      }}
      onMouseLeave={() => {
        hovering.current = false;
      }}
    >
      {items.map((item) => {
        const brand = brandFor(item.id);
        return (
          <div
            key={item.id}
            className="service-option group relative flex w-full items-center gap-4 rounded-full py-1.5 pl-1.5 pr-5 transition-opacity duration-300"
            style={{ ["--brand" as string]: brand }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{ backgroundColor: brandTint(brand, 0.18) }}
            />
            <span
              className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: brand }}
            >
              <StackGlyph id={item.id} />
            </span>
            <p className="relative z-10 whitespace-nowrap text-lg" style={{ color: brand }}>{item.label}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function TechStack() {
  const [tip, setTip] = useState<Tip | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [bottomDuration, setBottomDuration] = useState(TOP_MARQUEE_SECONDS);

  useEffect(() => {
    function syncSpeeds() {
      const top = topRef.current;
      const bottom = bottomRef.current;
      if (!top || !bottom) return;
      const topWidth = top.scrollWidth;
      const bottomWidth = bottom.scrollWidth;
      if (topWidth <= 0 || bottomWidth <= 0) return;
      // Same px/s as the upper row: duration scales with track width.
      setBottomDuration(TOP_MARQUEE_SECONDS * (bottomWidth / topWidth));
    }

    syncSpeeds();
    window.addEventListener("resize", syncSpeeds);
    return () => window.removeEventListener("resize", syncSpeeds);
  }, []);

  return (
    <TipContext.Provider value={setTip}>
      <div className="mt-4 space-y-1">
        <Track trackRef={topRef}>
          <Row />
        </Track>
        <Track reverse trackRef={bottomRef} durationSec={bottomDuration}>
          <ToolsRow />
        </Track>
      </div>
      {tip ? (
        <span
          role="tooltip"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-full bg-neutral-950 px-2.5 py-1 text-xs font-medium text-white"
          style={{ left: tip.x, top: tip.y }}
        >
          {tip.label}
        </span>
      ) : null}
    </TipContext.Provider>
  );
}
