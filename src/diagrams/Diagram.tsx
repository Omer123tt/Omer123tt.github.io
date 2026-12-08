import { useEffect, useRef, useState, type ReactNode } from "react";

/** Becomes true the first time the element is at least 25% visible, and stays true. */
export function useSeenOnce<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

type Props = {
  /** Full description of everything the diagram shows, for screen readers. */
  label: string;
  caption?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Has buttons inside: exposed as a labelled group, since an image role would hide them. */
  interactive?: boolean;
};

/** Frame for every case-study diagram: role="img" with a full label, animates once when seen. */
export function Diagram({ label, caption, children, className = "", interactive }: Props) {
  const { ref, seen } = useSeenOnce<HTMLElement>();
  return (
    <figure ref={ref} data-on={seen || undefined} className={`dg rounded-2xl border border-line bg-surface p-4 sm:p-7 ${className}`}>
      <div role={interactive ? "group" : "img"} aria-label={label}>
        {children}
      </div>
      {caption && <figcaption className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Stagger helper: style={d(i * 40)} sets the transition delay. */
export const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
