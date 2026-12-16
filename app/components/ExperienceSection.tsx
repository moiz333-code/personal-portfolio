"use client";

import { useState } from "react";
import { experiences, type ExperienceItem } from "app/data/experience";
import { SectionWash } from "./SectionWash";

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
        open ? "border-neutral-800 text-neutral-900" : "border-neutral-300 text-neutral-500"
      }`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

function CompanyMark({ item }: { item: ExperienceItem }) {
  if (item.logo) {
    return (
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl">
        <img src={item.logo} alt="" width={48} height={48} className="h-full w-full object-cover" />
      </span>
    );
  }

  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-neutral-100 text-sm font-semibold text-neutral-700">
      {item.logoLetter || item.company.slice(0, 1)}
    </span>
  );
}

export function ExperienceSection() {
  const [openId, setOpenId] = useState(experiences[0]?.id ?? "");

  return (
    <section id="work" className="relative overflow-x-clip border-b border-[#dedede]">
      <SectionWash tone="pink" />
      <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-28">
        <p className="serif-label">Where we have worked</p>
        <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">Experience.</h2>

        <div className="mt-12 border-t border-neutral-300">
          {experiences.map((item) => {
            const open = openId === item.id;
            return (
              <div key={item.id} className="border-b border-neutral-300">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? "" : item.id)}
                  aria-expanded={open}
                  className="group flex w-full items-start gap-4 py-7 text-left md:gap-6"
                >
                  <span className="mt-0.5 hidden md:block">
                    <CompanyMark item={item} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="mb-3 flex items-center gap-3 md:hidden">
                      <CompanyMark item={item} />
                      <span className="font-mono text-[11px] text-neutral-500">{item.period}</span>
                      <span className="ml-auto">
                        <Chevron open={open} />
                      </span>
                    </span>

                    <span className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-serif text-[19px] font-semibold text-neutral-950 md:text-xl">{item.title}</span>
                      <span className="text-sm text-neutral-500">at</span>
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="font-serif text-[19px] font-semibold text-neutral-950 underline-offset-2 transition hover:underline md:text-xl"
                        >
                          {item.company}
                        </a>
                      ) : (
                        <span className="font-serif text-[19px] font-semibold text-neutral-950 md:text-xl">{item.company}</span>
                      )}
                    </span>

                    <span className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="hidden font-mono text-[11px] text-neutral-500 md:inline">{item.period}</span>
                      <span className="hidden text-neutral-400 md:inline">·</span>
                      <span className="font-mono text-[11px] tracking-[0.05em] text-neutral-500 md:text-[10px]">{item.location}</span>
                      <span className="text-neutral-400">·</span>
                      <span className="font-mono text-[11px] tracking-[0.05em] text-neutral-500 md:text-[10px]">{item.type}</span>
                    </span>

                    <span className="block max-w-xl text-[14.5px] leading-relaxed text-neutral-700 md:text-[14px]">{item.summary}</span>
                  </span>

                  <span className="mt-1 hidden md:block">
                    <Chevron open={open} />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-0 md:pl-16">
                      <ul className="flex flex-col gap-2.5">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-neutral-700 md:text-[14px]">
                            <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-800" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-neutral-300 px-2.5 py-1 font-mono text-[10px] tracking-[0.05em] text-neutral-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
