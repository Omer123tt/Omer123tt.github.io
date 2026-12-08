/* Small building blocks shared by the case-study diagrams. */
import { useId } from "react";

/** Deterministic random numbers so the pre-rendered page and the browser draw the same marks. */
export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Diagonal amber hatching, used for "does not fit" / "removed" areas. */
export function useHatch(color = "var(--signal)", opacity = 0.55) {
  const id = useId().replace(/:/g, "");
  const def = (
    <pattern id={`h${id}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="transparent" />
      <line x1="0" y1="0" x2="0" y2="6" stroke={color} strokeWidth="2.5" strokeOpacity={opacity} />
    </pattern>
  );
  return { def, fill: `url(#h${id})` };
}

/** Legend swatch + text. */
export function Key({ swatch, children }: { swatch: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
        {swatch}
      </svg>
      {children}
    </span>
  );
}

export const pct = (n: number, digits = 2) => `${n.toFixed(digits)}%`;
