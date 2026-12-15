/**
 * Per-section washes caused hard color seams between blocks.
 * Atmosphere is now a single fixed PageWash in layout.tsx.
 * Keep this export so existing call sites stay valid.
 */
export function SectionWash(_props?: { tone?: "hero" | "blue" | "pink" }) {
  return null;
}
