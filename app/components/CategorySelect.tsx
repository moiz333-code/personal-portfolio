"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface CategorySelectProps {
  categories: string[];
  currentCategory: string;
}

export function CategorySelect({
  categories,
  currentCategory,
}: CategorySelectProps) {
  const router = useRouter();

  function routeToCategoryPage(slug: string) {
    if (slug === "") {
      router.push("/blog");
    } else {
      router.push(`/blog?category=${encodeURIComponent(slug.toLowerCase())}`);
    }
  }

  const tabClass = (active: boolean) =>
    [
      "whitespace-nowrap border-b-2 pb-3 text-sm tracking-wide transition-colors",
      active
        ? "border-neutral-950 font-medium text-neutral-950"
        : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-800",
    ].join(" ");

  return (
    <div className="border-b border-neutral-300 pb-1">
      <p className="serif-label">Browse by topic</p>
      <div className="mt-4 sm:mt-5">
        <div className="grid grid-cols-1 lg:hidden">
          <select
            value={currentCategory}
            onChange={(e) => routeToCategoryPage(e.target.value)}
            aria-label="Select a category"
            className="w-full appearance-none rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat.toLowerCase()}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <nav className="hidden gap-6 lg:flex" aria-label="Blog categories">
          <Link href="/blog" aria-current={!currentCategory ? "page" : undefined} className={tabClass(!currentCategory)}>
            All
          </Link>
          {categories.map((cat) => {
            const active = cat.toLowerCase() === currentCategory;
            return (
              <Link
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat.toLowerCase())}`}
                aria-current={active ? "page" : undefined}
                className={tabClass(active)}
              >
                {cat}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
