import type { MetadataRoute } from "next";
import { siteMetadata } from "@/app/data/siteMetadata";
import { getService, services } from "@/app/data/services";
import { fetchAndSortBlogPosts } from "@/app/lib/utils";

// No fake lastModified: Google ignores it site-wide once it is always "now".
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteMetadata.siteUrl;
  return [
    { url: base },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/book` },
    { url: `${base}/blog` },
    ...services.map((service) => ({ url: `${base}/services/${service.slug}` })),
    // Posts that share a slug with a service are canonicalised to the service page.
    ...fetchAndSortBlogPosts()
      .filter((post) => !getService(post.slug))
      .map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.publishedAt })),
  ];
}
