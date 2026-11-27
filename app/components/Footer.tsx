import Link from "next/link";
import { siteMetadata } from "app/data/siteMetadata";

const socials = [
  { label: "LinkedIn", href: siteMetadata.linkedin },
  { label: "Instagram", href: siteMetadata.instagram },
  { label: "X", href: siteMetadata.x },
  { label: "GitHub", href: siteMetadata.github },
  { label: "Facebook", href: siteMetadata.facebook },
  { label: "WhatsApp", href: siteMetadata.whatsapp },
];

export function Footer(): JSX.Element {
  return (
    <footer className="border-t border-[#dedede] bg-[#f4f4f4] text-neutral-950">
      <div className="mx-auto grid max-w-[1080px] gap-12 px-8 py-16 md:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-sm text-neutral-500">Let’s</p>
          <h2 className="mt-2 max-w-xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            design incredible work together.
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm text-neutral-500">Email</p>
            <a href={siteMetadata.email} className="mt-2 block text-sm hover:underline">
              contact@mmoizhassan.com
            </a>
            <Link href="/book" className="mt-4 inline-flex rounded-full bg-black px-4 py-2 text-sm text-white">
              Book Now
            </Link>
          </div>
          <div>
            <p className="text-sm text-neutral-500">Social</p>
            <ul className="mt-2 space-y-1 text-sm">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-3 px-8 py-5 text-sm text-neutral-500">
          <p>© 2026 M Moiz Hassan</p>
          <div className="flex gap-4">
            <Link href="/#work" className="hover:text-black">Work</Link>
            <Link href="/#services" className="hover:text-black">Services</Link>
            <Link href="/blog" className="hover:text-black">Blog</Link>
            <Link href="/contact" className="hover:text-black">Contact</Link>
          </div>
        </div>
      </div>
      <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 shadow-lg">
        <div className="pr-1">
          <p className="text-sm font-medium leading-none">Speak to me</p>
          <p className="mt-1 text-xs text-neutral-500">Email or book a call</p>
        </div>
        <a href={siteMetadata.email} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 6h16v12H4z" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </a>
        <Link href="/book" aria-label="Book a call" className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M8 3v4M16 3v4M4 10h16" />
          </svg>
        </Link>
      </div>
    </footer>
  );
}
