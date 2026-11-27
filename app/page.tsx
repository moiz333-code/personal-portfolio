import Link from "next/link";
import { fetchAndSortBlogPosts } from "./lib/utils";
import { resumeData } from "./components/Resume";
import ProjectShowcase, { HeroMonitorStage } from "./components/ProjectShowcase";
import TechStack, { ServiceCycle } from "./components/TechStack";
import { ReviewSlider } from "./components/ReviewSlider";

const logos = ["Luminar", "45 Degrees", "Codecraft", "Frequency", "Oasis", "Northwind"];

const reviews = [
  {
    quote: "The new UI design cut our customer support tickets in half. It's been a game-changer for us.",
    name: "Martina Martinez",
    role: "Customer Manager at SupportEase",
  },
  {
    quote: "Working with Moiz felt like having a seasoned design partner who truly understood our vision and brought it to life in ways we hadn't even imagined.",
    name: "Thomas Weber",
    role: "Co-founder of KYMA",
  },
  {
    quote: "Our website conversion rate improved significantly thanks to Moiz's expertise.",
    name: "Ben Harper",
    role: "CTO of Nexus",
  },
  {
    quote: "The redesign transformed our brand image. We've seen a 30% increase in engagement since launch.",
    name: "Emma Kraft",
    role: "CMO of TechVista",
  },
];

const faqs = [
  {
    q: "How long does a typical project take to complete?",
    a: "Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.",
  },
  {
    q: "Can you work with my existing brand and designs?",
    a: "Absolutely. I'm experienced in working with established brands and will keep new work aligned with your existing identity.",
  },
  {
    q: "What makes your design process unique?",
    a: "I involve you at every stage, so the final product reflects your vision and still benefits from a clear design process.",
  },
  {
    q: "Do you offer ongoing support after the project is completed?",
    a: "Yes. Minor adjustments and questions are included for 30 days after delivery. Longer support can be arranged.",
  },
  {
    q: "How do you handle confidentiality and intellectual property rights?",
    a: "Client information stays confidential. When the project is complete, you own the intellectual property rights to the final designs.",
  },
];

function BlackButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 rounded-full bg-black py-2 pl-2 pr-5 text-sm text-white">
      <img src="/images/dp.jpg" alt="" className="h-8 w-8 rounded-full object-cover object-top" />
      {children}
    </Link>
  );
}

export default async function Home() {
  const posts = (await fetchAndSortBlogPosts()).slice(0, 3);
  const roles = resumeData.experiences.map((item) => ({
    title: item.positions[0]?.title ?? "",
    company: item.company,
    period: item.period,
  }));

  return (
    <div>
      <section className="border-t border-[#dedede]">
        <div className="mx-auto grid max-w-[1080px] items-center gap-10 px-8 pb-16 pt-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for work
          </p>
          <h1 className="mt-6 max-w-xl text-5xl font-medium leading-[0.98] tracking-tight text-neutral-950 md:text-7xl">
            Design that delivers results.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
            Strategic design that drives growth, not just looks good. I create everything your brand needs to attract customers and turn them into sales.
          </p>
          <div className="mt-8">
            <BlackButton href="/book">Book a call with me</BlackButton>
          </div>
        </div>
        <HeroMonitorStage />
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

      <section id="work" className="border-b border-[#dedede]">
        <div className="mx-auto max-w-[1080px] px-8 py-20">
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

      <section id="services" className="border-b border-[#dedede]">
        <div className="mx-auto grid max-w-[1080px] items-center gap-16 px-8 py-20 lg:grid-cols-2">
        <div>
          <h2 className="max-w-lg text-5xl font-medium leading-[1.02] tracking-tight md:text-6xl">
            <span className="text-neutral-400">Services that</span>
            <span className="block">supercharge your</span>
            <span className="block">business.</span>
          </h2>
          <p className="mt-16 text-sm text-neutral-800">My tech stack</p>
          <TechStack />
        </div>
        <div className="lg:justify-self-end">
          <ServiceCycle />
        </div>
        </div>
      </section>

      <section id="about" className="border-b border-[#dedede]">
        <div className="mx-auto grid max-w-[1080px] items-start gap-10 px-8 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="text-4xl font-medium tracking-tight">Designing experiences that solve real problems.</h2>
          <img src="/images/dp.jpg" alt="Moiz Hassan" className="mt-8 h-[460px] w-full rounded-3xl object-cover object-top" />
          <p className="mt-4 text-lg font-medium">Moiz Hassan</p>
          <p className="text-sm text-neutral-500">Full-stack Designer</p>
        </div>
        <div>
          <p className="text-sm text-neutral-500">My work history</p>
          <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
            {roles.map((role) => (
              <div key={role.company + role.title} className="grid gap-1 py-4 sm:grid-cols-3">
                <p className="font-medium">{role.company}</p>
                <p className="text-neutral-600">{role.title}</p>
                <p className="text-neutral-400 sm:text-right">{role.period}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-4 text-sm leading-7 text-neutral-700">
            <p>I love turning ideas into something real through design. What started as a hobby turned into a career when I discovered how design can make things both look great and work better.</p>
            <p>I focus on creating user interfaces that serve a real purpose — making sure they&apos;re not just pretty, but actually solve problems. Whether I&apos;m working on a mobile app or a website, my goal is to make something people enjoy using.</p>
            <p>I&apos;m a bit of a perfectionist when it comes to the small stuff, but I think that&apos;s what makes good design great. This attention to detail helps me build strong relationships with clients.</p>
          </div>
        </div>
        </div>
      </section>

      <section id="pricing" className="border-b border-[#dedede]">
        <div className="mx-auto max-w-[1080px] px-8 py-16">
        <h2 className="text-4xl font-medium tracking-tight">Simple pricing. Standout designs.</h2>
        <p className="mt-4 max-w-xl text-neutral-600">Clear costs, no hidden fees. Select from monthly subscriptions or individual project rates.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Subscribe", "Subscribe via stripe & start requesting through my trello board."],
            ["Request", "Request whatever service I offer, from branding to web design."],
            ["Receive", "Receive your design within 48 hours on average."],
          ].map(([title, text], index) => (
            <div key={title} className="rounded-3xl border border-black/10 bg-white p-6">
              <p className="text-sm text-neutral-400">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-[28px] bg-black p-8 text-white">
            <p className="text-sm text-white/50">Slots available</p>
            <h3 className="mt-3 text-3xl font-medium">Unlimited Design</h3>
            <p className="mt-3 max-w-md text-sm text-white/70">One flat monthly rate for unlimited design requests. Ideal for ongoing design requirements.</p>
            <p className="mt-6 text-4xl font-medium">$8,000 <span className="text-base font-normal text-white/60">/ month</span></p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li>No contracts or commitments</li>
              <li>Pause or cancel anytime</li>
              <li>Unlimited requests</li>
              <li>Avg 48 hour turnaround</li>
              <li>Framer development</li>
            </ul>
            <Link href="/contact" className="mt-8 inline-flex rounded-full bg-white px-5 py-2.5 text-sm text-black">
              Get Started
            </Link>
          </article>
          <article className="rounded-[28px] border border-black/10 bg-white p-8">
            <h3 className="text-3xl font-medium">Single Project</h3>
            <p className="mt-3 max-w-md text-sm text-neutral-600">Comprehensive design services for any project scope. Ideal for one-time design needs or individual tasks.</p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-700">
              <li>Clearly defined scope</li>
              <li>Fixed timeline</li>
              <li>3 revision rounds</li>
              <li>Milestone updates</li>
            </ul>
            <Link href="/contact" className="mt-8 inline-flex rounded-full bg-black px-5 py-2.5 text-sm text-white">
              Get quote
            </Link>
          </article>
        </div>
        </div>
      </section>

      <section id="reviews" className="border-b border-[#dedede]">
        <div className="mx-auto max-w-[1080px] px-8 py-16">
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

      <section id="faq" className="border-b border-[#dedede]">
        <div className="mx-auto max-w-[1080px] px-8 py-16">
        <h2 className="text-4xl font-medium tracking-tight">Your questions answered.</h2>
        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((item, index) => (
            <details key={item.q} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-4 text-lg">
                <span className="text-sm text-neutral-400">0{index + 1}</span>
                {item.q}
              </summary>
              <p className="mt-3 max-w-3xl pl-8 text-sm leading-6 text-neutral-600">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-black px-6 py-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-medium">Still not sure? Book a free discovery call.</h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">Learn more about how I work and how I can help you and your business take the next step.</p>
          </div>
          <Link href="/contact" className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-sm text-black md:mt-0">
            Schedule Now
          </Link>
        </div>
        </div>
      </section>

      <section className="border-b border-[#dedede]">
        <div className="mx-auto max-w-[1080px] px-8 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight">From my blog, design insights.</h2>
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
