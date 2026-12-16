import { notFound } from "next/navigation";
import { MDXContent } from "@/app/components/mdx";
import { unstable_noStore as noStore } from "next/cache";
import { HorizontalLine } from "@/app/components/HorizontalLine";
// import { NewsletterSignUp } from "@/app/components/NewsletterSignUp";
import { posts } from "#site/content";
import { getService } from "@/app/data/services";
import { JsonLd, personId } from "@/app/components/JsonLd";
import { siteMetadata } from "@/app/data/siteMetadata";
import { getRelatedBlogPosts } from "@/app/lib/utils";
import { FeaturedBlogCard } from "@/app/components/FeaturedBlogCard";
import { BgGradient } from "@/app/components/BgGradient";
import readingDuration from "reading-duration";
import clsx from "clsx";
import ArticleReactionWrapper from "@/app/components/ArticleReactionsWrapper";
import { Suspense } from "react";
import { Metadata } from "next";
import { AudioPlayer } from "@/app/components/AudioPlayer";
import { blogGradientFor } from "app/lib/blogGradient";
import { BlogGradientArt } from "@/app/components/BlogGradientArt";

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function formatDate(date: string) {
  noStore();
  let currentDate = new Date();
  if (!date.includes("T")) {
    date = `${date}T00:00:00`;
  }
  let targetDate = new Date(date);

  let yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
  let monthsAgo = currentDate.getMonth() - targetDate.getMonth();
  let daysAgo = currentDate.getDate() - targetDate.getDate();

  let formattedDate = "";

  if (yearsAgo > 0) {
    formattedDate = `${yearsAgo}y ago`;
  } else if (monthsAgo > 0) {
    formattedDate = `${monthsAgo}mo ago`;
  } else if (daysAgo > 0) {
    formattedDate = `${daysAgo}d ago`;
  } else {
    formattedDate = "Today";
  }

  let fullDate = targetDate.toLocaleString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return `${fullDate} (${formattedDate})`;
}

async function getPostFromParams(params: BlogPageProps["params"]) {
  const { slug } = await params;
  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return post;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const post = await getPostFromParams(params);
  const similarPosts = getRelatedBlogPosts(post);
  const gradient = blogGradientFor(post.slug);

  const readingTime = readingDuration(post.code, {
    wordsPerMinute: 200,
    emoji: false,
  });

  return (
    <article className="space-y-12">
      <JsonLd
        graph={[
          {
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.publishedAt,
            url: `${siteMetadata.siteUrl}/blog/${post.slug}`,
            author: { "@type": "Person", "@id": personId, name: "M Moiz Hassan", url: siteMetadata.siteUrl },
          },
        ]}
      />
      <div className="relative mx-auto max-w-[1080px] px-8">
        <div
          className="drama-shadow relative flex min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-2xl p-7 md:mb-8 md:min-h-[380px] md:p-12"
          style={{ background: gradient.background }}
        >
          <BlogGradientArt slug={post.slug} gradient={gradient} size="hero" />

          <div className="relative mt-auto max-w-3xl pr-16 md:pr-24">
            <div className="mb-4 flex flex-wrap gap-2">
              {post.categories.slice(0, 3).map((category, index) => (
                <div
                  key={index}
                  className="inline-flex rounded-full px-2.5 py-px text-center text-xs uppercase"
                  style={{
                    color: gradient.ink,
                    border: `1px solid ${gradient.ink}33`,
                    background: "rgba(255,255,255,0.35)",
                  }}
                >
                  <span>#{category}</span>
                </div>
              ))}
            </div>
            <div className="mb-4 space-y-4 text-balance">
              <h1
                className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight md:text-5xl"
                style={{ color: gradient.ink }}
              >
                {post.title}
              </h1>
              <p className="hidden leading-8 md:block" style={{ color: `${gradient.ink}cc` }}>
                {post.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" style={{ color: `${gradient.ink}b3` }}>
              <p className="font-mono text-xs">{formatDate(post.publishedAt)}</p>
              <p className="font-mono text-xs">{readingTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Player */}
      {post.audioFile && (
        <div className="wrapper z-10">
          <AudioPlayer
            audioSrc={`/audio/${post.audioFile}`}
            title={post.title}
          />
        </div>
      )}

      {/* Content */}
      <div className="wrapper z-10">
        <MDXContent code={post.code} />
      </div>

      {/* Similar Posts */}
      <section className="space-y-16">
        <div className="mx-auto w-fit">
          <Suspense fallback={<div>Loading reactions...</div>}>
            <ArticleReactionWrapper slug={post.slug} />
          </Suspense>
        </div>
        <div className="relative space-y-4">
          <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
            <BgGradient />
          </span>
          <p className="text-center serif-label">More writing</p>
          <h2 className="mx-auto mt-2 max-w-lg text-balance text-center font-serif text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
            Similar posts.
          </h2>
        </div>

        <div className="z-10">
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
            <HorizontalLine />
            {similarPosts.length > 0 ? (
              <>
                {similarPosts.slice(0, 3).map((post, index) => (
                  <FeaturedBlogCard
                    key={post.slug}
                    slug={post.slug}
                    imageName={post.imageName}
                    title={post.title}
                    summary={post.summary}
                    className={clsx(index === 2 && "hidden sm:hidden lg:block")}
                  />
                ))}
              </>
            ) : (
              <p>Nothing to see here yet...</p>
            )}
          </ul>
          <HorizontalLine />
        </div>
      </section>
      {/* <NewsletterSignUp /> */}
    </article>
  );
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const slug = (await params).slug;

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.summary,
    // Service write-ups repeat the service page, so point search engines at that one.
    ...(getService(post.slug) ? { alternates: { canonical: `/services/${post.slug}` } } : {}),
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["Moiz Hassan"],
      images: ["/images/profile.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: ["/images/profile.webp"],
    },
  };
}
