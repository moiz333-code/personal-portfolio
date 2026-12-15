import Link from "next/link";
import type { CSSProperties } from "react";
import { services } from "app/data/services";
import { SectionWash } from "./SectionWash";
import { ServiceGlyph } from "./ServiceGlyph";

function ServiceIcon({ icon, color }: { icon: (typeof services)[number]["icon"]; color: string }) {
  return (
    <span
      aria-hidden="true"
      className="service-icon-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      style={
        {
          "--service-icon-color": color,
          backgroundColor: `${color}1A`,
          color,
        } as CSSProperties
      }
    >
      <ServiceGlyph icon={icon} size={19} />
    </span>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-x-clip border-b border-[#dedede]">
      <SectionWash />
      <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-28">
        <p className="serif-label">What we take on</p>
        <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">Services.</h2>
        <p className="mt-5 max-w-xl text-[15px] leading-7 text-neutral-700 md:text-base">
          Work we take from the first call to deploy. Each service says what ships and how long a first version takes. The
          through line is the same in all of them: build the thing you are currently renting. That is where the saving
          comes from, in the AI spend and the server bill at once, and again in the vendors charging per user.
        </p>

        <div className="mt-12 flex flex-col border-t border-neutral-300">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group -mx-2.5 block rounded-2xl border-b border-neutral-300 px-2.5 py-5 transition-colors hover:bg-black/[0.03] md:-mx-5 md:flex md:items-start md:gap-6 md:px-5 md:py-6"
            >
              <span className="mt-0.5 hidden md:block">
                <ServiceIcon icon={service.icon} color={service.color} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-3 md:block">
                  <span className="md:hidden">
                    <ServiceIcon icon={service.icon} color={service.color} />
                  </span>
                  <span className="font-serif text-[1.15rem] font-bold leading-tight text-neutral-950 md:text-[1.4rem]">
                    {service.title}
                  </span>
                </span>
                <span className="mt-3 block max-w-xl text-[14.5px] leading-relaxed text-neutral-700 md:mt-2 md:text-[14px]">
                  {service.summary}
                </span>
                <span className="mt-3 block text-[12px] leading-relaxed text-neutral-500 md:font-mono md:text-[10px] md:tracking-[0.05em]">
                  {service.timeline}
                </span>
                <span className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-black/[0.06] pl-4 pr-3.5 text-[13px] font-medium text-neutral-900 transition-colors group-hover:bg-black group-hover:text-white">
                  See what ships
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="service-row-chevron mt-1 hidden h-10 w-10 shrink-0 items-center justify-center self-center rounded-full text-neutral-400 ring-1 ring-black/10 transition-all group-hover:bg-black group-hover:text-white group-hover:ring-black md:flex"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
