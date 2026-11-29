"use client";

import { useLayoutEffect, useRef } from "react";

const projects = [
  {
    name: "Kora",
    type: "Consulting Site",
    image: "https://framerusercontent.com/images/wn56GiYIGN9okbMTZQ8fV2UQ0.jpg",
    href: "https://launchfolio.framer.website/projects/essentia",
    slot: "left-[8%] top-[6%] w-[76%]",
    rotate: 10,
    z: 4,
  },
  {
    name: "KYMA",
    type: "AI Agency",
    image: "https://framerusercontent.com/images/tBF8hMQFxONWA4CXtHf3R4.jpg",
    href: "https://launchfolio.framer.website/projects/quantum",
    slot: "left-[18%] top-0 w-[80%]",
    rotate: 15,
    z: 3,
  },
  {
    name: "Mugen",
    type: "Design studio",
    image: "https://framerusercontent.com/images/AZe7hFsRlGAWp9spF25RMEwS0gA.jpg",
    href: "https://launchfolio.framer.website/projects/orbital",
    slot: "left-0 top-[18%] w-[70%]",
    rotate: -6,
    z: 1,
  },
  {
    name: "Axiom",
    type: "Ecommerce Site",
    image: "https://framerusercontent.com/images/q3ruKmoVYmFXP9EeyZlQPnTDuVw.jpg",
    href: "https://launchfolio.framer.website/projects/axiom",
    slot: "right-0 top-[24%] w-[68%]",
    rotate: 5,
    z: 2,
  },
];

export function HeroMonitorStage() {
  return (
    <div id="hero-stage" className="relative mx-auto hidden h-[350px] w-full max-w-xl lg:block">
      {projects.map((project) => (
        <div key={project.name} data-hero-slot={project.name} className={`pointer-events-none absolute aspect-[4/3] ${project.slot}`} />
      ))}
    </div>
  );
}

export default function ProjectShowcase() {
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function place() {
      const grid = document.getElementById("project-grid");
      const stage = document.getElementById("hero-stage");
      const stageBox = stage?.getBoundingClientRect();
      const canFly = !reduce && stageBox && stageBox.width > 0 && grid;

      let progress = 1;
      if (canFly && grid && stage) {
        const stageTop = stage.getBoundingClientRect().top + window.scrollY;
        const gridTop = grid.getBoundingClientRect().top + window.scrollY;
        const start = Math.max(0, stageTop - 120);
        const end = Math.max(start + 1, gridTop - 200);
        progress = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
      }

      const flying = progress < 0.985;

      projects.forEach((project, index) => {
        const frame = frameRefs.current[index];
        const cell = cellRefs.current[index];
        const slot = document.querySelector<HTMLElement>(`[data-hero-slot="${project.name}"]`);
        if (!frame || !cell) return;

        if (!canFly || !slot) {
          frame.style.transform = "none";
          frame.style.zIndex = "1";
          frame.style.pointerEvents = "auto";
          return;
        }

        const cellBox = cell.getBoundingClientRect();
        const slotBox = slot.getBoundingClientRect();
        const dx = slotBox.left + slotBox.width / 2 - (cellBox.left + cellBox.width / 2);
        const dy = slotBox.top + slotBox.height / 2 - (cellBox.top + cellBox.height / 2);
        const scale = slotBox.width / cellBox.width;
        const t = 1 - progress;

        frame.style.transform = `translate(${dx * t}px, ${dy * t}px) rotate(${project.rotate * t}deg) scale(${1 + (scale - 1) * t})`;
        frame.style.transformOrigin = "center center";
        frame.style.zIndex = flying ? String(30 + project.z) : "1";
        frame.style.pointerEvents = flying ? "none" : "auto";
      });
    }

    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div id="project-grid" className="mt-10 grid gap-10 md:grid-cols-2">
      {projects.map((project, index) => (
        <article key={project.name}>
          <div
            ref={(node) => {
              cellRefs.current[index] = node;
            }}
          >
            <a
              ref={(node) => {
                frameRefs.current[index] = node;
              }}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block"
            >
              <img
                src={project.image}
                alt={`${project.name} project`}
                className="h-[280px] w-full rounded-3xl object-cover shadow-[0_24px_70px_rgba(0,0,0,0.16)] md:h-[340px]"
              />
              <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.16)] transition-opacity duration-200 group-hover:opacity-100">
                View Project
              </span>
            </a>
          </div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-medium">{project.name}</p>
              <p className="text-sm text-neutral-500">{project.type}</p>
            </div>
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-neutral-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              View Project
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
