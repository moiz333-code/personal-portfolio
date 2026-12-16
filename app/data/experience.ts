export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  companyUrl?: string;
  logo?: string;
  logoLetter?: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "xaibridge",
    title: "Co-Founder & COO",
    company: "Xaibridge",
    companyUrl: "https://xaibridge.com",
    logo: "/images/companies/xaibridge.webp",
    period: "Aug 2024 - Present",
    location: "Hybrid",
    type: "AI company - SaaS, fintech, healthcare, operations",
    summary:
      "Lead operations, delivery, and client teams across AI, SaaS, fintech, prop firms, and healthcare builds.",
    bullets: [
      "Cut org model usage from ~100B to ~10B tokens a month through routing, caching, and tighter system design.",
      "Built fintech infrastructure for up to 15 clients and healthcare infrastructure for 32 hospitals serving 400K patients daily.",
      "Delivered business management automation for 43 businesses and platforms serving 1M+ users.",
      "Helped 12 SaaS platforms grow, with clients reaching up to $300M ARR.",
    ],
    tags: ["operations", "AI cost reduction", "fintech", "healthcare"],
  },
  {
    id: "first-idea",
    title: "Operations Manager",
    company: "First Idea",
    companyUrl: "https://www.linkedin.com/company/firstidea2/",
    logo: "/images/companies/first-idea.png",
    period: "Oct 2022 - May 2024",
    location: "On-site",
    type: "Business solutions and product engineering, Full-time",
    summary:
      "Ran operations across business solutions, enterprise product development, digital transformation, and financial industry systems.",
    bullets: [
      "Owned delivery across innovation, software product engineering, and application services.",
      "Supported core banking, compliance, risk management, and remittance platform workstreams.",
      "Improved KPI tracking, reporting, and day-to-day operating cadence for client and internal teams.",
    ],
    tags: ["operations", "KPI reporting", "digital transformation"],
  },
  {
    id: "al-syed",
    title: "Junior Web Developer",
    company: "Al-Syed Solutions",
    logoLetter: "AS",
    period: "Mar 2021 - May 2022",
    location: "On-site",
    type: "Web development, Full-time",
    summary: "Built and shipped web projects as a junior developer in Hafizabad, Punjab.",
    bullets: [
      "Developed websites and web apps with a focus on clean frontends and reliable delivery.",
      "Worked across WordPress and full-stack tasks for client projects.",
      "Learned production shipping habits that still shape how we run operations today.",
    ],
    tags: ["web development", "WordPress", "full-stack"],
  },
];
