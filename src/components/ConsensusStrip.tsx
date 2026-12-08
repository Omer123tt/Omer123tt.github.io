import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

/* An illustration of the research method, not real data:
   three selectors each pick features; the ones all three agree on are kept. */
const N = 24;
const CONSENSUS = [1, 3, 4, 8, 11, 12, 15, 18, 20, 22];
const ROWS = [
  { name: "Random Forest", picks: [...CONSENSUS, 0, 9, 17] },
  { name: "Ant Colony", picks: [...CONSENSUS, 6, 13, 23] },
  { name: "Grey Wolf", picks: [...CONSENSUS, 2, 9, 16] },
  { name: "Kept by all three", picks: CONSENSUS, final: true },
];

export function ConsensusStrip() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? ROWS.length : 0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) {
      setPhase(ROWS.length);
      return;
    }
    setPhase(0);
    const timers = ROWS.map((_, i) => window.setTimeout(() => setPhase(i + 1), 700 + i * 650));
    return () => timers.forEach(clearTimeout);
  }, [reduce, run]);

  const done = phase >= ROWS.length;

  return (
    <figure className="grid gap-8 rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col justify-between gap-6 lg:col-span-4">
        <figcaption className="text-muted">
          How my detector picks its features: three methods rank them, and only the ones all three agree on are kept.
        </figcaption>
        <div className="flex items-end justify-between gap-4">
          <p>
            <span className="block font-display text-[2.75rem] font-semibold leading-none tracking-tight">99.89%</span>
            <span className="mt-2 block text-sm text-muted">detection on UNSW Bot-IoT with 10 features, 0.087 ms per sample</span>
          </p>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            disabled={!done || !!reduce}
            aria-label="Replay the animation"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:text-text disabled:opacity-0"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3 lg:col-span-8" aria-hidden="true">
        {ROWS.map((row, r) => {
          const on = phase > r;
          return (
            <div key={row.name} className={`grid items-center gap-x-5 gap-y-1.5 sm:grid-cols-[9rem_1fr] ${row.final ? "mt-5 border-t border-line pt-5" : ""}`}>
              <span className={`text-sm ${row.final ? "font-medium text-text" : "text-muted"}`}>{row.name}</span>
              <div className="grid gap-[3px] sm:gap-1" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
                {Array.from({ length: N }, (_, i) => {
                  const lit = on && row.picks.includes(i);
                  return (
                    <motion.span
                      key={i}
                      className="block aspect-square max-h-6 rounded-[3px] sm:rounded"
                      initial={false}
                      animate={{
                        backgroundColor: lit ? (row.final ? "var(--signal)" : "var(--muted)") : "var(--cell)",
                        opacity: lit && !row.final ? 0.7 : 1,
                        scale: lit && row.final && !reduce ? [1, 1.25, 1] : 1,
                      }}
                      transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : i * 0.012 }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="sr-only">
        Illustration: Random Forest, Ant Colony and Grey Wolf each select features; ten features chosen by all three are kept.
      </p>
    </figure>
  );
}
