import Link from "next/link";

interface BlogPost {
  slug: string;
  publishedAt: string;
  title: string;
  summary: string;
}

interface BlogPostListProps {
  posts: BlogPost[];
}

export function BlogPostList({ posts }: BlogPostListProps) {
  return (
    <ul className="mt-8 divide-y divide-neutral-300 border-t border-neutral-300">
      {posts.length > 0 ? (
        posts.map((post) => (
          <li key={post.slug}>
            <article className="py-8">
              <time
                dateTime={post.publishedAt}
                className="mb-2 block font-mono text-[11px] tracking-wide text-neutral-500"
              >
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <h2 className="font-serif text-2xl tracking-tight text-neutral-950 md:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-7 text-neutral-800 md:text-base md:leading-8">
                {post.summary}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950"
                prefetch={true}
              >
                Read more
                <span aria-hidden>↗</span>
              </Link>
            </article>
          </li>
        ))
      ) : (
        <p className="py-8 text-[15px] text-neutral-600">Nothing to see here yet.</p>
      )}
    </ul>
  );
}
