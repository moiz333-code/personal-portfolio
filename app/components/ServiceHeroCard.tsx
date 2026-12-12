import type { ServiceDetail } from "app/data/services";
import { ServiceGlyph } from "./ServiceGlyph";

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = Number.parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function ServiceHeroCard({ service }: { service: ServiceDetail }) {
  const { r, g, b } = hexToRgb(service.color);
  const base = `rgb(${r}, ${g}, ${b})`;
  const mid = `rgba(${r}, ${g}, ${b}, 0.7)`;
  const glow = `${service.color}66`;

  return (
    <div
      className="relative mb-10 w-full overflow-hidden rounded-2xl md:mb-14"
      style={{
        background: `linear-gradient(135deg, ${base} 0%, ${mid} 46%, rgba(10, 10, 10, 0.94) 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 30% 25%, ${glow} 0%, transparent 62%)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 52%)" }}
      />

      <div className="relative flex min-h-[230px] flex-col justify-between gap-10 p-8 md:min-h-[300px] md:p-14">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-[#edeee1] md:h-14 md:w-14"
          style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.22)" }}
        >
          <ServiceGlyph icon={service.icon} size={22} />
        </div>
        <p
          className="max-w-2xl font-serif font-semibold leading-[1.25] text-[#edeee1]"
          style={{ fontSize: "clamp(1.15rem, 2.6vw, 1.9rem)" }}
        >
          {service.summary}
        </p>
      </div>
    </div>
  );
}
