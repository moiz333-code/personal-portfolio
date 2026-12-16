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
      {
        source: "/archives/v1",
        destination: "https://wizardly-payne-b3707b.netlify.app/",
        permanent: true,
      },
      {
        source: "/archives/v2",
        destination: "https://braydoncoyer-2hvriu779-braydon-coyer.vercel.app/",
        permanent: true,
      },
      {
        source: "/archives/v3",
        destination:
          "https://braydoncoyer-dev-git-v3-braydon-coyer.vercel.app/",
        permanent: true,
      },
      {
        source: "/archives/v4",
        destination: "https://braydoncoyer.framer.website/",
        permanent: true,
      },
    ];
  },
};

export default config;
