import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookButton } from "app/components/booking/BookButton";
import { SectionWash } from "app/components/SectionWash";
import { ServiceHeroCard } from "app/components/ServiceHeroCard";
import { JsonLd, personId } from "app/components/JsonLd";
import { siteMetadata } from "app/data/siteMetadata";
import { serviceSeoTitles } from "app/data/serviceSeo";
import { serviceProofs } from "app/data/serviceProofs";
import { getAdjacentServices, getService, services } from "app/data/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: serviceSeoTitles[service.slug] ?? service.title,
    description: service.summary,
    openGraph: {
      title: serviceSeoTitles[service.slug] ?? service.title,
      description: service.summary,
      url: `/services/${service.slug}`,
      siteName: "M Moiz Hassan",
      images: ["/images/profile.webp"],
    },
  };
}

function CameraIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const { prev, next, position } = getAdjacentServices(slug);
  const proof = serviceProofs[service.slug];

  const url = `${siteMetadata.siteUrl}/services/${service.slug}`;

  return (
    <div className="relative">
      <JsonLd
        graph={[
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: serviceSeoTitles[service.slug] ?? service.title,
            description: service.summary,
            url,
            provider: { "@type": "Organization", name: "Xaibridge", url: "https://xaibridge.com", founder: { "@id": personId } },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "M Moiz Hassan", item: siteMetadata.siteUrl },
              { "@type": "ListItem", position: 2, name: service.title, item: url },
            ],
          },
        ]}
      />
      <SectionWash tone="hero" />
      <div className="relative mx-auto max-w-[1080px] px-5 pb-20 pt-8 sm:px-8 md:pb-28 md:pt-10">
        <Link
          href="/#services"
          aria-label="Back to services"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-neutral-700 transition hover:bg-white hover:text-neutral-950"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>

        <div className="mb-10 mt-10">
          <p className="mb-4 serif-label">What we take on</p>
          <h1
            className="font-serif font-bold tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)", lineHeight: 0.92 }}
          >
            {service.title}.
          </h1>
          <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
            {serviceSeoTitles[service.slug] ?? "Built by us, start to deploy"}
          </p>
        </div>

        <ServiceHeroCard service={service} />

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_280px] md:gap-16">
          <div className="flex min-w-0 flex-col gap-10">
            {proof ? (
              <div
                className="flex items-start gap-2 rounded-xl px-4 py-3"
                style={{ background: "rgba(10,10,10,0.055)", border: "1px solid rgba(10,10,10,0.09)" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="mt-0.5 shrink-0 text-neutral-500"
                  aria-hidden="true"
                >
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
                <span className="text-[13px] font-medium leading-relaxed text-neutral-700">{proof}</span>
              </div>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <h2 className="mono-label !text-[9px] tracking-[0.22em] text-neutral-400">Why this gets built</h2>
              <p className="text-[14px] leading-[1.75] text-neutral-700">{service.why}</p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="mono-label !text-[9px] tracking-[0.22em] text-neutral-400">What we build</h2>
              <ul className="flex flex-col gap-3">
                {service.build.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: service.color }}
                    />
                    <span className="text-[14px] leading-[1.75] text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="mono-label !text-[9px] tracking-[0.22em] text-neutral-400">How long it takes</h2>
              <p className="text-[14px] leading-[1.75] text-neutral-700">{service.timeline}</p>
              <p className="text-[13.5px] leading-[1.75] text-neutral-500">{service.next}</p>
            </div>
          </div>

          <aside className="flex flex-col gap-7 md:sticky md:top-28 md:pt-1">
            <div>
              <h2 className="mono-label mb-3 !text-[9px] tracking-[0.22em] text-neutral-400">What ships</h2>
              <ul className="flex flex-col">
                {service.ships.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-neutral-300 py-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[8px] h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: service.color }}
                    />
                    <span className="text-[13px] leading-relaxed text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mono-label mb-3 !text-[9px] tracking-[0.22em] text-neutral-400">Tech stack</h2>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full px-3 py-1.5 font-mono text-[10px] text-neutral-600"
                    style={{ background: "rgba(10,10,10,0.07)", border: "1px solid rgba(10,10,10,0.11)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <h2 className="mono-label mb-1 !text-[9px] tracking-[0.22em] text-neutral-400">Next step</h2>
              <BookButton className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0a0a0a] px-5 py-2.5 text-[13px] font-medium text-[#edeee1] shadow-[0_8px_20px_-10px_rgba(10,10,10,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors hover:bg-[#242424]">
                <CameraIcon />
                Let&apos;s talk, 30 minutes
              </BookButton>
            </div>
          </aside>
        </div>

        <div
          className="mt-16 flex flex-col gap-6 rounded-2xl px-6 py-7 md:flex-row md:items-center md:justify-between md:px-10 md:py-9"
          style={{ background: "rgba(10, 10, 10, 0.055)", border: "1px solid rgba(10, 10, 10, 0.09)" }}
        >
          <div className="max-w-lg">
            <p className="font-serif font-bold leading-tight text-neutral-950" style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.6rem)" }}>
              Need this built?
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-neutral-600">
              Tell us what you are running and where it breaks. Half an hour is usually enough for us to say what it takes
              and what we would do first.
            </p>
          </div>
          <BookButton className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#0a0a0a] px-5 py-2.5 text-[13px] font-medium text-[#edeee1] shadow-[0_8px_20px_-10px_rgba(10,10,10,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors hover:bg-[#242424]">
            <CameraIcon />
            Book a call
          </BookButton>
        </div>

        <div className="mt-12 flex items-center justify-between gap-3 border-t border-neutral-300 pt-8">
          <Link href={`/services/${prev!.slug}`} className="group flex min-w-0 max-w-[42%] items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition group-hover:bg-black group-hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] tracking-[0.14em] text-neutral-400 uppercase">Previous</span>
              <span className="mt-0.5 block truncate font-serif text-[15px] text-neutral-950 md:text-lg">{prev!.title}</span>
            </span>
          </Link>

          <p className="shrink-0 font-mono text-[11px] text-neutral-400">
            {String(position).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
          </p>

          <Link href={`/services/${next!.slug}`} className="group flex min-w-0 max-w-[42%] items-center justify-end gap-3 text-right">
            <span className="min-w-0">
              <span className="block text-[10px] tracking-[0.14em] text-neutral-400 uppercase">Next</span>
              <span className="mt-0.5 block truncate font-serif text-[15px] text-neutral-950 md:text-lg">{next!.title}</span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition group-hover:bg-black group-hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
