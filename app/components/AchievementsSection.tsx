const primary = [
  {
    n: "01",
    title: "Trade-evaluation engine taken from 1K to 1M+ checks an hour",
    detail: "Cost per user $5-10 to $0.24",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 19a7 7 0 1 0-7-7" strokeLinecap="round" />
        <path d="M12 12l4.5-2.5" strokeLinecap="round" />
        <path d="M4 16.5l2.2-.4.9 2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "KYC brought in-house off a vendor, ~$3 a verification to ~$0.001",
    detail: "200K+ verifications a day",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
        <path d="M9.2 12.2l1.8 1.8 3.8-3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "One org's token use cut from ~100B a month to ~10B",
    detail: "Same output",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M4 8l4 4 3-5 4 7 5-9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "04",
    title: "About $102M taken out of client cost in two years",
    detail: "Our maths at Xaibridge: vendor bills replaced, token spend cut, infrastructure sized down",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

const secondary = [
  {
    title: "Review team went from about 1,023 people to 5",
    detail: "Same trade-evaluation work",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <circle cx="9" cy="8" r="2.5" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4.5 18c.6-2.4 2.4-3.5 4.5-3.5s3.9 1.1 4.5 3.5" strokeLinecap="round" />
        <path d="M13.5 18c.4-1.6 1.5-2.4 3-2.4 1.2 0 2.2.6 2.8 1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "notebookllama · 63 stars",
    detail: "Open source",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 3.5l2.2 4.5 5 .7-3.6 3.5.9 5L12 15.4 7.5 17.2l.9-5L4.8 8.7l5-.7L12 3.5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "agent-caption · 22 stars",
    detail: "Open source",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 3.5l2.2 4.5 5 .7-3.6 3.5.9 5L12 15.4 7.5 17.2l.9-5L4.8 8.7l5-.7L12 3.5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "stepmold, agent-eyes and thinktank",
    detail: "Open source",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M14.7 6.3a3 3 0 0 0 2.9 2.9l1.7 1.7-4.2 4.2-1.7-1.7a3 3 0 0 0-2.9-2.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 19l4.2-4.2" strokeLinecap="round" />
        <path d="M12.5 7.5l4 4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Researching optimizer efficiency for LLM training",
    detail: "Ongoing",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M9 3h6M10 3v5.5L6.5 18a2.8 2.8 0 0 0 2.5 4h6a2.8 2.8 0 0 0 2.5-4L14 8.5V3" strokeLinejoin="round" />
        <path d="M8.5 14h7" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

export function AchievementsSection() {
  return (
    <div>
      <p className="serif-label">What we have shipped</p>
      <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">Achievements.</h2>

      <ol className="mt-12 border-t border-neutral-300">
        {primary.map((item) => (
          <li key={item.n} className="border-b border-neutral-300 py-8">
            <div className="flex items-start gap-4 md:gap-6">
              <span className="w-12 shrink-0 font-serif text-2xl font-semibold tracking-tight text-neutral-950 md:w-14 md:text-3xl">
                {item.n}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-2xl leading-snug tracking-tight text-neutral-950 md:text-[1.75rem]">
                  {item.title}
                </p>
                <p className="mt-3 font-mono text-[11px] leading-5 tracking-wide text-neutral-500">{item.detail}</p>
              </div>
              <span className="mt-1 hidden shrink-0 text-neutral-800 sm:block">{item.icon}</span>
            </div>
          </li>
        ))}
      </ol>

      <ul className="border-b border-neutral-300">
        {secondary.map((item) => (
          <li key={item.title} className="border-t border-neutral-300 py-6 first:border-t-0">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 shrink-0 text-neutral-800">{item.icon}</span>
              <div className="min-w-0">
                <p className="font-serif text-xl leading-snug tracking-tight text-neutral-950 md:text-2xl">
                  {item.title}
                </p>
                <p className="mt-2 font-mono text-[11px] leading-5 tracking-wide text-neutral-500">{item.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
