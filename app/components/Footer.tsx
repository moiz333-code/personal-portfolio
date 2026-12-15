"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteMetadata } from "app/data/siteMetadata";
import { SpeakDock } from "./SpeakDock";
import { SectionWash } from "./SectionWash";
import { BookButton } from "./booking/BookButton";

const contactRows = [
  { label: "Email", value: "contact@mmoizhassan.com", href: siteMetadata.email },
  { label: "LinkedIn", value: "/in/mmoizhassan", href: siteMetadata.linkedin },
  { label: "X", value: "@mmoizhassan", href: siteMetadata.x },
  { label: "Location", value: "Lahore, Pakistan" },
  { label: "Availability", value: "Remote, on site or hybrid · any time zone" },
] as const;

export function Footer(): JSX.Element {
  const pathname = usePathname();
  const showContactBlock = pathname === "/" || pathname.startsWith("/contact");

  return (
    <footer className="relative overflow-x-clip border-t border-[#dedede] text-neutral-950 dark:border-[#2a2a2e] dark:text-neutral-100">
      {showContactBlock ? (
        <>
          <SectionWash />
          <div id="contact" className="relative mx-auto max-w-[1080px] scroll-mt-28 px-8 py-16 md:py-20">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-sm text-neutral-500">Let&apos;s</p>
                <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
                  Build your next system together.
                </h2>
              </div>
              <BookButton className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M15 10l4.5-2.5v9L15 14" />
                  <rect x="3" y="7" width="12" height="10" rx="2" />
                </svg>
                Let&apos;s talk, 30 minutes
              </BookButton>
            </div>

            <ul className="mt-14 divide-y divide-neutral-300 border-y border-neutral-300">
              {contactRows.map((row) => {
                const body = (
                  <>
                    <span className="flex items-center gap-3 text-neutral-950">
                      <ContactIcon name={row.label} />
                      {row.label}
                    </span>
                    <span className="flex items-center gap-2 text-right text-neutral-700">
                      {row.value}
                      {"href" in row ? <span aria-hidden>↗</span> : null}
                    </span>
                  </>
                );
                const rowClass =
                  "flex items-center justify-between gap-6 py-4 text-sm transition-colors hover:bg-black/[0.03]";
                return (
                  <li key={row.label}>
                    {"href" in row ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={rowClass}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={rowClass}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      ) : null}

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-8 py-5 font-mono text-[11px] tracking-wide text-neutral-600 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <Link href="/" className="font-serif text-base font-semibold tracking-tight text-neutral-950">
            moiz.
          </Link>
          <Link href="/blog" className="hover:text-neutral-950">
            Blog
          </Link>
          <p className="sm:flex-1 sm:text-center">Lahore, Pakistan · Remote, any time zone</p>
          <p>© 2026 M Moiz Hassan</p>
        </div>
      </div>
      <SpeakDock />
    </footer>
  );
}

function ContactIcon({ name }: { name: (typeof contactRows)[number]["label"] }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    "aria-hidden": true as const,
  };
  if (name === "Email") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.23 0z" />
      </svg>
    );
  }
  if (name === "X") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    );
  }
  if (name === "Location") {
    return (
      <svg {...common}>
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 1.5" />
    </svg>
  );
}
