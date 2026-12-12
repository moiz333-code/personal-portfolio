const blue = "radial-gradient(circle at 45% 40%, #4f7df5 0%, #8fb4ff 50%, transparent 72%)";
const pink = "radial-gradient(circle at 50% 40%, #9fe3d8 0%, #f7a8c4 50%, transparent 72%)";

export function SectionWash({ tone = "blue" }: { tone?: "hero" | "blue" | "pink" }) {
  const swapped = tone === "pink";
  const leftOpacity = tone === "hero" ? 0.34 : swapped ? 0.28 : 0.32;
  const rightOpacity = tone === "hero" ? 0.48 : swapped ? 0.22 : 0.24;
  const isHero = tone === "hero";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute rounded-full blur-[80px] ${
          isHero
            ? "-left-16 -top-10 h-[320px] w-[320px] md:-left-28 md:-top-16 md:h-[620px] md:w-[620px]"
            : "-left-8 -top-16 h-[240px] w-[240px] md:-left-24 md:-top-32 md:h-[560px] md:w-[560px]"
        }`}
        style={{ background: swapped ? pink : blue, opacity: leftOpacity }}
      />
      <div
        className={`absolute rounded-full blur-[90px] ${
          isHero
            ? "-right-12 -top-6 h-[280px] w-[280px] md:-right-24 md:-top-10 md:h-[580px] md:w-[580px]"
            : "-right-10 -top-12 hidden h-[220px] w-[220px] md:block md:-right-20 md:-top-28 md:h-[520px] md:w-[520px]"
        }`}
        style={{ background: swapped ? blue : pink, opacity: rightOpacity }}
      />
      {isHero ? (
        <div
          className="absolute bottom-8 left-1/3 hidden h-[260px] w-[260px] rounded-full blur-[70px] md:block"
          style={{ background: "radial-gradient(circle, #b090d8, transparent 70%)", opacity: 0.28 }}
        />
      ) : null}
    </div>
  );
}
