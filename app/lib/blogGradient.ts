/** Soft editorial palettes — distinct from service hero cards (which go brand → black). */
const palettes = [
  { a: "#E8F1FF", b: "#C5D4F7", c: "#8FA8D9", ink: "#1E2A44" },
  { a: "#FFF0E8", b: "#F5C9B0", c: "#D4896A", ink: "#3D2418" },
  { a: "#EAF7F0", b: "#B8E0C8", c: "#6BAF8A", ink: "#1C3D2C" },
  { a: "#F5EEFF", b: "#D4C4F0", c: "#9B82C9", ink: "#2A1F44" },
  { a: "#FFF8E7", b: "#F0DEAA", c: "#C9A84C", ink: "#3D3414" },
  { a: "#E8FBFC", b: "#B5E4E8", c: "#5BA8B0", ink: "#16383C" },
  { a: "#FFE8EF", b: "#F0B8C8", c: "#C96B84", ink: "#401820" },
  { a: "#EEF2F7", b: "#C8D2DE", c: "#7A8FA3", ink: "#1F2A36" },
  { a: "#F0FFF4", b: "#C5EBD0", c: "#6DB887", ink: "#1A3D28" },
  { a: "#FFF5F0", b: "#E8C4B0", c: "#B87A5C", ink: "#3A2418" },
  { a: "#F3F0FF", b: "#C9C0E8", c: "#8578B8", ink: "#241E40" },
  { a: "#F7F4E8", b: "#DDD5B0", c: "#A89860", ink: "#33301A" },
] as const;

function hashSlug(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

export function blogGradientFor(slug: string) {
  const palette = palettes[hashSlug(slug) % palettes.length];
  const angle = 120 + (hashSlug(slug) % 60);
  return {
    ...palette,
    angle,
    background: `
      radial-gradient(ellipse 80% 70% at 12% 18%, ${palette.a} 0%, transparent 55%),
      radial-gradient(ellipse 70% 60% at 88% 12%, ${palette.b} 0%, transparent 50%),
      radial-gradient(ellipse 60% 50% at 70% 88%, ${palette.c}55 0%, transparent 55%),
      linear-gradient(${angle}deg, ${palette.a} 0%, ${palette.b} 48%, ${palette.c} 100%)
    `,
  };
}
