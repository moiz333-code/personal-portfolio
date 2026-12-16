import type { Metadata } from "next";
import { fetchAndSortBlogPosts } from "app/lib/utils";
import { BlogPostList } from "@/app/components/BlogPostList";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  return { title: `${decodeURIComponent(category)} articles`, robots: { index: false, follow: true } };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const allPublishedBlogPosts = fetchAndSortBlogPosts();
  const category = (await params).category
    ? (await params).category.toLowerCase()
    : "";

  const categoryPosts = allPublishedBlogPosts.filter((post) => {
    return (
      Array.isArray(post.categories) &&
      post.categories.some(
        (cat) => typeof cat === "string" && cat.toLowerCase() === category,
      )
    );
  });

  return (
    <div className="mx-auto max-w-[1080px] space-y-14 px-8 pb-20 pt-8 md:space-y-16 md:pt-10">
      <header>
        <p className="serif-label">Writing & notes</p>
        <h1 className="mt-2 font-serif text-5xl font-bold tracking-tight text-neutral-950 md:text-7xl">
          {`${category || "Blog"}.`}
        </h1>
      </header>

      <BlogPostList posts={categoryPosts} />
    </div>
  );
}
