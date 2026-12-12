"use client";

import { useEffect, useRef, useState } from "react";
import { FeaturedBlogCard } from "./FeaturedBlogCard";

type Post = {
  slug: string;
  imageName?: string;
  title: string;
  summary: string;
};

const GAP = 12;
const VISIBLE = 3;
const CARD_HEIGHT = 328;

export function FeaturedBlogCarousel({ posts }: { posts: Post[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const width = viewport.clientWidth;
      if (width <= 0) return;
      setCardWidth((width - GAP * (VISIBLE - 1)) / VISIBLE);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (posts.length <= VISIBLE) return;

    const id = window.setInterval(() => {
      setOffset((current) => current + 1);
    }, 2000);

    return () => window.clearInterval(id);
  }, [posts.length]);

  useEffect(() => {
    if (offset < posts.length) return;

    const reset = window.setTimeout(() => {
      setInstant(true);
      setOffset(0);
    }, 500);

    return () => window.clearTimeout(reset);
  }, [offset, posts.length]);

  useEffect(() => {
    if (!instant) return;
    const frame = window.requestAnimationFrame(() => setInstant(false));
    return () => window.cancelAnimationFrame(frame);
  }, [instant]);

  if (posts.length === 0) return null;

  const slides =
    posts.length <= VISIBLE
      ? posts
      : [...posts, ...posts.slice(0, VISIBLE)];

  const step = cardWidth + GAP;

  return (
    <div ref={viewportRef} className="overflow-hidden">
      <ul
        className={`flex ${instant ? "" : "transition-transform duration-500 ease-out"}`}
        style={{
          gap: GAP,
          transform: cardWidth ? `translateX(-${offset * step}px)` : undefined,
        }}
      >
        {slides.map((post, slideIndex) => (
          <FeaturedBlogCard
            key={`${post.slug}-${slideIndex}`}
            slug={post.slug}
            imageName={post.imageName}
            title={post.title}
            summary={post.summary}
            className="box-border shrink-0"
            style={{
              width: cardWidth || undefined,
              height: CARD_HEIGHT,
              flex: cardWidth
                ? `0 0 ${cardWidth}px`
                : `0 0 calc((100% - ${(VISIBLE - 1) * GAP}px) / ${VISIBLE})`,
            }}
          />
        ))}
      </ul>
    </div>
  );
}
