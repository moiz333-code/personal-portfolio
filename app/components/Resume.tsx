import { ResumeData } from "../lib/resume/types";
import { Timeline } from "./Timeline";

export const resumeData: ResumeData = {
  experiences: [
    {
      company: "Xaibridge",
      period: "2024 - Present",
      positions: [
        {
          title: "Chief Operating Officer",
          description: [
            "Overseeing daily operations, project delivery, and strategic growth initiatives. Managing cross-functional teams of designers, developers, and marketers to ensure smooth execution of client projects.",
            "Responsible for workflow optimization, performance tracking, and client relationship management to align company goals with innovation and quality standards.",
          ],
        },
      ],
    },
    {
      company: "Upwork",
      period: "2022 - Present",
      positions: [
        {
          title: "Digital Marketing Specialist",
          description: [
            "Plan and run social media and SEO campaigns to boost brand visibility.",
            "Analyze performance and optimize strategies for higher engagement and conversions.",
          ],
        },
      ],
    },
    {
      company: "Freelancing",
      period: "2022 - Present",
      positions: [
        {
          title: "UI/UX Designer",
          description: [
            "Design interactive UI/UX prototypes and layouts in Figma.",
            "Collaborate with developers to turn creative ideas into functional digital products.",
          ],
        },
      ],
    },
    {
      company: "Fiverr",
      period: "2021 - Present",
      positions: [
        {
          title: "WordPress Developer",
          description: [
            "Develop and customize websites and eCommerce stores using WordPress and Shopify.",
            "Ensure responsive design, SEO optimization, and smooth user experience.",
          ],
        },
      ],
    },
    {
      company: "99 Designs",
      period: "2019 - 2022",
      positions: [
        {
          title: "Graphic Designer",
          description: [
            "Created logos, social media posts, and branding materials using Adobe tools.",
            "Focused on clean, creative, and impactful visual designs for digital and print platforms.",
          ],
        },
      ],
    },
  ],
  avatarUrl: "/images/profile.webp",
};

export function Resume() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative">
          <div className="divide-y divide-gray-100">
            {resumeData.experiences.map((experience) => (
              <div
                key={experience.company}
                className="grid grid-cols-[1fr,5fr] gap-6 py-12 first:pt-0 last:pb-0 md:grid-cols-[2fr,1fr,4fr]"
              >
                <div className="hidden md:block">
                  <h3 className="text-xl font-bold">{experience.company}</h3>
                  <p className="text-sm text-gray-600">{experience.period}</p>
                </div>

                <div />

                <div className="space-y-6">
                  {experience.positions.map((position, index) => (
                    <div
                      key={`${experience.company}-${index}`}
                      className="space-y-4"
                    >
                      <h4 className="text-lg font-semibold">
                        {position.title}
                      </h4>
                      <div className="space-y-3">
                        {position.description.map((desc, i) => (
                          <p key={i} className="text-gray-600">
                            {desc}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute top-0 h-full w-8 md:left-[calc(28%_-_1rem)]">
            <Timeline avatarUrl={resumeData.avatarUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
