import { GridWrapper } from "@/app/components/GridWrapper";
import { FeaturedBlogCard } from "@/app/components/FeaturedBlogCard";
import { fetchAndSortBlogPosts } from "@/app/lib/utils";
import Link from "next/link";

export default async function ChangelogPage() {
  const allPublishedBlogPosts = await fetchAndSortBlogPosts();
  const featuredBlogs = allPublishedBlogPosts.slice(0, 3);

  const siteHighlights = [
    {
      date: "November 2024",
      title: "Portfolio Redesign",
      description:
        "Completely redesigned portfolio with modern UI/UX, featuring bento grid layout, smooth animations, and improved mobile responsiveness.",
      icon: "🎨",
    },
    {
      date: "November 2024",
      title: "Social Integration",
      description:
        "Added comprehensive social media integration including LinkedIn, Instagram, GitHub, Facebook, and WhatsApp for better connectivity.",
      icon: "🔗",
    },
    {
      date: "October 2024",
      title: "Blog Platform",
      description:
        "Launched a fully-featured blog platform to share insights on WordPress development, Shopify, SEO, and web performance optimization.",
      icon: "✍️",
    },
    {
      date: "October 2024",
      title: "Interactive Components",
      description:
        "Implemented engaging interactive components with smooth transitions and hover effects for an enhanced user experience.",
      icon: "⚡",
    },
  ];

  return (
    <div className="w-full space-y-16 pt-14 md:pt-16">
      <title>What&apos;s New | M Moiz Hassan</title>
      <div className="mx-auto text-balance">
        <GridWrapper>
          <h1 className="mx-auto max-w-2xl text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
            Here&apos;s what&apos;s new && exciting on my site.
          </h1>
        </GridWrapper>
      </div>

      {/* Site Highlights Section */}
      <section className="space-y-8">
        <GridWrapper>
          <div className="text-center">
            <span className="text-sm font-medium text-indigo-600">
              Recent Updates
            </span>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-text-primary">
              Latest Site Features
            </h2>
          </div>
        </GridWrapper>

        <GridWrapper>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {siteHighlights.map((highlight, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-border-primary bg-bg-secondary p-6 transition-all duration-300 hover:border-indigo-400 hover:shadow-lg"
              >
                <div className="mb-4 flex items-start justify-between">
                  <span className="text-4xl">{highlight.icon}</span>
                  <span className="text-xs font-mono text-text-secondary">
                    {highlight.date}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-text-primary">
                  {highlight.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </GridWrapper>
      </section>

      {/* Blog Highlights Section */}
      <section className="space-y-8">
        <GridWrapper>
          <div className="text-center">
            <span className="text-sm font-medium text-indigo-600">
              Featured Content
            </span>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-text-primary">
              Latest Blog Highlights
            </h2>
            <p className="mt-4 text-text-secondary">
              Check out my recent articles on WordPress, Shopify, and web
              development
            </p>
          </div>
        </GridWrapper>

        <GridWrapper>
          {featuredBlogs.length > 0 ? (
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
              {featuredBlogs.map((post, index) => (
                <FeaturedBlogCard
                  key={post.slug}
                  slug={post.slug}
                  imageName={post.imageName}
                  title={post.title}
                  summary={post.summary}
                />
              ))}
            </ul>
          ) : (
            <p className="text-center text-text-secondary">
              Blog posts coming soon...
            </p>
          )}
        </GridWrapper>

        <GridWrapper>
          <div className="text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
            >
              View All Articles
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </GridWrapper>
      </section>
    </div>
  );
}
