const blue = "radial-gradient(circle at 45% 40%, #4f7df5 0%, #8fb4ff 50%, transparent 72%)";
const pink = "radial-gradient(circle at 50% 40%, #9fe3d8 0%, #f7a8c4 50%, transparent 72%)";
const lilac = "radial-gradient(circle, #b090d8, transparent 70%)";

export function SectionWash({ tone = "blue" }: { tone?: "hero" | "blue" | "pink" }) {
  const swapped = tone === "pink";
  const left = swapped ? pink : blue;
  const right = swapped ? blue : pink;
  const leftOpacity = tone === "hero" ? 0.34 : swapped ? 0.28 : 0.3;
  const rightOpacity = tone === "hero" ? 0.48 : swapped ? 0.22 : 0.24;
  const isHero = tone === "hero";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Top corners */}
      <div
        className={`absolute rounded-full blur-[80px] ${
          isHero
            ? "-left-16 -top-10 h-[320px] w-[320px] md:-left-28 md:-top-16 md:h-[620px] md:w-[620px]"
            : "-left-8 -top-10 h-[260px] w-[260px] md:-left-24 md:-top-20 md:h-[520px] md:w-[520px]"
        }`}
        style={{ background: left, opacity: leftOpacity }}
      />
      <div
        className={`absolute rounded-full blur-[90px] ${
          isHero
            ? "-right-12 -top-6 h-[280px] w-[280px] md:-right-24 md:-top-10 md:h-[580px] md:w-[580px]"
            : "-right-10 -top-8 h-[240px] w-[240px] md:block md:-right-20 md:-top-16 md:h-[480px] md:w-[480px]"
        }`}
        style={{ background: right, opacity: rightOpacity }}
      />

      {/* Mid-section so tall blocks (Services, etc.) keep atmosphere while scrolling */}
      {!isHero ? (
        <>
          <div
            className="absolute left-[-10%] top-[42%] h-[220px] w-[220px] -translate-y-1/2 rounded-full blur-[80px] md:h-[420px] md:w-[420px]"
            style={{ background: left, opacity: leftOpacity * 0.75 }}
          />
          <div
            className="absolute right-[-8%] top-[58%] h-[200px] w-[200px] -translate-y-1/2 rounded-full blur-[85px] md:h-[400px] md:w-[400px]"
            style={{ background: right, opacity: rightOpacity * 0.8 }}
          />
        </>
      ) : null}

      {/* Bottom corners — removes the flat grey seam at section ends */}
      <div
        className={`absolute rounded-full blur-[80px] ${
          isHero
            ? "-left-10 bottom-0 h-[240px] w-[240px] md:-left-20 md:h-[420px] md:w-[420px]"
            : "-left-8 -bottom-8 h-[220px] w-[220px] md:-left-20 md:-bottom-16 md:h-[440px] md:w-[440px]"
        }`}
        style={{ background: left, opacity: leftOpacity * 0.85 }}
      />
      <div
        className={`absolute rounded-full blur-[90px] ${
          isHero
            ? "-right-8 bottom-4 h-[220px] w-[220px] md:-right-16 md:h-[400px] md:w-[400px]"
            : "-right-10 -bottom-6 h-[200px] w-[200px] md:-right-16 md:-bottom-12 md:h-[400px] md:w-[400px]"
        }`}
        style={{ background: right, opacity: rightOpacity * 0.9 }}
      />

      {isHero ? (
        <div
          className="absolute bottom-8 left-1/3 hidden h-[260px] w-[260px] rounded-full blur-[70px] md:block"
          style={{ background: lilac, opacity: 0.28 }}
        />
      ) : (
        <div
          className="absolute left-1/2 top-1/2 hidden h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] md:block"
          style={{ background: lilac, opacity: 0.14 }}
        />
      )}
    </div>
  );
}
