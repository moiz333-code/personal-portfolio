import Link from "next/link";
import { BookButton } from "./components/booking/BookButton";
import { fetchAndSortBlogPosts } from "./lib/utils";
import ProjectShowcase, { HeroMonitorStage } from "./components/ProjectShowcase";
import TechStack, { ServiceCycle } from "./components/TechStack";
import { ReviewSlider } from "./components/ReviewSlider";
import { SectionWash } from "./components/SectionWash";
import { RadiateHeading } from "./components/RadiateHeading";

const logos = ["Luminar", "45 Degrees", "Codecraft", "Frequency", "Oasis", "Northwind"];

const clientResults = [
  { value: "300+", label: "CRMs" },
  { value: "700+", label: "CRM automations" },
  { value: "40+", label: "SaaS products" },
  { value: "40%", label: "Business cost reduced to this" },
  { value: "20+", label: "Fintech projects" },
  { value: "30+", label: "Payment gateways and solutions" },
  { value: "10+", label: "Email automations that lift sales by up to 60%" },
];

const reviews = [
  {
    quote: "The new site cut our customer support tickets in half. It's been a game-changer for us.",
    name: "Martina Martinez",
    role: "Customer Manager at SupportEase",
  },
  {
    quote: "Working with Moiz felt like having a service partner who understood the brief and shipped the work further than we expected.",
    name: "Thomas Weber",
    role: "Co-founder of KYMA",
  },
  {
    quote: "Our website conversion rate improved significantly thanks to Moiz's expertise.",
    name: "Ben Harper",
    role: "CTO of Nexus",
  },
  {
    quote: "The new build changed how the brand shows up. We've seen a 30% increase in engagement since launch.",
    name: "Emma Kraft",
    role: "CMO of TechVista",
  },
];

const faqs = [
  {
    q: "How long does a typical project take to complete?",
    a: "Timelines depend on the service. A focused build can take 2-3 weeks, while a larger product can take 1-2 months. You get a clear estimate after the first call.",
  },
  {
    q: "Can you work with my existing brand and product?",
    a: "Yes. New work stays aligned with the brand, store, or product you already have.",
  },
  {
    q: "What makes the way you deliver a service different?",
    a: "You stay in the work at every stage, so the result matches the brief and still ships as a finished service.",
  },
  {
    q: "Do you offer ongoing support after the project is completed?",
    a: "Yes. Minor adjustments and questions are included for 30 days after delivery. Longer support can be arranged.",
  },
  {
    q: "How do you handle confidentiality and intellectual property rights?",
    a: "Client information stays confidential. When the project is complete, you own the finished work.",
  },
];

export default async function Home() {
  const posts = (await fetchAndSortBlogPosts()).slice(0, 3);

  return (
    <div>
      <section id="about" className="relative border-t border-[#dedede]">
        <SectionWash tone="hero" />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-sm">
            <span className="signal-dot" aria-hidden="true" />
            Available for work
          </p>
          <p className="mt-6 font-serif text-lg italic text-neutral-500">How I got here</p>
          <h1 className="mt-2 font-serif text-5xl tracking-tight text-neutral-950 md:text-7xl">About.</h1>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <svg className="absolute -right-1 top-6 h-5 w-5 text-neutral-800" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6L12 0z" />
              </svg>
              <img
                src="/images/about-stage.jpg"
                alt="Moiz Hassan speaking on stage"
                className="aspect-[4/5] w-full -rotate-2 rounded-[28px] object-cover object-[center_18%] shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
              />
              <svg className="absolute -left-2 bottom-14 h-4 w-4 text-neutral-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6L12 0z" />
              </svg>
            </div>
            <div>
              <h2 className="font-serif text-4xl tracking-tight text-neutral-950 md:text-5xl">Hey, I&apos;m Moiz.</h2>
              <div className="mt-6 space-y-5 text-[15px] leading-7 text-neutral-800 md:text-base md:leading-8">
                <p>I was making logos, posts, and brand work in <strong>2019</strong>, before the websites. The paid jobs started on design contests and cold outreach, one brief at a time.</p>
                <p>Then <strong>WordPress and Shopify</strong>, a site or a store a client could launch, and after that the UI work and the campaigns. A rough page would come in, and I would ship the version people could actually use.</p>
                <p>Since 2024 I have been <strong>COO at Xaibridge</strong>, delivering websites, stores, and product builds. The question on each job is what has to ship, and when. I work <strong>remote, on site or hybrid</strong>, in any time zone.</p>
              </div>
              <div className="mt-8 flex items-end justify-between gap-6 border-t border-neutral-300 pt-5">
                <p className="flex items-center gap-2 text-sm text-neutral-800">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  COO @ Xaibridge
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

      <section className="border-y border-[#dedede]">
        <div className="mx-auto flex max-w-[1080px] flex-col items-center gap-6 px-8 py-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                { src: "/images/clients/outdoor.jpg", position: "54% 18%", size: "165% auto" },
                { src: "/images/clients/car.jpg", position: "50% 46%", size: "140% auto" },
                { src: "/images/clients/blazer.jpg", position: "50% 12%", size: "200% auto" },
              ].map((client) => (
                <span
                  key={client.src}
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border-2 border-white bg-no-repeat"
                  style={{ backgroundImage: `url(${client.src})`, backgroundPosition: client.position, backgroundSize: client.size }}
                />
              ))}
            </div>
            <div>
              <p className="text-sm tracking-widest text-amber-500">★★★★★</p>
              <p className="text-sm text-neutral-600">99+ Happy clients</p>
            </div>
          </div>
          <div className="overflow-hidden md:flex-1">
            <div className="px-marquee flex w-max gap-12">
              {[...logos, ...logos].map((logo, index) => (
                <span key={`${logo}-${index}`} className="text-lg font-medium text-neutral-400">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="relative border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="font-serif text-lg italic text-neutral-500">The last 3 years</p>
          <h2 className="mt-2 max-w-3xl font-serif text-5xl tracking-tight text-neutral-950 md:text-6xl">
            Quality services delivered for clients.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700">
            CRM systems, SaaS products, fintech builds, payment gateways, and email automation shipped for client businesses.
          </p>
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {clientResults.map((item, index) => (
              <div
                key={item.label}
                className={`rounded-3xl border border-black/10 bg-white p-6 ${index < 4 ? "lg:col-span-3" : "lg:col-span-4"} ${index === clientResults.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <dt className="font-serif text-4xl tracking-tight text-neutral-950 md:text-5xl">{item.value}</dt>
                <dd className="mt-2 text-sm leading-5 text-neutral-600">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="relative border-b border-[#dedede]">
        <SectionWash tone="pink" />
        <div className="relative mx-auto max-w-[1080px] px-8 py-20">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="max-w-lg text-5xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                <span className="text-neutral-400">Services that</span>
                <span className="block">supercharge your</span>
                <span className="block">business.</span>
              </h2>
              <p className="mt-16 text-sm text-neutral-800">Our Tech Stack</p>
              <TechStack />
            </div>
            <div className="lg:justify-self-end">
              <ServiceCycle />
            </div>
          </div>
          <div className="mt-20 grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <RadiateHeading className="max-w-xl text-5xl font-medium leading-[0.98] tracking-tight text-neutral-950 md:text-7xl">
                Services that deliver results.
              </RadiateHeading>
              <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
                Websites, stores, and product builds that bring in customers and turn them into sales. One service, scoped to the job, ready to launch.
              </p>
              <div className="mt-8">
                <BookButton className="inline-flex items-center gap-3 rounded-full bg-black py-2 pl-2 pr-5 text-sm text-white">
                  <img src="/images/dp.jpg" alt="" className="h-8 w-8 rounded-full object-cover object-top" />
                  Book a call with me
                </BookButton>
              </div>
            </div>
            <HeroMonitorStage />
          </div>
        </div>
      </section>

      <section id="work" className="relative border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-20">
        <h2 className="text-4xl font-medium tracking-tight">Latest Projects</h2>
        <ProjectShowcase />
        <div className="mt-12 text-center">
          <Link href="/projects" className="text-sm font-medium">
            View all my projects ↗
          </Link>
        </div>
        </div>
      </section>

      <ReviewSlider />

      <section id="education" className="relative border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16 md:py-20">
          <p className="font-serif text-lg italic text-neutral-500">Academic background</p>
          <h2 className="mt-2 font-serif text-5xl tracking-tight text-neutral-950 md:text-7xl">Education.</h2>
          <div className="mt-12 border-t border-neutral-300 pt-8">
            <div className="flex items-start gap-6">
              <img
                src="/images/uopeople-mark.png"
                alt=""
                className="mt-1 h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h3 className="font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">Bachelor of Computer Science, BSCS</h3>
                <p className="mt-2 text-[15px] font-medium text-neutral-800">University of the People</p>
                <p className="mt-2 text-xs tracking-wide text-neutral-500">Nov 2026 — Present</p>
              </div>
            </div>
          </div>

          <p className="mt-20 font-serif text-lg italic text-neutral-500">Courses & credentials</p>
          <h2 className="mt-2 font-serif text-5xl tracking-tight text-neutral-950 md:text-7xl">Certifications.</h2>
          <div className="mt-12 divide-y divide-neutral-300 border-t border-neutral-300">
            <a
              href="https://omp.dub.ai/certificate/xsJaS4oy0Rf2"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/dff-logo.png" alt="" className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">One Million Prompters - Certificate of Completion</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">DUBAI FUTURE FOUNDATION</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">Nov 2026 · Show credential ↗</span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Large Language Models (LLM), Prompt Engineering, Generative AI, Artificial Intelligence (AI)</span>
              </span>
            </a>
            <a
              href="https://gsp.ey.com/shared-certificate/4fd85e4921424c898a0fbaf7b67754b3"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-6 py-8"
            >
              <img src="/images/microsoft-logo.png" alt="" className="mt-1 h-12 w-12 shrink-0 object-contain" />
              <span>
                <span className="block font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">AI Skills Passport</span>
                <span className="mt-2 block text-[15px] font-medium text-neutral-800">Microsoft</span>
                <span className="mt-2 block text-xs tracking-wide text-neutral-500">Oct 2026 · Show credential ↗</span>
                <span className="mt-2 block text-[11px] leading-5 tracking-wide text-neutral-500">Generative AI, Generative AI for Services Professionals, AI and Business and Entrepreneurship, AI Ethics</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="reviews" className="relative border-b border-[#dedede]">
        <SectionWash tone="pink" />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16">
        <h2 className="text-4xl font-medium tracking-tight">Hear from what my clients have to say.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article key={review.name} className="rounded-3xl border border-black/10 bg-white p-6">
              <p className="text-base leading-7">{review.quote}</p>
              <p className="mt-5 text-sm font-medium">{review.name}</p>
              <p className="text-sm text-neutral-500">{review.role}</p>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section id="faq" className="relative border-b border-[#dedede]">
        <SectionWash />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16">
        <h2 className="text-4xl font-medium tracking-tight">Your questions answered.</h2>
        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((item, index) => (
            <details key={item.q} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-4 text-lg [&::-webkit-details-marker]:hidden">
                <span className="text-sm text-neutral-400">0{index + 1}</span>
                <span className="flex-1">{item.q}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-transform duration-200 group-open:rotate-180">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl pl-8 pr-12 text-sm leading-6 text-neutral-600">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-black px-6 py-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-medium">Still not sure? Book a free discovery call.</h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">Learn more about how I work and how I can help you and your business take the next step.</p>
          </div>
          <BookButton className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-sm text-black md:mt-0">
            Schedule Now
          </BookButton>
        </div>
        </div>
      </section>

      <section className="relative border-b border-[#dedede]">
        <SectionWash tone="pink" />
        <div className="relative mx-auto max-w-[1080px] px-8 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight">From my blog, notes on the work.</h2>
          <Link href="/blog" className="text-sm">View All</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="rounded-3xl border border-black/10 bg-white p-5">
              <p className="text-xs text-neutral-500">
                {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <h3 className="mt-3 text-xl font-medium leading-snug">{post.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-600">{post.summary}</p>
            </Link>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
