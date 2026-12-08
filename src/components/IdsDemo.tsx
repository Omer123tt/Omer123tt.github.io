import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Pause, Play, ShieldAlert, ShieldCheck } from "lucide-react";
import { demo } from "../data/profile";

/* A SIMULATION of a lightweight IDS reading IoT traffic. Synthetic flows, a toy
   scoring rule and (until replaced in profile.ts) illustrative feature names.
   It shows the idea of the paper: decide from only 10 measurements. */

type Flow = { id: number; device: string; values: number[]; verdict: "normal" | string };

// Deterministic random numbers, so the pre-rendered page and the browser start identical.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Which of the 10 feature slots each simulated attack pushes up (toy signatures).
const SIGNATURE: Record<string, number[]> = {
  DDoS: [0, 1, 7],
  DoS: [0, 8, 9],
  Reconnaissance: [4, 6, 3],
};

function makeFlow(id: number, r: () => number): Flow {
  const device = demo.devices[Math.floor(r() * demo.devices.length)];
  const isAttack = r() < 0.28;
  const attack = demo.attacks[Math.floor(r() * demo.attacks.length)];
  const values = Array.from({ length: 10 }, () => 0.12 + r() * 0.38);
  if (isAttack) for (const i of SIGNATURE[attack] ?? []) values[i] = 0.78 + r() * 0.22;
  // Toy rule: flag a flow when two or more of the 10 features are far above normal.
  const high = values.filter((v) => v > 0.75).length;
  return { id, device, values, verdict: high >= 2 ? attack : "normal" };
}

const ROWS = 7;
const r0 = rng(20260108);
const INITIAL = Array.from({ length: ROWS }, (_, i) => makeFlow(1000 + ROWS - i, r0));

export function IdsDemo() {
  const reduce = useReducedMotion();
  const [flows, setFlows] = useState(INITIAL);
  // Start streaming only after the page has loaded, so the demo never competes with first paint.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (document.readyState === "complete") return setLoaded(true);
    const on = () => setLoaded(true);
    window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);
  const [stats, setStats] = useState({ seen: ROWS, flagged: INITIAL.filter((f) => f.verdict !== "normal").length });
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const gen = useRef<() => number>(null);
  const userChose = useRef(false);
  const nextId = useRef(INITIAL[0].id + 1);

  // Respect reduced motion: start paused unless the visitor presses play.
  useEffect(() => {
    if (reduce && !userChose.current) setPlaying(false);
  }, [reduce]);

  // Pause while scrolled out of view or in a background tab.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || !loaded) return;
    gen.current ??= rng(Date.now() % 100000);
    const t = window.setInterval(() => {
      const f = makeFlow(nextId.current++, gen.current!);
      setFlows((prev) => [f, ...prev.slice(0, ROWS - 1)]);
      setStats((s) => ({ seen: s.seen + 1, flagged: s.flagged + (f.verdict !== "normal" ? 1 : 0) }));
    }, 1100);
    return () => clearInterval(t);
  }, [playing, visible, loaded]);

  const toggle = () => {
    userChose.current = true;
    setPlaying((p) => !p);
  };

  return (
    <figure
      ref={box}
      className="relative overflow-hidden rounded-2xl border border-line bg-surface font-mono text-[0.8rem] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]"
      aria-labelledby="ids-cap"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="flex items-center gap-2 text-text">
          <span className="relative flex size-2" aria-hidden="true">
            {playing && visible && <span className="absolute inline-flex size-full rounded-full bg-signal opacity-60 motion-safe:animate-ping" />}
            <span className={`relative inline-flex size-2 rounded-full ${playing ? "bg-signal" : "bg-faint"}`} />
          </span>
          ids-sim <span className="text-faint">· {playing ? "running" : "paused"}</span>
        </p>
        <button
          type="button"
          onClick={toggle}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 py-1 text-muted sm:min-h-0 transition-colors hover:border-signal hover:text-text"
        >
          {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <figcaption id="ids-cap" className="border-b border-line px-4 py-2.5 text-xs leading-relaxed text-faint">
        <span className="rounded bg-raised px-1.5 py-0.5 text-muted">SIMULATION</span> Synthetic IoT flows and a toy rule, not the
        trained model. Each flow is judged on 10 features only{demo.featuresAreReal ? "." : " (names illustrative)."}
      </figcaption>

      {/* The stream is decorative for screen readers; the summary below states what it shows. */}
      <ol aria-hidden="true" className="relative h-[calc(5*2.6rem+0.75rem)] overflow-hidden px-2 py-1.5 sm:h-[calc(7*2.6rem+0.75rem)]">
        {flows.map((f, i) => {
          const attack = f.verdict !== "normal";
          return (
            <li
              key={f.id}
              className={`ids-row flex h-[2.6rem] items-center gap-2 rounded-lg sm:gap-3 px-2 ${i === 0 && !reduce ? "ids-row-new" : ""} ${
                attack ? "bg-signal/[0.07]" : ""
              } ${i >= 5 ? "max-sm:hidden" : ""}`}
            >
              {/* The id column gives way in the narrow two-column hero (lg), where names need the room. */}
              <span className="hidden w-[3.2rem] text-faint sm:block lg:hidden xl:block">#{f.id}</span>
              <span className="min-w-0 flex-1 truncate text-muted">
                {f.device} <span className="text-faint max-sm:hidden lg:max-xl:hidden">→ gw</span>
              </span>
              <span className="flex h-6 items-end gap-[3px]">
                {f.values.map((v, j) => (
                  <span
                    key={j}
                    className={`w-[5px] rounded-[1.5px] ${v > 0.75 ? "bg-signal" : "bg-faint/60"}`}
                    style={{ height: `${Math.round(v * 100)}%` }}
                  />
                ))}
              </span>
              <span
                className={`inline-flex w-[8.6rem] shrink-0 items-center justify-end gap-1.5 text-right max-sm:w-[6.6rem] ${
                  attack ? "font-medium text-signal" : "text-muted"
                }`}
              >
                {attack ? <ShieldAlert className="size-3.5 shrink-0" /> : <ShieldCheck className="size-3.5 shrink-0" />}
                <span className="truncate">{attack ? (f.verdict === "Reconnaissance" ? "Recon" : f.verdict) : "normal"}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <dl className="grid grid-cols-3 border-t border-line text-xs">
        <div className="border-r border-line px-4 py-3">
          <dt className="text-faint">flows</dt>
          <dd className="mt-0.5 text-base text-text tabular-nums">{stats.seen}</dd>
        </div>
        <div className="border-r border-line px-4 py-3">
          <dt className="text-faint">flagged</dt>
          <dd className="mt-0.5 text-base text-signal tabular-nums">{stats.flagged}</dd>
        </div>
        <div className="px-4 py-3">
          <dt className="text-faint">features</dt>
          <dd className="mt-0.5 text-base text-text">10</dd>
        </div>
      </dl>

      <details className="group border-t border-line px-4 py-2.5 text-xs text-faint">
        <summary className="flex min-h-11 cursor-pointer list-none items-center py-1 text-muted hover:text-text sm:min-h-0">
          <span aria-hidden="true" className="group-open:hidden">+ </span>
          <span aria-hidden="true" className="hidden group-open:inline">− </span>
          Which 10 features? {demo.featuresAreReal ? "" : "(illustrative)"}
        </summary>
        <ol className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-5">
          {demo.features.map((name, i) => (
            <li key={name}>
              <span className="text-faint">{i + 1}.</span> <span className="text-muted">{name}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2">
          The real detector, from my paper, outputs normal or attack (the attack types here are for illustration): 99.89% accuracy and 93.45% macro F1 on UNSW Bot-IoT with these 10 features, at 0.087 ms per 1,000 flows.
        </p>
      </details>
    </figure>
  );
}
