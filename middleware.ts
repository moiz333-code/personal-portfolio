import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const OLD_HOSTS = new Set(["muhammadmoizhassan.com", "www.muhammadmoizhassan.com"]);

// Paths from the previous site. They are not routes on mmoizhassan.com.
const GONE = new Set([
  "/speaking",
  "/connections",
  "/community-wall",
  "/toolbox",
  "/changelog",
  "/projects",
  "/archives",
  "/blog/adobe-after-effects-motion-design",
  "/blog/adobe-photoshop-creativity-reimagined",
  "/blog/adobe-photoshop-digital-masterpieces",
  "/blog/ahrefs-data-driven-seo-insights",
  "/blog/cloudflare-security-speed",
  "/blog/figma-collaboration-design",
  "/blog/filmora-implementation-scalable-production",
  "/blog/filmora-strategic-video-innovation",
  "/blog/google-pagespeed-insights-performance",
  "/blog/google-search-console-data-driven-seo",
  "/blog/gtmetrix-speed-optimization",
  "/blog/litespeed-web-server-performance",
  "/blog/semrush-data-driven-growth",
  "/blog/shopify-ecommerce-solutions",
  "/blog/spotify-digital-engagement-audio",
  "/blog/stripe-seamless-payment-solutions",
  "/blog/visual-studio-code-modern-development",
  "/blog/wordpress-development-digital-experiences",
  "/blog/yoast-seo-mastering-visibility",
]);

function gone() {
  return new NextResponse("This address is closed.", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const path = request.nextUrl.pathname.replace(/\/$/, "") || "/";

  if (OLD_HOSTS.has(host)) {
    if (path === "/robots.txt") {
      return new NextResponse("User-agent: *\nDisallow: /\n", {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
    return gone();
  }

  if (GONE.has(path) || path.startsWith("/archives/") || path.startsWith("/changelog/")) {
    return gone();
  }

  // Homepage sections. Handled here so the old domain cannot redirect into them.
  if (path === "/about") {
    return NextResponse.redirect("https://mmoizhassan.com/#about", 308);
  }
  if (path === "/contact") {
    return NextResponse.redirect("https://mmoizhassan.com/#contact", 308);
  }
  if (path === "/book") {
    const destination = request.nextUrl.clone();
    destination.pathname = "/";
    destination.hash = "book";
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
