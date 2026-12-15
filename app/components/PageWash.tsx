const blue = "radial-gradient(circle at 45% 40%, #4f7df5 0%, #8fb4ff 50%, transparent 72%)";
const pink = "radial-gradient(circle at 50% 40%, #9fe3d8 0%, #f7a8c4 50%, transparent 72%)";
const lilac = "radial-gradient(circle, #b090d8, transparent 70%)";

/** One continuous wash for the whole site — no per-section color seams. */
export function PageWash() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -left-28 -top-16 h-[460px] w-[460px] rounded-full blur-[70px] md:h-[700px] md:w-[700px]"
        style={{ background: blue, opacity: 0.9 }}
      />
      <div
        className="absolute -right-24 -top-10 h-[420px] w-[420px] rounded-full blur-[75px] md:h-[640px] md:w-[640px]"
        style={{ background: pink, opacity: 0.82 }}
      />
      <div
        className="absolute -left-20 top-[38%] h-[360px] w-[360px] -translate-y-1/2 rounded-full blur-[70px] md:h-[560px] md:w-[560px]"
        style={{ background: blue, opacity: 0.75 }}
      />
      <div
        className="absolute -right-16 top-[55%] h-[340px] w-[340px] -translate-y-1/2 rounded-full blur-[70px] md:h-[520px] md:w-[520px]"
        style={{ background: pink, opacity: 0.7 }}
      />
      <div
        className="absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full blur-[70px] md:h-[620px] md:w-[620px]"
        style={{ background: blue, opacity: 0.85 }}
      />
      <div
        className="absolute -bottom-20 -right-20 h-[380px] w-[380px] rounded-full blur-[75px] md:h-[580px] md:w-[580px]"
        style={{ background: pink, opacity: 0.78 }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] md:h-[420px] md:w-[420px]"
        style={{ background: lilac, opacity: 0.45 }}
      />
    </div>
  );
}
