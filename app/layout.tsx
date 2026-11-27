import type { Metadata } from "next";
import "./globals.css";
import Navbar from "app/components/Navbar";
import { siteMetadata } from "app/data/siteMetadata";
import { Footer } from "./components/Footer";
import { BookingProvider } from "./components/booking/BookingProvider";
import { cx } from "./lib/utils";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [
      {
        url: "/images/profile.webp",
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: ["/images/profile.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`bg-[#f4f4f4] ${GeistMono.variable} ${GeistSans.variable}`}
    >
      <body className={cx("relative flex min-h-screen flex-col bg-[#f4f4f4] font-sans text-neutral-950")}>
        <BookingProvider>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-full max-w-[1080px] -translate-x-1/2 border-x border-[#dedede]" />
          <Navbar />
          <main className="flex-1 bg-[#f4f4f4] pt-24 text-neutral-950">{children}</main>
          <Footer />
        </BookingProvider>
      </body>

      <Script id="vemetric-loader" strategy="afterInteractive">
        {`
          window.vmtrcq = window.vmtrcq || [];
          window.vmtrc = window.vmtrc || ((...args) => window.vmtrcq.push(args));
        `}
      </Script>

      <Script
        src="https://cdn.vemetric.com/main.js"
        data-token="HUO9AbX53v2wkzRu"
        strategy="afterInteractive"
      />
    </html>
  );
}
