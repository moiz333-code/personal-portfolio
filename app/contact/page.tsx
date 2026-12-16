import type { Metadata } from "next";
import { BookButton } from "@/app/components/booking/BookButton";
import { siteMetadata } from "app/data/siteMetadata";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact M Moiz Hassan, Co-Founder & COO at Xaibridge in Lahore, Pakistan: email, LinkedIn, X, or a 30-minute call.",
};

export default function ContactPage() {
  return (
    <div className="relative mx-auto max-w-[1240px] px-6 pb-16">
      <div className="relative space-y-16">
        <section className="mx-auto mt-14 max-w-[680px] px-2 sm:px-4">
          <p className="serif-label">Let&apos;s connect</p>
          <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-neutral-950 sm:text-6xl md:text-7xl">
            Get in touch.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700 sm:text-lg">
            Hire us for remote, on-site, or hybrid work in any time zone. We build custom CRMs, AI agents, prop firm platforms, payment systems and e-commerce. Need a fast launch? Tell us what you need and when it has to go live.
          </p>
          <BookButton className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3v4M16 3v4M4 10h16" />
            </svg>
            Let&apos;s talk, 30 minutes
          </BookButton>
        </section>

        <DirectContact />
      </div>
    </div>
  );
}

function DirectContact() {
  const rows = [
    { label: "Email", value: "contact@mmoizhassan.com", href: siteMetadata.email, icon: "mail" },
    { label: "LinkedIn", value: "/in/mmoizhassan", href: siteMetadata.linkedin, icon: "linkedin" },
    { label: "X", value: "@mmoizhassan", href: siteMetadata.x, icon: "x" },
    { label: "Location", value: "Lahore, Pakistan", icon: "pin" },
    { label: "Availability", value: "Remote, on site or hybrid · any time zone", icon: "clock" },
  ] as const;

  return (
    <section className="mx-auto max-w-[680px] px-2 sm:px-4">
      <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Or contact us directly</p>
      <ul className="mt-6 divide-y divide-neutral-300 border-y border-neutral-300">
        {rows.map((row) => {
          const body = (
            <>
              <span className="flex items-center gap-3">
                <ContactIcon name={row.icon} />
                {row.label}
              </span>
              <span className="flex items-center gap-2 text-right text-neutral-700">
                {row.value}
                {"href" in row ? <ExternalArrow /> : null}
              </span>
            </>
          );
          const rowClass = "flex items-center justify-between gap-6 px-3 py-4 text-sm transition-colors duration-200 hover:bg-[#e8e6e1]";
          return (
            <li key={row.label} className="-mx-3">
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
    </section>
  );
}

function ContactIcon({ name }: { name: "mail" | "linkedin" | "x" | "pin" | "clock" }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, "aria-hidden": true } as const;
  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.23 0z" />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 2" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}
