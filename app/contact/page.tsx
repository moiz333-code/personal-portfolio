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
            Hire a website designer for remote, on-site, or hybrid work in any time zone. I take full-time roles and one-off website, WordPress, and Shopify builds that stay affordable and ready to scale. Need a fast launch? Tell me what you need and when it has to go live.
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
          <div className="mx-auto max-w-3xl space-y-8 pb-7 text-center">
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
      name: "Instagram",
      url: siteMetadata.instagram,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4.75"
            y="4.75"
            width="14.5"
            height="14.5"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="7.5" r="0.75" fill="currentColor" />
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
      name: "GitHub",
      url: siteMetadata.github,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 12C4.75 10.7811 5.05079 9.63249 5.58219 8.62429L4.80156 6.0539C4.53964 5.19151 5.46262 4.44997 6.24833 4.89154L8.06273 5.91125C9.1965 5.17659 10.5484 4.75 12 4.75C13.4526 4.75 14.8054 5.17719 15.9396 5.91278L17.7624 4.8911C18.549 4.45014 19.4715 5.19384 19.2075 6.05617L18.42 8.62837C18.95 9.63558 19.25 10.7828 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "Facebook",
      url: siteMetadata.facebook,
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
            d="M13.5 19.25V13H16L16.5 10.5H13.5V9.25C13.5 8.42157 14.1716 7.75 15 7.75H16.5V5.25H15C12.9289 5.25 11.25 6.92893 11.25 9V10.5H9V13H11.25V19.25H13.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      url: siteMetadata.whatsapp,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4.75a7.25 7.25 0 0 0-6.28 10.85L4.75 19.25l3.8-.95A7.25 7.25 0 1 0 12 4.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.15 9.55c.18-.48.78-.62 1.16-.28l.52.46c.3.26.34.72.1 1.04l-.34.46c.4.72 1.05 1.32 1.78 1.66l.42-.36c.3-.26.76-.22 1.04.12l.5.58c.34.4.16.98-.28 1.16-.72.3-1.55.22-2.28-.28a5.35 5.35 0 0 1-2.42-2.95c-.38-.82-.32-1.68.12-2.4Z"
            fill="currentColor"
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
    <div className="mx-auto grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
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
