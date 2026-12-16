import type { Metadata } from "next";
import { fetchAndSortBlogPosts } from "app/lib/utils";
import { BlogPostList } from "@/app/components/BlogPostList";
import { FeaturedBlogCarousel } from "@/app/components/FeaturedBlogCarousel";

export const metadata: Metadata = {
  title: "Blog: AI Systems, Fintech & Automation",
  description:
    "Notes from M Moiz Hassan and the Xaibridge team on AI systems, prop firm platforms, payments, CRMs and automation.",
};

export default async function BlogPage() {
  const allPublishedBlogPosts = fetchAndSortBlogPosts();

  return (
    <div className="mx-auto max-w-[1080px] space-y-14 px-8 pb-20 pt-8 md:space-y-16 md:pt-10">

      <header>
        <p className="serif-label">Writing & notes</p>
        <h1 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">
          Blog.
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-7 text-neutral-700 md:text-base">
          Notes on services, systems and builds we ship at XAIBRIDGE.
        </p>
      </header>

      <FeaturedBlogCarousel
        posts={allPublishedBlogPosts.map((post) => ({
          slug: post.slug,
          imageName: post.imageName,
          title: post.title,
          summary: post.summary,
        }))}
      />

      <BlogPostList posts={allPublishedBlogPosts} />
    </div>
  );
}
