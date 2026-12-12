import { getService } from "app/data/services";
import { blogGradientFor } from "app/lib/blogGradient";
import { ServiceGlyph } from "./ServiceGlyph";

type Gradient = ReturnType<typeof blogGradientFor>;

function FallbackMark({ ink }: { ink: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8M8 11h6" />
    </svg>
  );
}

/** Decorative layer for blog gradient cards — soft marks, rings, icon plate. */
export function BlogGradientArt({
  slug,
  gradient,
  size = "hero",
}: {
  slug: string;
  gradient: Gradient;
  size?: "hero" | "card";
}) {
  const service = getService(slug);
  const hero = size === "hero";

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)",
          backgroundSize: hero ? "22px 22px" : "18px 18px",
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full opacity-45 ${hero ? "-right-16 -top-10 h-56 w-56" : "-right-8 -top-8 h-36 w-36"}`}
        style={{ background: `radial-gradient(circle, ${gradient.c}99 0%, transparent 70%)` }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full opacity-40 ${hero ? "-bottom-20 -left-10 h-48 w-48" : "-bottom-10 -left-6 h-28 w-28"}`}
        style={{ background: `radial-gradient(circle, ${gradient.a} 0%, transparent 70%)` }}
      />

      {/* Soft orbital rings */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full border opacity-30 ${hero ? "right-10 top-10 h-28 w-28" : "right-4 top-4 h-16 w-16"}`}
        style={{ borderColor: gradient.ink }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full border opacity-20 ${hero ? "right-6 top-6 h-36 w-36" : "right-2 top-2 h-20 w-20"}`}
        style={{ borderColor: gradient.ink }}
      />

      {/* Icon plate */}
      <div
        aria-hidden="true"
        className={`absolute flex items-center justify-center rounded-2xl backdrop-blur-[2px] ${
          hero ? "right-8 top-8 h-14 w-14 md:right-12 md:top-12 md:h-16 md:w-16" : "right-4 top-4 h-11 w-11"
        }`}
        style={{
          color: gradient.ink,
          background: "rgba(255,255,255,0.42)",
          border: `1px solid ${gradient.ink}22`,
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
        }}
      >
        {service ? (
          <ServiceGlyph icon={service.icon} size={hero ? 24 : 18} />
        ) : (
          <FallbackMark ink={gradient.ink} />
        )}
      </div>

      {/* Bottom accent bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 opacity-50"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${gradient.c} 35%, ${gradient.b} 65%, transparent 100%)`,
        }}
      />
    </>
  );
}
