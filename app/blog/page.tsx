import {
  extractUniqueBlogCategories,
  fetchAndSortBlogPosts,
} from "app/lib/utils";
// import { NewsletterSignUp } from "@/app/components/NewsletterSignUp";
import { BlogPostList } from "@/app/components/BlogPostList";
import { CategorySelect } from "@/app/components/CategorySelect";
import { FeaturedBlogCard } from "@/app/components/FeaturedBlogCard";
import { GridWrapper } from "@/app/components/GridWrapper";
import clsx from "clsx";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const allPublishedBlogPosts = fetchAndSortBlogPosts();
  const categories = Array.from(
    extractUniqueBlogCategories(allPublishedBlogPosts),
  );
  const category = (await searchParams).category?.toLowerCase() || "";

  const displayedPosts = category
    ? allPublishedBlogPosts.filter((post) =>
        post.categories?.map((cat) => cat.toLowerCase()).includes(category),
      )
    : allPublishedBlogPosts;

  const featuredPosts = !category && (
    <GridWrapper>
      <ul className="z-50 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {allPublishedBlogPosts.length > 0 ? (
          <>
            {allPublishedBlogPosts.slice(0, 4).map((post, index) => (
              <FeaturedBlogCard
                key={post.slug}
                slug={post.slug}
                imageName={post.imageName}
                title={post.title}
                summary={post.summary}
                className={clsx(
                  // Hide the fourth article on mobile and desktop
                  index === 3 && "hidden md:block lg:hidden",
                )}
              />
            ))}
          </>
        ) : (
          <p>Nothing to see here yet...</p>
        )}
      </ul>
    </GridWrapper>
  );

  return (
    <div className="mx-auto mt-14 max-w-[1240px] space-y-16 px-6 md:mt-16">
      <title>Blog | M Moiz Hassan</title>
      <GridWrapper>
        <h1 className="mx-auto max-w-3xl text-center text-5xl font-black uppercase leading-[1.02] tracking-tight text-text-primary md:text-6xl">
          {category
            ? `Articles about ${category}`
            : "Insightful && helpful content curated for you."}
        </h1>
      </GridWrapper>

      {featuredPosts}
      <div>
        <CategorySelect categories={categories} currentCategory={category} />
        <BlogPostList posts={displayedPosts} />
      </div>

      {/* <NewsletterSignUp
        title={
          category ? `Stay updated on ${category} articles` : "Stay updated"
        }
        description="Sign up to receive notifications about new blog posts, insights, and exclusive content directly in your inbox."
        buttonText="Get Notified"
      /> */}
    </div>
  );
}
