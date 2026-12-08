/* The whole method on one line, under the key numbers of a case study.
   Each stage links to its section; the stage of the section being read is lit,
   both here and in a slim strip that stays under the nav once this has scrolled away. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useSeenOnce, d } from "../../diagrams/Diagram";

export type Stage = {
  title: string;
  /** Shorter name for the sticky strip (defaults to title). */
  short?: string;
  detail?: string;
  /** Parallel methods drawn side by side inside the stage. */
  lanes?: string[];
  /** Section id the stage links to. */
  to: string;
  /** Sections that light this stage while they are in view (defaults to [to]). */
  sections?: string[];
  /** The model's output: drawn as the end of the line. */
  output?: boolean;
  /** Relative width when drawn horizontally. */
  grow?: number;
};

/* Tailwind needs whole class names, so each breakpoint has its own set. */
const AT = {
  lg: {
    ol: "lg:max-w-none lg:flex-row lg:items-stretch",
    li: "lg:flex-1 lg:flex-row",
    link: "lg:flex-col lg:flex-nowrap lg:items-start lg:gap-x-0",
    detail: "lg:mt-1 lg:basis-auto",
    lanes: "lg:mt-2 lg:basis-auto lg:self-stretch lg:grid-cols-1 lg:gap-1",
    conn: "lg:w-4 lg:py-0",
    arrow: "lg:rotate-0",
  },
  xl: {
    ol: "xl:max-w-none xl:flex-row xl:items-stretch",
    li: "xl:flex-1 xl:flex-row",
    link: "xl:flex-col xl:flex-nowrap xl:items-start xl:gap-x-0",
    detail: "xl:mt-1 xl:basis-auto",
    lanes: "xl:mt-2 xl:basis-auto xl:self-stretch xl:grid-cols-1 xl:gap-1",
    conn: "xl:w-4 xl:py-0",
    arrow: "xl:rotate-0",
  },
};

const isOn = (s: Stage, active: string) => (s.sections ?? [s.to]).includes(active);

type Props = {
  stages: Stage[];
  sectionIds: string[];
  label: string;
  /** Width from which the stages run left to right (below it they stack). */
  horizontalAt?: keyof typeof AT;
};

export function Workflow({ stages, sectionIds, label, horizontalAt = "lg" }: Props) {
  const active = useActiveSection(sectionIds);
  const { ref, seen } = useSeenOnce<HTMLElement>();
  const number = useMemo(() => Object.fromEntries(sectionIds.map((id, i) => [id, String(i + 1).padStart(2, "0")])), [sectionIds]);
  const at = AT[horizontalAt];

  // The strip shows once the full workflow has scrolled up under the nav.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: "-64px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return (
    <>
      {/* The workflow, the strip and the contents list all link the sections: let keyboard users jump past them. */}
      <Link
        to={{ hash: sectionIds[0] }}
        className="sr-only focus:not-sr-only focus:mt-6 focus:inline-block focus:rounded focus:bg-signal focus:px-3 focus:py-1.5 focus:text-signal-ink"
      >
        Skip to the first section
      </Link>
      <nav ref={ref} data-on={seen || undefined} aria-label={label} className="dg mt-10">
        <p className="mb-3 font-mono text-xs text-muted">The workflow · select a stage to jump to it</p>
        <ol className={`flex max-w-xl flex-col ${at.ol}`}>
          {stages.map((s, i) => {
            const on = isOn(s, active);
            return (
              <li key={s.title} className={`a-up flex min-w-0 flex-col ${at.li}`} style={{ ...d(i * 70), flexGrow: s.grow }}>
                {i > 0 && (
                  <div aria-hidden="true" className={`flex shrink-0 items-center justify-center self-center py-0.5 text-faint ${at.conn}`}>
                    <svg viewBox="0 0 16 16" className={`size-4 rotate-90 ${at.arrow}`}>
                      <path d="M1 8h12M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
                <Link
                  to={{ hash: s.to }}
                  aria-current={on ? "step" : undefined}
                  className={`flex min-h-11 min-w-0 flex-1 flex-row flex-wrap items-baseline gap-x-2 rounded-xl border px-3 py-2 transition-colors duration-300 motion-reduce:transition-none ${at.link} ${
                    on ? "border-signal bg-signal/10" : s.output ? "border-text/40 bg-raised hover:border-text" : "border-line bg-surface hover:border-muted"
                  }`}
                >
                  <span aria-hidden="true" className={`font-mono text-xs ${on ? "text-signal" : "text-faint"}`}>
                    {number[s.to]}
                  </span>
                  <span className="sr-only">Section {number[s.to]}: </span>
                  <span className="text-sm font-medium leading-snug text-text">{s.title}</span>
                  {s.detail && <span className={`text-xs leading-snug text-muted ${at.detail}`}>{s.detail}</span>}
                  {s.lanes && (
                    <span className={`mb-0.5 mt-1.5 grid basis-full grid-cols-3 gap-1.5 ${at.lanes}`}>
                      {s.lanes.map((l) => (
                        <span key={l} className={`rounded-md border px-1.5 py-0.5 text-center text-xs leading-tight ${on ? "border-signal/50 text-text" : "border-line text-muted"}`}>
                          {l}
                        </span>
                      ))}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
      <Strip stages={stages} active={active} show={past} label={label} />
    </>
  );
}

/** Slim copy of the workflow under the nav, while the reader is in the sections. */
function Strip({ stages, active, show, label }: { stages: Stage[]; active: string; show: boolean; label: string }) {
  const list = useRef<HTMLOListElement>(null);
  // Keep the lit stage in view on narrow screens (scrolls the strip only, never the page).
  useEffect(() => {
    const ol = list.current;
    const li = ol?.querySelector<HTMLElement>("[aria-current]")?.parentElement;
    if (!ol || !li) return;
    const left = li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2;
    ol.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active, show]);

  return (
    <nav
      aria-label={`${label}, compact`}
      inert={!show}
      className={`no-print fixed inset-x-0 top-16 z-30 border-b border-line bg-bg/95 sm:bg-bg/90 sm:backdrop-blur transition-[opacity,translate] duration-300 motion-reduce:transition-none ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <ol
        ref={list}
        className="no-scrollbar relative mx-auto flex max-xl:[mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)] max-w-[1240px] items-center gap-1 overflow-x-auto px-5 py-2 sm:px-8">
        {stages.map((s, i) => {
          const on = isOn(s, active);
          return (
            <li key={s.title} className="flex shrink-0 items-center gap-1">
              {i > 0 && (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3 text-faint">
                  <path d="M1 8h12M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <Link
                to={{ hash: s.to }}
                aria-current={on ? "step" : undefined}
                className={`relative whitespace-nowrap rounded-full border px-2.5 py-1 text-xs before:absolute before:inset-x-0 before:-inset-y-[9px] before:content-[''] transition-colors motion-reduce:transition-none ${
                  on ? "border-signal bg-signal/10 font-medium text-text" : "border-transparent text-muted hover:text-text"
                }`}
              >
                {s.short ?? s.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
