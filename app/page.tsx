import Link from "next/link";
import ProjectShowcase from "./components/ProjectShowcase";
import { SectionWash } from "./components/SectionWash";
import { HomeHero } from "./components/HomeHero";
import { ExperienceSection } from "./components/ExperienceSection";
import { ServicesSection } from "./components/ServicesSection";
import { ResultsCards } from "./components/ResultsCards";
import TechStack from "./components/TechStack";
import { AchievementsSection } from "./components/AchievementsSection";

const SHOW_RECENT_PROJECTS = false;

const partnerLogos = [
  { name: "Funded Trader Markets", src: "/images/clients/mono/funded-trader-markets.webp", height: "h-10 md:h-12", width: 420, heightPx: 120 },
  { name: "GLOBAL4EX", src: "/images/clients/mono/global4ex.png", height: "h-8 md:h-10", width: 412, heightPx: 80 },
  { name: "Funded Roll", src: "/images/clients/mono/funded-roll.png", height: "h-10 md:h-12", width: 440, heightPx: 96 },
  { name: "FundedSquad", src: "/images/clients/mono/fundedsquad.png", height: "h-8 md:h-10", width: 408, heightPx: 80 },
  { name: "University of Management and Technology", src: "/images/clients/mono/umt.webp", height: "h-12 md:h-14", width: 160, heightPx: 160 },
  { name: "Partner", src: "/images/clients/mono/partner-ar.webp", height: "h-12 md:h-14", width: 148, heightPx: 224 },
];

const clientResults = [
  { value: "300+", label: "Custom CRM systems built" },
  { value: "700+", label: "Business process automations" },
  { value: "40+", label: "SaaS products launched" },
  { value: "40%", label: "Average business cost after our systems" },
  { value: "20+", label: "Fintech projects delivered" },
  { value: "30+", label: "Payment gateway integrations" },
  { value: "10+", label: "Email automations that lift sales by up to 60%" },
];

export default function Home() {
  return (
    <div>
      <HomeHero />

      <section className="relative overflow-x-clip border-y border-[#dedede] py-14 md:py-16">
        <SectionWash />
        <div className="relative mx-auto w-full max-w-[1080px] px-8">
          <p className="mb-8 text-center text-[11px] font-medium tracking-[0.22em] text-neutral-400 uppercase md:mb-10">
            Names we have worked with
          </p>
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <div className="clients-marquee flex w-max items-center gap-14 md:gap-24">
              {[...partnerLogos, ...partnerLogos, ...partnerLogos].map((logo, index) => (
                <img
                  key={`${logo.name}-${index}`}
                  src={logo.src}
                  alt={index < partnerLogos.length ? logo.name : ""}
                  aria-hidden={index >= partnerLogos.length}
                  width={logo.width}
                  height={logo.heightPx}
                  className={`${logo.height} w-auto shrink-0 select-none object-contain opacity-45`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-x-clip border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-sm">
            <span className="signal-dot" aria-hidden="true" />
            Available for work
          </p>
          <p className="mt-6 serif-label">About Moiz Hassan</p>
          <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">About.</h2>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <svg className="absolute -right-1 top-6 h-5 w-5 text-neutral-800" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6L12 0z" />
              </svg>
              <img
                src="/images/about-stage.webp"
                alt="Moiz Hassan speaking on stage"
                width={900}
                height={1125}
                decoding="async"
                fetchPriority="low"
                className="aspect-[4/5] w-full -rotate-2 rounded-[28px] object-cover object-[center_18%] shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
              />
              <svg className="absolute -left-2 bottom-14 h-4 w-4 text-neutral-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6L12 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-serif text-4xl tracking-tight text-neutral-950 md:text-5xl">Hey, I&apos;m Moiz.</h3>
              <div className="mt-6 space-y-5 text-[15px] leading-7 text-neutral-800 md:text-base md:leading-8">
                <p>
                  I&apos;m <strong>COO at Xaibridge</strong>. I handle operations day to day: delivery timelines,
                  team capacity, client KPIs, and the systems that keep every project on track.
                </p>
                <p>
                  <strong>What we solved in the market is simple.</strong> Instead of paying a lot for big platforms that
                  force you into their rules, we <strong>build custom in-house systems</strong> around your requirements
                  at a much lower cost than popular tools in the market.
                </p>
                <p>
                  That means CRMs, workflows, and <strong>automations that remove daily problems and stress</strong> from
                  your team. Fewer tools to manage, clearer numbers, and software that matches how your business actually
                  runs. I work <strong>remote, on site, or hybrid</strong>, in any time zone.
                </p>
              </div>
              <div className="mt-8 flex items-end justify-between gap-6 border-t border-neutral-300 pt-5">
                <p className="flex items-center gap-2 text-sm text-neutral-800">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  COO @ Xaibridge · Lahore, Pakistan
                </p>
                <p className="flex items-end gap-2 leading-none">
                  <span className="font-serif text-5xl tracking-tight text-neutral-950">2019</span>
                  <span className="pb-1 text-[11px] leading-tight text-neutral-500">since<br />day one</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceSection />

      <ServicesSection />

      <section id="results" className="relative overflow-x-clip border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="serif-label">Results from the last 3 years</p>
          <h2 className="mt-2 max-w-3xl font-serif text-5xl tracking-tight text-neutral-950 md:text-6xl">
            Custom systems and automations that cut business cost.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700">
            We deliver CRM systems, SaaS products, fintech builds, payment gateways, and email automation for growing businesses.
          </p>
          <ResultsCards items={clientResults} />
        </div>
      </section>

      <section id="tools" className="relative overflow-x-clip border-b border-[#dedede]">
        <SectionWash tone="pink" />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="serif-label">Languages, platforms and products</p>
          <h2 className="mt-2 max-w-3xl font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-6xl">
            Tools we build with.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700">
            From Claude and Stripe to Custom Development, the languages behind the stack.
          </p>
          <div className="mt-10">
            <TechStack />
          </div>
        </div>
      </section>

      {/* Kept in codebase. Set SHOW_RECENT_PROJECTS to true to restore on the home page. */}
      {SHOW_RECENT_PROJECTS ? (
        <section id="latest-projects" className="relative border-b border-[#dedede]">
          <SectionWash />
          <div className="relative mx-auto max-w-[1080px] px-8 py-20">
            <h2 className="text-4xl font-medium tracking-tight">Recent client projects</h2>
            <ProjectShowcase />
            <div className="mt-12 text-center">
              <Link href="/projects" className="text-sm font-medium">
                View all projects ↗
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section id="education" className="relative overflow-x-clip border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="serif-label">Academic background</p>
          <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">Education.</h2>
          <div className="mt-12 border-t border-neutral-300 pt-8">
            <div className="flex items-start gap-6">
              <img
                src="/images/uopeople-mark.png"
                alt=""
                width={48}
                height={48}
                className="mt-1 h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h3 className="font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">Bachelor of Computer Science, BSCS</h3>
                <p className="mt-2 text-[15px] font-medium text-neutral-800">University of the People</p>
                <p className="mt-2 text-xs tracking-wide text-neutral-500">Nov 2026 - Present</p>
              </div>
            </div>
          </div>

          <div className="mt-28 md:mt-32">
            <AchievementsSection />
          </div>

          <p className="mt-28 md:mt-32 serif-label">Courses & credentials</p>
          <h2 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">Certifications.</h2>
          <div className="mt-12 divide-y divide-neutral-300 border-t border-neutral-300">
            <a
              href="https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6b0d328d01c77cc0751171a6_1796037495391_completion_certificate.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/mastercard-logo.svg" alt="" width={48} height={48} className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">Mastercard - Cybersecurity</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">Mastercard</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">
                  Nov 2026 · <span className="font-semibold text-neutral-950">Show credential ↗</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Security Awareness &amp; Training, Design Thinking &amp; Human-Centered Design, Strategic Planning, Data Visualization</span>
              </span>
            </a>
            <a
              href="https://www.theforage.com/completion-certificates/Z3pPDqCPapFTSGBgi/25RAqjzJnD3b8YPZv_Z3pPDqCPapFTSGBgi_6b0d328d01c77cc0751171a6_1796030006339_completion_certificate.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/ey-logo.svg" alt="" width={48} height={48} className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">EY - EY Technology Risk</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">EY</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">
                  Nov 2026 · <span className="font-semibold text-neutral-950">Show credential ↗</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Team Collaboration, Teamwork, Risk Assessment, Problem Solving</span>
              </span>
            </a>
            <a
              href="https://www.theforage.com/completion-certificates/dqdMvpBtAYYtbbNge/hYHYPu9opWBBtfipd_dqdMvpBtAYYtbbNge_6b0d328d01c77cc0751171a6_1796032132898_completion_certificate.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/kpmg-logo.svg" alt="" width={48} height={48} className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">KPMG U.S. - Career Catalyst: Advisory</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">KPMG US</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">
                  Nov 2026 · <span className="font-semibold text-neutral-950">Show credential ↗</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Business Advisory Services, Data Literacy, Research Skills, Hypothesis Development &amp; Testing, Information Literacy</span>
              </span>
            </a>
            <a
              href="https://omp.dub.ai/certificate/xsJaS4oy0Rf2"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/dff-logo.png" alt="" width={48} height={48} className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">One Million Prompters - Certificate of Completion</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">DUBAI FUTURE FOUNDATION</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">
                  Nov 2026 · <span className="font-semibold text-neutral-950">Show credential ↗</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Large Language Models (LLM), Prompt Engineering, Generative AI, Artificial Intelligence (AI)</span>
              </span>
            </a>
            <a
              href="https://gsp.ey.com/shared-certificate/4fd85e4921424c898a0fbaf7b67754b3"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/microsoft-logo.png" alt="" width={48} height={48} className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">AI Skills Passport</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">Microsoft</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">
                  Oct 2026 · <span className="font-semibold text-neutral-950">Show credential ↗</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Generative AI, Generative AI for Services Professionals, AI and Business and Entrepreneurship, AI Ethics</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
