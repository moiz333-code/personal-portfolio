import { GridWrapper } from "@/app/components/GridWrapper";
import { BookButton } from "@/app/components/booking/BookButton";
import { siteMetadata } from "app/data/siteMetadata";

interface Talk {
  title: string;
  description: string;
  event: string;
  url?: string;
}

const talksAndPresentations: Talk[] = [
  {
    title: "Behind the Scenes of Tailwind CSS",
    description:
      "Ever peeked into Tailwind's source code? You'll see exactly how thousands of utility classes get generated, the purging techniques that scan your templates to slash bundle sizes, and how JIT compilation delivers unlimited arbitrary values without tanking performance.",
    event: "Stir Trek 2025",
    url: "https://youtu.be/qx_t3uae1o4?si=uvU6dITj1UjbBELf",
  },
  {
    title: "What's New in Tailwind CSS v4?",
    description:
      "Tailwind CSS v4 brings numerous enhancements to the developer experience. In this session, we'll explore the key changes and new features to help you prepare for the official release of v4.",
    event: "Commit Your Code Conference",
    url: "https://www.youtube.com/live/Ils_dA_fHmY?si=Jk-2MDczcxbE95La&t=15711",
  },
  {
    title: "The Power of a Second Brain in a Developer's Workflow",
    description:
      "Instead of using AI to solve a problem and forgetting the solution moments later, use a Second Brain to enhance memory retention and discover related information in context of your past experiences. ",
    event: "C3 Dev Fest",
    url: "https://gitnation.com/contents/the-power-of-a-second-brain-in-a-developers-workflow",
  },
  {
    title: "Choosing Blog Topics and Boosting Content with SEO",
    description:
      "Learn the art of selecting high-traffic article topics and mastering effective writing and formatting techniques to maximize engagement and readership.",
    event: "THAT Conference",
    url: "https://www.youtube.com/watch?v=VS01DHSnGV0&t",
  },
  {
    title: "The Nest Big Thing in CSS: An Introduction to Native Class Nesting",
    description:
      "Let's explore native class nesting in CSS! We'll cover the fundamentals of nesting, its benefits, and browser support.",
    event: "Dallas Software Developer Meetup",
    url: "https://www.youtube.com/watch?v=4lNEn9bY-GE",
  },
  {
    title:
      "Reactivity Without the Headache - An Introduction to Angular Signals",
    description:
      "Learn how Angular Signals introduce a new reactive way to track state across your application. We'll refactor real code to use this new reactive pattern to simplify and minimize the codebase.",
    event: "Lunch & Learn",
  },
  {
    title: "Application Confidence - An Introduction to Testing React",
    description:
      "An introducing to testing React Applications with the React Testing Library!",
    event: "Dallas Software Developer Meetup",
  },
  {
    title: "Live Link Previews with Next.js",
    description:
      "Learn how to display a preview of an externally linked site in your Next.js application!",
    event: "Dallas Software Developer Meetup",
  },
  {
    title: "FullStack <development /> Chat",
    description:
      "I was invited by a Shashi Lo to be a speaker on his Twitter Space discussing Fullstack development.",
    event: "Twitter Space",
    url: "https://x.com/shashiwhocodes/status/1620965070183305216",
  },
];

export default function SpeakingPage() {
  return (
    <div className="relative mx-auto max-w-[1240px] px-6 pb-16">
      <title>Contact | M Moiz Hassan</title>
      <div className="relative space-y-16">
        <section className="mx-auto mt-14 max-w-[680px] px-2 sm:px-4">
          <p className="font-serif text-lg italic text-neutral-600">Let&apos;s connect</p>
          <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-neutral-950 sm:text-6xl md:text-7xl">
            Get in touch.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700 sm:text-lg">
            Hire a service for remote, on-site, or hybrid work in any time zone. I take full-time roles and one-off website, WordPress, and Shopify builds that stay affordable and ready to scale. Need a fast launch? Tell me what you need and when it has to go live.
          </p>
          <BookButton className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3v4M16 3v4M4 10h16" />
            </svg>
            Let&apos;s talk, 30 minutes
          </BookButton>
        </section>

        <div className="mx-auto mt-10 grid w-full max-w-[1080px] gap-4 px-2 sm:grid-cols-3 sm:px-8">
          <img src="/images/dp.jpg" alt="Moiz Hassan" className="h-80 w-full rounded-3xl object-cover object-top" />
          <img src="/images/isb.webp" alt="Moiz Hassan" className="h-80 w-full rounded-3xl object-cover" />
          <img src="/images/dp2.jpg" alt="Moiz Hassan" className="h-80 w-full rounded-3xl object-cover object-top" />
        </div>

        {/* Contact Section */}
        <GridWrapper>
          <div className="mx-auto flex max-w-3xl items-center justify-center py-10">
            <SocialMediaCards />
          </div>
        </GridWrapper>
      </div>
    </div>
  );
}

function SocialMediaCards() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: siteMetadata.linkedin,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 7.75C4.75 6.09315 6.09315 4.75 7.75 4.75H16.25C17.9069 4.75 19.25 6.09315 19.25 7.75V16.25C19.25 17.9069 17.9069 19.25 16.25 19.25H7.75C6.09315 19.25 4.75 17.9069 4.75 16.25V7.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.75 16.25V14C10.75 12.7574 11.7574 11.75 13 11.75C14.2426 11.75 15.25 12.7574 15.25 14V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.75 11.75V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.75 11.75V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.75 8.75V9.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "X",
      url: siteMetadata.x,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 7.75C4.75 6.09315 6.09315 4.75 7.75 4.75H16.25C17.9069 4.75 19.25 6.09315 19.25 7.75V16.25C19.25 17.9069 17.9069 19.25 16.25 19.25H7.75C6.09315 19.25 4.75 17.9069 4.75 16.25V7.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.25 9.25L14.75 14.75M14.75 9.25L9.25 14.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      name: "Email",
      url: siteMetadata.email,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 7.75C4.75 6.09315 6.09315 4.75 7.75 4.75H16.25C17.9069 4.75 19.25 6.09315 19.25 7.75V16.25C19.25 17.9069 17.9069 19.25 16.25 19.25H7.75C6.09315 19.25 4.75 17.9069 4.75 16.25V7.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 8.5L12 13.25L18.5 8.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-3 items-stretch gap-4">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center rounded-2xl border border-[#1faa45]/30 bg-white p-4 text-text-primary transition-all duration-200 hover:border-[#1faa45] hover:text-[#1faa45] hover:shadow-lg"
          aria-label={social.name}
        >
          {social.icon}
          <span className="mt-2 text-xs font-medium">{social.name}</span>
        </a>
      ))}
    </div>
  );
}
