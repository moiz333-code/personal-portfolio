import { siteMetadata } from "app/data/siteMetadata";
import { BookButton } from "./booking/BookButton";
import { SectionWash } from "./SectionWash";

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 10l4.5-2.5v9L15 14" />
      <rect x="3" y="6" width="12" height="12" rx="2.5" />
    </svg>
  );
}

function AiAgentsSticker() {
  return (
    <div className="relative">
      <span
        className="block whitespace-nowrap rounded-full border-[1.6px] border-[#1A1A1A] bg-[#DCEBFF] px-4 py-1.5 text-[13px] font-medium text-neutral-900 sm:px-5 sm:py-2 sm:text-[15px]"
      >
        AI Agents
      </span>
      <svg viewBox="0 0 40 40" fill="none" className="absolute -left-4 -top-6 w-8 sm:-left-5 sm:-top-7 sm:w-10" aria-hidden="true">
        <path d="M14 3c1 7.5 3 9.6 10.5 10.8C17 15 15 17 14 24.6 13 17 11 15 3.5 13.8 11 12.6 13 10.5 14 3Z" fill="#FFE38A" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.5 21c.5 3.4 1.5 4.4 4.8 5-3.3.6-4.3 1.6-4.8 5-.5-3.4-1.5-4.4-4.8-5 3.3-.6 4.3-1.6 4.8-5Z" fill="#FFE38A" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 30 30" fill="none" className="absolute -right-6 top-2 w-6 -scale-x-100 sm:-right-7 sm:top-3 sm:w-7" aria-hidden="true">
        <path d="M3 9c6-2.5 11-1.5 15 1.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 17c6-1.5 11-.5 16 3" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 25c4-.5 7 .5 10 2.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function CupSticker() {
  return (
    <svg viewBox="0 0 104 112" fill="none" className="w-[72px] sm:w-[88px]" aria-hidden="true">
      <path d="M39 31c-6.5-5.5 5.5-9.5-.5-16.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M51.5 28c-6.5-5.5 5.5-9.5-.5-16.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 31c-6.5-5.5 5.5-9.5-.5-16.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 89c25 9.5 53 9.8 78 .2-24.5 6.4-53 6.2-78-.2Z" fill="#DCEBFF" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78.5 49c13.5-1.2 15.8 9.8 10.4 15.2-3.3 3.3-8.7 3.7-13.5 2.6" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 41.5c17.5-1.8 35-1.9 52.5-.2-.6 16.9-3.9 30.8-11.6 38.7-4.6 4.7-24.5 4.9-29.4.1-7.9-7.7-11-21.6-11.5-38.6Z" fill="#FFE1EC" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28.2 44.6c15.8 3.4 32.5 3.4 49.2 0" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28.5 42.5c16 2.8 33 2.8 49 0-16.2-2.7-32.8-2.7-49 0Z" fill="#D9A273" stroke="#1A1A1A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 55.5a8.5 8.5 0 1 0 9.2 11.8 6.8 6.8 0 1 1-9.2-11.8Z" fill="#01411C" />
      <path d="m58.4 55.2 1 2.4 2.6.2-2 1.7.6 2.5-2.2-1.4-2.2 1.4.6-2.5-2-1.7 2.6-.2 1-2.4Z" fill="#01411C" />
    </svg>
  );
}

function CodeSticker() {
  return (
    <svg viewBox="0 0 112 92" fill="none" className="w-[84px] sm:w-[100px]" aria-hidden="true">
      <path d="M11 15.5c-.3-5 2.2-7.3 7-7.2l76.5.4c4.8.1 7 2.4 6.8 7.2l-.8 56.6c-.1 4.6-2.4 6.6-7 6.6l-75.8-.3c-4.7 0-6.8-2.1-6.9-6.7L11 15.5Z" fill="#DDF5EA" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.4 28.5c30-.8 60-.9 89.6-.2" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21" cy="18.5" r="2.8" fill="#FFB5C8" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="18.5" r="2.8" fill="#FFE38A" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="39" cy="18.5" r="2.8" fill="#9FE3C4" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 43.5 33.5 51 23 58.5" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39.5 59h14" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 44h26M62 53.5h18M62 63h22" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <path d="M104 4.5c.5 3 1.3 3.8 4.3 4.3-3 .5-3.8 1.3-4.3 4.3-.5-3-1.3-3.8-4.3-4.3 3-.5 3.8-1.3 4.3-4.3Z" fill="#FFE38A" stroke="#1A1A1A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FullStackSticker() {
  return (
    <div className="relative">
      <span className="block whitespace-nowrap rounded-full border-[1.6px] border-[#1A1A1A] bg-[#FFE1EC] px-4 py-1.5 text-[13px] font-medium text-neutral-900 sm:px-5 sm:py-2 sm:text-[15px]">
        Full-stack
      </span>
      <svg viewBox="0 0 30 40" fill="none" className="absolute -left-3 -top-7 w-6 sm:-left-4 sm:-top-8 sm:w-7" aria-hidden="true">
        <path d="M17.5 2.5 6 22.5h8.5L11 37.5l14.5-24H16.5l3-11h-2Z" fill="#FFE38A" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 30 30" fill="none" className="absolute -right-7 -top-2 w-6 sm:-right-8 sm:-top-3 sm:w-7" aria-hidden="true">
        <path d="M3 9c6-2.5 11-1.5 15 1.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 17c6-1.5 11-.5 16 3" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 25c4-.5 7 .5 10 2.5" stroke="#1A1A1A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function HomeHero() {
  return (
    <section id="home" className="relative -mt-24 overflow-x-clip pt-24">
      <SectionWash tone="hero" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1080px] flex-col items-center justify-center overflow-hidden px-8 py-16 text-center md:py-20">
        <div
          aria-hidden="true"
          className="hero-float hero-float-a pointer-events-none absolute left-8 top-[16%] hidden select-none lg:block xl:left-10"
        >
          <div className="origin-center scale-[0.82] xl:scale-100">
            <AiAgentsSticker />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-float hero-float-b pointer-events-none absolute right-8 top-[10%] hidden select-none lg:block xl:right-10"
        >
          <div className="origin-center scale-[0.82] xl:scale-100">
            <CupSticker />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-float hero-float-c pointer-events-none absolute bottom-[18%] left-8 hidden select-none lg:block xl:left-10"
        >
          <div className="origin-center scale-[0.82] xl:scale-100">
            <CodeSticker />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-float hero-float-d pointer-events-none absolute bottom-[20%] right-8 hidden select-none lg:block xl:right-10"
        >
          <div className="origin-center scale-[0.82] xl:scale-100">
            <FullStackSticker />
          </div>
        </div>

        <h1 className="max-w-[920px] font-serif text-[clamp(2.75rem,8vw,5.75rem)] font-black leading-[0.95] tracking-tight text-neutral-950">
          M Moiz Hassan.
        </h1>

        <p className="mt-8 max-w-xl text-pretty text-base leading-7 text-neutral-600 md:text-lg md:leading-8">
          We <strong className="font-semibold text-neutral-950">automate work that used to take a team.</strong>{" "}
          Cut <strong className="font-semibold text-neutral-950">hidden system costs</strong> most businesses never notice.{" "}
          Custom <strong className="font-semibold text-neutral-950">AI systems</strong>, the backend under them, and a
          clean frontend on top.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <BookButton className="inline-flex items-center gap-2.5 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:bg-neutral-800">
            <CameraIcon />
            Let&apos;s talk
            <span aria-hidden="true" className="text-white/70">
              ›
            </span>
          </BookButton>

          <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/90 px-2 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur">
            <a
              href={siteMetadata.email}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 6h16v12H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a
              href={siteMetadata.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4.75 7.75A3 3 0 0 1 7.75 4.75h8.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3h-8.5a3 3 0 0 1-3-3v-8.5Z" />
                <path d="M10.75 16.25V14a2.25 2.25 0 0 1 4.5 0v2.25M10.75 11.75v4.5M7.75 11.75v4.5M7.75 8.75v.5" />
              </svg>
            </a>
            <a
              href={siteMetadata.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
