import type { Metadata } from "next";
import "./globals.css";
import Navbar from "app/components/Navbar";
import { siteMetadata } from "app/data/siteMetadata";
import { Footer } from "./components/Footer";
import { PageWash } from "./components/PageWash";
import { ThemeProvider } from "./components/ThemeProvider";
import { BookingProvider } from "./components/booking/BookingProvider";
import { cx } from "./lib/utils";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: [
      { url: "/favicon.png?v=5", type: "image/png", sizes: "256x256" },
      { url: "/favicon.ico?v=5", sizes: "any" },
    ],
    shortcut: "/favicon.png?v=5",
    apple: [{ url: "/apple-icon.png?v=5", type: "image/png" }],
  },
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
      suppressHydrationWarning
      className={`bg-[#f4f4f4] dark:bg-[#101012] ${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <body className={cx("relative isolate flex min-h-screen flex-col overflow-x-hidden bg-[#f4f4f4] font-sans text-neutral-950 dark:bg-[#101012] dark:text-neutral-100", inter.className)}>
        <ThemeProvider>
          <BookingProvider>
            <PageWash />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-full max-w-[1080px] -translate-x-1/2 border-x border-[#dedede] dark:border-[#2a2a2e]" />
            <Navbar />
            <main className="flex-1 pt-24 text-neutral-950 dark:text-neutral-100">{children}</main>
            <Footer />
          </BookingProvider>
        </ThemeProvider>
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
