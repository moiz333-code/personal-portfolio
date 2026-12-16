const isDev = process.argv.indexOf("dev") !== -1;
const isBuild = process.argv.indexOf("build") !== -1;
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1";
  const { build } = await import("velite");
  // watch:false avoids concurrent writes that corrupt .velite/posts.json
  await build({ watch: false, clean: true });
}

/** @type {import('next').NextConfig} */
const XAILEAD_ORIGIN = "https://app-production-b8410e18.up.railway.app";

const config = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Utility pages: fine to visit, not useful in search results.
        source: "/links",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        // Separate app. Keep it reachable, keep it out of search results.
        source: "/xailead",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/xailead/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  // XaiLead runs on Railway with basePath /xailead; serve it at mmoizhassan.com/xailead.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/xailead", destination: `${XAILEAD_ORIGIN}/xailead` },
        { source: "/xailead/:path*", destination: `${XAILEAD_ORIGIN}/xailead/:path*` },
      ],
    };
  },
  async redirects() {
    return [
      // Homepage sections. These paths are not pages on the new site.
      { source: "/about", destination: "https://mmoizhassan.com/#about", permanent: true },
      { source: "/contact", destination: "https://mmoizhassan.com/#contact", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "muhammadmoizhassan.com" }],
        destination: "https://mmoizhassan.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.muhammadmoizhassan.com" }],
        destination: "https://mmoizhassan.com/:path*",
        permanent: true,
      },
      // Leftovers from the original template (another developer's talks, bio and placeholder notes).
      { source: "/speaking", destination: "https://mmoizhassan.com/#about", permanent: true },
      { source: "/connections", destination: "https://mmoizhassan.com/#about", permanent: true },
      { source: "/community-wall", destination: "/", permanent: true },
      // Old posts with a current equivalent. The other old posts return 404 on purpose.
      { source: "/blog/stripe-seamless-payment-solutions", destination: "/services/payment-gateways", permanent: true },
      { source: "/blog/shopify-ecommerce-solutions", destination: "/services/ecommerce", permanent: true },
    ];
  },
};

export default config;
