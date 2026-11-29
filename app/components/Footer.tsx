import Link from "next/link";
import { SpeakDock } from "./SpeakDock";
import { SectionWash } from "./SectionWash";

export function Footer(): JSX.Element {
  return (
    <footer className="relative border-t border-[#dedede] text-neutral-950">
      <SectionWash />
      <div className="relative mx-auto flex max-w-[1080px] justify-center px-8 py-16">
        <div className="max-w-xl text-left">
          <p className="text-sm text-neutral-500">Let’s</p>
          <h2 className="mt-2 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            Build the next service together.
          </h2>
        </div>
      </div>
      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-3 px-8 py-5 text-sm text-neutral-500">
          <p>© 2026 M Moiz Hassan</p>
          <div className="flex gap-4">
            <Link href="/#about" className="hover:text-black">About</Link>
            <Link href="/#services" className="hover:text-black">Services</Link>
            <Link href="/#work" className="hover:text-black">Work</Link>
            <Link href="/blog" className="hover:text-black">Blog</Link>
            <Link href="/contact" className="hover:text-black">Contact</Link>
          </div>
        </div>
      </div>
      <SpeakDock />
    </footer>
  );
}
