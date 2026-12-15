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
        className="absolute -left-28 -top-16 h-[420px] w-[420px] rounded-full blur-[90px] md:h-[640px] md:w-[640px]"
        style={{ background: blue, opacity: 0.4 }}
      />
      <div
        className="absolute -right-24 -top-10 h-[380px] w-[380px] rounded-full blur-[95px] md:h-[580px] md:w-[580px]"
        style={{ background: pink, opacity: 0.38 }}
      />
      <div
        className="absolute -left-20 top-[38%] h-[320px] w-[320px] -translate-y-1/2 rounded-full blur-[90px] md:h-[500px] md:w-[500px]"
        style={{ background: blue, opacity: 0.36 }}
      />
      <div
        className="absolute -right-16 top-[55%] h-[300px] w-[300px] -translate-y-1/2 rounded-full blur-[90px] md:h-[480px] md:w-[480px]"
        style={{ background: pink, opacity: 0.34 }}
      />
      <div
        className="absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full blur-[90px] md:h-[560px] md:w-[560px]"
        style={{ background: blue, opacity: 0.4 }}
      />
      <div
        className="absolute -bottom-20 -right-20 h-[340px] w-[340px] rounded-full blur-[95px] md:h-[520px] md:w-[520px]"
        style={{ background: pink, opacity: 0.38 }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] md:block md:h-[360px] md:w-[360px]"
        style={{ background: lilac, opacity: 0.28 }}
      />
    </div>
  );
}
