import { encode } from "uqr";

/** QR code as crisp SVG, drawn in the current text colour. */
export function QrCode({ value, className = "", title }: { value: string; className?: string; title: string }) {
  const { data, size } = encode(value, { ecc: "M", border: 0 });
  let d = "";
  data.forEach((row, y) =>
    row.forEach((on, x) => {
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }),
  );
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={title} shapeRendering="crispEdges">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
