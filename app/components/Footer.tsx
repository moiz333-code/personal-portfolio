import Link from "next/link";
import { siteMetadata } from "app/data/siteMetadata";
import { SpeakDock } from "./SpeakDock";
import { BookButton } from "./booking/BookButton";
import { SectionWash } from "./SectionWash";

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
    <footer className="relative border-t border-[#dedede] text-neutral-950">
      <SectionWash tone="pink" />
      <div className="relative mx-auto grid max-w-[1080px] gap-12 px-8 py-16 md:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-sm text-neutral-500">Let’s</p>
          <h2 className="mt-2 max-w-xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            build the next service together.
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm text-neutral-500">Email</p>
            <a href={siteMetadata.email} className="mt-2 block text-sm hover:underline">
              contact@mmoizhassan.com
            </a>
            <BookButton className="mt-4 inline-flex rounded-full bg-black px-4 py-2 text-sm text-white">
              Book Now
            </BookButton>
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
      <SpeakDock />
    </footer>
  );
}
