"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseButton, Dialog, DialogPanel } from "@headlessui/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useBooking } from "./booking/BookingProvider";
import { ThemeToggle } from "./ThemeToggle";
import { SHOW_PROJECTS } from "app/data/featureFlags";

const links = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#work" },
  { name: "Services", href: "/#services" },
  ...(SHOW_PROJECTS ? [{ name: "Projects", href: "/projects" }] : []),
  { name: "Contact", href: "/#contact" },
  { name: "Blog", href: "/blog" },
];

const sectionOrder = ["home", "about", "work", "services", "contact"] as const;
const hashSections = new Set(sectionOrder);

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();
  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const selectedRef = useRef("Home");
  const hoveringRef = useRef(false);
  const [selected, setSelected] = useState("Home");
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  function movePill(target: HTMLElement) {
    const nav = navRef.current;
    if (!nav) return;
    const navBox = nav.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    setPill({
      left: box.left - navBox.left,
      width: box.width,
      visible: true,
    });
  }

  function placeOnSelected() {
    const target = itemRefs.current[selectedRef.current];
    if (!target) {
      setPill((current) => ({ ...current, visible: false }));
      return;
    }
    movePill(target);
  }

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useLayoutEffect(() => {
    function selectionFromRoute() {
      if (path.startsWith("/blog")) return "Blog";
      if (path.startsWith("/contact")) return "Contact";
      if (SHOW_PROJECTS && path.startsWith("/projects")) return "Projects";
      if (path !== "/") return null;
      const hash = window.location.hash.replace("#", "");
      if (hashSections.has(hash as (typeof sectionOrder)[number])) {
        return hash.charAt(0).toUpperCase() + hash.slice(1);
      }
      return "Home";
    }

    function syncHash(sectionId: string) {
      const next = `#${sectionId}`;
      if (window.location.hash === next) return;
      window.history.replaceState(null, "", next);
    }

    function sync(name: string | null) {
      if (!name) {
        selectedRef.current = "";
        setSelected("");
        if (!hoveringRef.current) setPill((current) => ({ ...current, visible: false }));
        return;
      }
      selectedRef.current = name;
      setSelected(name);
      if (!hoveringRef.current) placeOnSelected();
    }

    function selectionFromScroll() {
      if (path !== "/") return selectionFromRoute();
      const marker = window.innerHeight * 0.35;
      let id: (typeof sectionOrder)[number] = "home";
      for (const sectionId of sectionOrder) {
        const section = document.getElementById(sectionId);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= marker) {
          id = sectionId;
        }
      }
      syncHash(id);
      return id.charAt(0).toUpperCase() + id.slice(1);
    }

    function settle() {
      if (path !== "/") {
        sync(selectionFromRoute());
        return;
      }
      const hash = window.location.hash.replace("#", "");
      const hashed = hash ? document.getElementById(hash) : null;
      if (hashed && hashed.getBoundingClientRect().top > window.innerHeight * 0.45) {
        sync(selectionFromRoute());
        return;
      }
      sync(selectionFromScroll());
    }

    settle();
    const frame = requestAnimationFrame(settle);
    const later = window.setTimeout(settle, 350);

    const onResize = () => {
      if (!hoveringRef.current) placeOnSelected();
    };

    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("hashchange", settle);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(later);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("hashchange", settle);
      window.removeEventListener("resize", onResize);
    };
  }, [path]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex w-full justify-center px-4 sm:px-6">
      <nav
        className="pointer-events-auto relative flex h-14 w-fit max-w-full items-center gap-1.5 rounded-full bg-[rgba(247,244,236,0.62)] p-1.5 shadow-[rgba(10,10,10,0.14)_0px_0px_0px_0.5px,rgba(10,10,10,0.35)_0px_14px_36px_-18px,rgba(10,10,10,0.12)_0px_2px_6px_-2px] backdrop-blur-[16px] backdrop-saturate-[1.8] dark:bg-[rgba(28,28,32,0.72)] dark:shadow-[rgba(255,255,255,0.1)_0px_0px_0px_0.5px,rgba(0,0,0,0.55)_0px_14px_36px_-18px] sm:gap-2"
        aria-label="Menu bar"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.5)_0%,transparent_38%,transparent_62%,rgba(255,255,255,0.18)_100%)] dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_40%,transparent_60%,rgba(255,255,255,0.04)_100%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_0_0_0_1px_rgba(255,255,255,0.4),inset_0_-10px_18px_-14px_rgba(255,255,255,0.55)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
        />

        <Link href="/#home" className="relative z-10 shrink-0 lg:mr-5" aria-label="Moiz Hassan, back to top">
          <img src="/images/navbar-avatar.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-[center_18%] ring-1 ring-black/5 dark:ring-white/10" />
          <span className="absolute right-0 top-0.5 h-3 w-3 rounded-full bg-[#22C55E] ring-2 ring-white dark:ring-[#1c1c20]" />
        </Link>

        <div
          ref={navRef}
          className="relative z-10 hidden items-center lg:flex"
          onMouseLeave={() => {
            hoveringRef.current = false;
            placeOnSelected();
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 h-11 rounded-full bg-[linear-gradient(#ffffff,#f6f3ec)] shadow-[rgba(10,10,10,0.08)_0px_0px_0px_0.5px,rgba(10,10,10,0.22)_0px_2px_8px_-3px] transition-all duration-300 ease-out dark:bg-[linear-gradient(#2a2a30,#1f1f24)] dark:shadow-[rgba(255,255,255,0.08)_0px_0px_0px_0.5px,rgba(0,0,0,0.4)_0px_2px_8px_-3px]"
            style={{
              left: pill.left,
              width: pill.width,
              opacity: pill.visible ? 1 : 0,
            }}
          />
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              ref={(node) => {
                itemRefs.current[link.name] = node;
              }}
              onMouseEnter={(event) => {
                hoveringRef.current = true;
                movePill(event.currentTarget);
              }}
              onClick={() => {
                selectedRef.current = link.name;
                setSelected(link.name);
              }}
              className={`relative z-10 flex h-11 items-center px-4 text-[15px] tracking-tight text-neutral-950 dark:text-neutral-100 ${
                selected === link.name ? "font-medium" : "font-normal"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="relative z-10 flex shrink-0 items-center gap-1.5">
          <ThemeToggle className="hidden sm:flex" />
          <button
            type="button"
            onClick={openBooking}
            className="flex h-11 items-center gap-2 rounded-full bg-neutral-950 pl-4 pr-5 text-[15px] font-medium tracking-tight text-[#edeee1] shadow-[0_8px_20px_-10px_rgba(10,10,10,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors hover:bg-neutral-800 dark:bg-[#f0f0f2] dark:text-[#121212] dark:hover:bg-white"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
              <rect x="2" y="6" width="14" height="12" rx="2" />
            </svg>
            Let’s talk
          </button>
          <ThemeToggle className="sm:hidden" />
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#1f1f1f] dark:text-neutral-100 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M4 6H18M4 11H18M4 16H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      <Dialog open={open} onClose={() => setOpen(false)} className="pointer-events-auto fixed inset-0 z-50 bg-[#f4f4f4] text-neutral-950 dark:bg-[#101012] dark:text-neutral-100 lg:hidden">
        <DialogPanel className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="font-serif text-xl tracking-tight text-neutral-950 dark:text-neutral-100">Moiz Hassan</span>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <CloseButton className="rounded-full border border-black/10 p-2 dark:border-white/15" aria-label="Close menu">
                <svg viewBox="0 0 16 16" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
                </svg>
              </CloseButton>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="py-2 font-serif text-3xl tracking-tight text-neutral-950 dark:text-neutral-100"
              >
                {link.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
              className="mt-6 flex w-fit items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-base font-medium tracking-tight text-[#edeee1] dark:bg-[#f0f0f2] dark:text-[#121212]"
            >
              Let’s talk
            </button>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
