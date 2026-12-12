import Link from "next/link";
import clsx from "clsx";
import type { CSSProperties } from "react";
import { blogGradientFor } from "app/lib/blogGradient";
import { BlogGradientArt } from "./BlogGradientArt";

type FeaturedBlogCardProps = {
  slug: string;
  imageName?: string;
  title: string;
  summary: string;
  className?: string;
  style?: CSSProperties;
};

export function FeaturedBlogCard({
  slug,
  title,
  summary,
  className,
  style,
}: FeaturedBlogCardProps) {
  const gradient = blogGradientFor(slug);

  return (
    <li className={clsx("z-50 flex flex-col", className)} style={style}>
      <Link
        className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-300 bg-white"
        href={`/blog/${slug}`}
        prefetch={true}
      >
        <div
          className="relative flex h-[200px] shrink-0 flex-col justify-end overflow-hidden p-5"
          style={{ background: gradient.background }}
        >
          <BlogGradientArt slug={slug} gradient={gradient} size="card" />
          <p
            className="relative line-clamp-3 pr-14 font-serif text-lg font-semibold leading-snug tracking-tight md:text-xl"
            style={{ color: gradient.ink }}
          >
            {title}
          </p>
        </div>
        <div className="flex h-[128px] shrink-0 flex-col px-5 py-4">
          <p className="line-clamp-3 text-[15px] leading-7 text-neutral-800 md:text-base md:leading-8">
            {summary}
          </p>
        </div>
      </Link>
    </li>
  );
}
