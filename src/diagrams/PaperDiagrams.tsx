/* Diagrams for /research/iot-ids (the Springer paper). Numbers: src/data/studies.ts → paper. */
import { useState } from "react";
import { paper, fmt } from "../data/studies";
import { Diagram, d } from "./Diagram";
import { Key, rng, useHatch } from "./shared";

/* ------------------------------------------------------------------ 1 */
const DEVICES = [
  { name: "Camera", cpu: 0.24, mem: 0.18 },
  { name: "Sensor", cpu: 0.12, mem: 0.1 },
  { name: "Smart meter", cpu: 0.18, mem: 0.14 },
];

function DeviceGlyph({ i }: { i: number }) {
  const s = { fill: "none", stroke: "var(--text)", strokeWidth: 2, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 56 48" className="h-11 w-14" aria-hidden="true">
      {i === 0 && (
        <g {...s}>
          <rect x="4" y="12" width="36" height="26" rx="5" />
          <circle cx="22" cy="25" r="7.5" />
          <circle cx="22" cy="25" r="2.5" fill="var(--signal)" stroke="none" />
          <path d="M40 20 l10 -5 v20 l-10 -5" />
        </g>
      )}
      {i === 1 && (
        <g {...s}>
          <circle cx="28" cy="28" r="7" />
          <path d="M17 17 a15 15 0 0 0 0 22 M39 17 a15 15 0 0 1 0 22" strokeOpacity="0.7" />
          <path d="M10 10 a25 25 0 0 0 0 36 M46 10 a25 25 0 0 1 0 36" strokeOpacity="0.35" />
          <circle cx="28" cy="28" r="2.5" fill="var(--signal)" stroke="none" />
        </g>
      )}
      {i === 2 && (
        <g {...s}>
          <rect x="8" y="6" width="40" height="38" rx="5" />
          <path d="M15 30 a13 13 0 0 1 26 0" />
          <path d="M28 30 l7 -8" stroke="var(--signal)" strokeWidth="2.5" />
          <path d="M16 37 h24" strokeOpacity="0.5" />
        </g>
      )}
    </svg>
  );
}

function Gauge({ label, cap, delay }: { label: string; cap: number; delay: number }) {
  const hatch = useHatch();
  const W = 240;
  return (
    <div className="grid grid-cols-[4.2rem_1fr] items-center gap-2">
      <span className="font-mono text-xs text-muted">{label}</span>
      <svg viewBox={`0 0 ${W} 16`} preserveAspectRatio="none" className="h-4 w-full" aria-hidden="true">
        <defs>{hatch.def}</defs>
        <rect width={W} height="16" rx="3" fill="var(--cell)" />
        {/* What a heavy detector would need: grows past what the device has. */}
        <rect className="a-gx" style={d(delay)} x="0" y="3" width={W} height="10" rx="2" fill={hatch.fill} stroke="var(--signal)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        {/* What the device has. */}
        <rect x="0" y="0" width={W * cap} height="16" rx="3" fill="var(--muted)" />
        <line x1={W * cap} x2={W * cap} y1="-2" y2="18" stroke="var(--text)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export function ProblemDiagram() {
  return (
    <Diagram
      label="Three small IoT devices, a camera, a sensor and a smart meter. Each has a small CPU and memory budget. The bar for what a heavy intrusion detector needs, with a large feature set and a deep model that wants a GPU, runs far past what each device has. Illustration, not measurements."
      caption="Illustrative proportions: the study did not measure these devices. The point is the mismatch: many published detectors use large feature sets and deep models that need a GPU."
    >
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2">
        <Key swatch={<rect width="14" height="14" rx="3" fill="var(--muted)" />}>What the device has</Key>
        <Key
          swatch={
            <g>
              <rect width="14" height="14" rx="3" fill="none" stroke="var(--signal)" />
              <path d="M2 12 L12 2 M-1 8 L8 -1 M6 15 L15 6" stroke="var(--signal)" strokeWidth="2" />
            </g>
          }
        >
          What a heavy IDS needs
        </Key>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {DEVICES.map((dev, i) => (
          <li key={dev.name} className="a-up rounded-xl border border-line bg-bg p-4" style={d(i * 120)}>
            <div className="flex items-center gap-3">
              <DeviceGlyph i={i} />
              <span className="font-medium">{dev.name}</span>
            </div>
            <div className="mt-4 space-y-2.5">
              <Gauge label="CPU" cap={dev.cpu} delay={300 + i * 120} />
              <Gauge label="Memory" cap={dev.mem} delay={420 + i * 120} />
            </div>
            <p className="mt-3 font-mono text-xs text-signal">heavy IDS: does not fit</p>
          </li>
        ))}
      </ul>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 2 */
export function DataTrapDiagram() {
  // 400 attack flows for every benign one in the window used (1:400).
  const cols = 25;
  return (
    <Diagram
      label={`Bot-IoT has ${paper.dataset.flowsLabel} flow records (${paper.dataset.sizeGB} GB). One bar shows the mix in the window used: almost all attacks. Normal traffic is a barely visible sliver: ${fmt(paper.benignInWindow)} benign flows in the window used, a ratio of 1 to 400. Zoomed in: one normal flow next to 400 attack flows. Trained on this raw data, the model labels everything as an attack: accuracy ${paper.raw.accuracy}, but ROC-AUC ${paper.raw.rocAuc}.`}
      caption={
        <>
          On the raw data the model flags everything as an attack. Accuracy looks great ({paper.raw.accuracy}) but ROC-AUC is{" "}
          {paper.raw.rocAuc}: it learned nothing useful. The paper shows this as a warning, not a result.
        </>
      }
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium">Bot-IoT · {paper.dataset.flowsLabel} flow records</span>
        <span className="font-mono text-xs text-muted">{paper.dataset.sizeGB} GB · bar: mix in the window used</span>
      </div>
      <div className="relative mt-3">
        <svg viewBox="0 0 600 34" preserveAspectRatio="none" className="h-9 w-full" aria-hidden="true">
          <rect className="a-gx" x="0" y="0" width="600" height="34" rx="4" fill="var(--signal)" fillOpacity="0.85" />
          {/* The benign sliver: drawn 1.5 units wide so it is visible at all. */}
          <rect className="a-fade" style={d(700)} x="597" y="0" width="1.5" height="34" fill="var(--text)" />
        </svg>
        <div className="mt-1.5 flex justify-between font-mono text-xs text-muted">
          <span>attacks: DDoS, DoS, reconnaissance</span>
          <span className="text-text">↑ benign</span>
        </div>
      </div>

      {/* Zoom callout on the sliver */}
      <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
        <div className="a-up order-2 sm:order-1" style={d(900)}>
          <p className="font-display text-3xl font-semibold tracking-tight">1 : 400</p>
          <p className="mt-1 text-sm text-muted">
            Only <span className="text-text">{fmt(paper.benignInWindow)}</span> benign flows in the window used. For every normal flow, about
            400 attacks.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-sm">
            <div className="rounded-lg border border-line bg-bg p-3">
              <p className="font-mono text-xs text-muted">accuracy</p>
              <p className="font-display text-2xl font-semibold">{paper.raw.accuracy}</p>
              <p className="text-xs text-muted">looks perfect</p>
            </div>
            <div className="rounded-lg border border-signal bg-signal/10 p-3">
              <p className="font-mono text-xs text-signal">ROC-AUC</p>
              <p className="font-display text-2xl font-semibold text-signal">{paper.raw.rocAuc}</p>
              <p className="text-xs text-muted">a coin flip</p>
            </div>
          </div>
        </div>
        <div className="order-1 flex items-center gap-3 justify-self-center sm:order-2">
          <svg viewBox="0 0 160 112" className="w-[13.5rem]" aria-hidden="true">
            <rect x="1" y="1" width="158" height="110" rx="10" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
            <circle className="a-pop" style={d(1000)} cx="13" cy="13" r="3.4" fill="var(--text)" />
            {Array.from({ length: 400 }, (_, i) => {
              const c = i % cols;
              const r = Math.floor(i / cols);
              return <circle key={i} className="a-fade" style={d(1000 + r * 40)} cx={24 + c * 5.3} cy={13 + r * 5.9} r="1.7" fill="var(--signal)" fillOpacity="0.85" />;
            })}
          </svg>
          <div className="space-y-1 font-mono text-xs text-muted">
            <p>
              <span className="mr-1.5 inline-block size-2 rounded-full bg-text align-middle" />1 normal
            </p>
            <p>
              <span className="mr-1.5 inline-block size-2 rounded-full bg-signal align-middle" />
              400 attacks
            </p>
          </div>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 3 */
function SpreadDots() {
  // A few original benign flows; bootstrap copies land near them, nudged by a small jitter.
  const r = rng(404);
  const origin = Array.from({ length: 12 }, () => ({ x: 70 + (r() - 0.5) * 34, y: 55 + (r() - 0.5) * 30 }));
  const copies = Array.from({ length: 84 }, (_, i) => {
    const o = origin[i % origin.length];
    const a = r() * Math.PI * 2;
    const dist = 8 + r() * 44;
    return { x: o.x + Math.cos(a) * dist, y: o.y + Math.sin(a) * dist * 0.62, ox: o.x, oy: o.y };
  });
  return (
    <svg viewBox="0 0 140 110" className="mx-auto w-full max-w-[15rem]" aria-hidden="true">
      {copies.map((c, i) => (
        <circle
          key={i}
          className="a-move"
          style={{ ...d(200 + (i % 20) * 30), "--fx": `${c.ox - c.x}px`, "--fy": `${c.oy - c.y}px` } as React.CSSProperties}
          cx={c.x}
          cy={c.y}
          r="1.9"
          fill="var(--muted)"
          fillOpacity="0.75"
        />
      ))}
      {origin.map((o, i) => (
        <circle key={i} cx={o.x} cy={o.y} r="2.6" fill="var(--text)" />
      ))}
    </svg>
  );
}

export function RebalanceDiagram() {
  const { rebalance: rb } = paper;
  const attackTotal = rb.attacks.reduce((s, a) => s + a.n, 0);
  return (
    <Diagram
      label={`Rebuilding a realistic test set. Target ratio 1 to 100: a grid showing 1 attack flow for about every 100 normal flows. Benign flows expanded to ${fmt(rb.benignTo)} by bootstrap resampling plus a small Gaussian jitter ${rb.jitter} on scaled features. Attacks downsampled to ${fmt(rb.attacksTo)} in their original proportions: DoS ${fmt(rb.attacks[0].n)}, DDoS ${fmt(rb.attacks[1].n)}, reconnaissance ${fmt(rb.attacks[2].n)}. Total ${fmt(rb.total)} flows, split stratified 70, 10 and 20 percent into train, validation and test, keeping 1 to 100 in every split. Test set: ${fmt(rb.testFlows)} flows.`}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {/* a. the target ratio */}
        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">a · target ratio</p>
          <p className="mt-1 font-display text-2xl font-semibold">1 : 100</p>
          <p className="text-sm text-muted">like a real network: mostly normal traffic</p>
          <svg viewBox="0 0 100 100" className="mt-4 w-full max-w-[11rem]" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => {
              const attack = i === 67;
              return (
                <circle
                  key={i}
                  className="a-pop"
                  style={d(i * 8)}
                  cx={5 + (i % 10) * 10}
                  cy={5 + Math.floor(i / 10) * 10}
                  r={attack ? 4 : 3}
                  fill={attack ? "var(--signal)" : "var(--muted)"}
                  fillOpacity={attack ? 1 : 0.55}
                />
              );
            })}
          </svg>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Key swatch={<circle cx="7" cy="7" r="4" fill="var(--signal)" />}>1 attack</Key>
            <Key swatch={<circle cx="7" cy="7" r="3.5" fill="var(--muted)" fillOpacity="0.55" />}>normal flow</Key>
          </div>
        </div>

        {/* b. benign up-sampling */}
        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">b · benign flows</p>
          <p className="mt-1 font-display text-2xl font-semibold">
            {fmt(paper.benignInWindow)} <span className="text-muted">→</span> {fmt(rb.benignTo)}
          </p>
          <p className="text-sm text-muted">
            bootstrap resampling + small jitter <span className="whitespace-nowrap font-mono text-xs text-text">{rb.jitter}</span> on scaled features
          </p>
          <div className="mt-3">
            <SpreadDots />
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Key swatch={<circle cx="7" cy="7" r="3.5" fill="var(--text)" />}>original flow</Key>
            <Key swatch={<circle cx="7" cy="7" r="3" fill="var(--muted)" />}>resampled + jittered</Key>
          </div>
        </div>

        {/* c. attacks down-sampled */}
        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">c · attacks, original proportions kept</p>
          <p className="mt-1 font-display text-2xl font-semibold">→ {fmt(rb.attacksTo)}</p>
          <svg viewBox="0 0 400 26" preserveAspectRatio="none" className="mt-4 h-7 w-full" aria-hidden="true">
            {(() => {
              let x = 0;
              return rb.attacks.map((a, i) => {
                const w = (a.n / attackTotal) * 400;
                const el = (
                  <rect key={a.name} className="a-gx" style={d(200 + i * 250)} x={x} y="0" width={Math.max(w - 2, 2)} height="26" rx="3" fill="var(--signal)" fillOpacity={1 - i * 0.3} />
                );
                x += w;
                return el;
              });
            })()}
          </svg>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {rb.attacks.map((a) => (
              <li key={a.name}>
                <p className="font-mono text-xs text-muted">{a.name === "Reconnaissance" ? "Recon" : a.name}</p>
                <p className="font-medium">{fmt(a.n)}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* d. the split */}
        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">d · stratified split of {fmt(rb.total)} flows</p>
          <p className="mt-1 font-display text-2xl font-semibold">70 / 10 / 20</p>
          <p className="text-sm text-muted">the 1 : 100 ratio holds in every part</p>
          <div className="mt-4 flex h-9 w-full gap-1">
            {rb.split.map((s, i) => (
              <div
                key={s.name}
                className={`a-gx flex items-center justify-center rounded-md font-mono text-xs ${i === 2 ? "bg-signal text-signal-ink" : "bg-raised text-text"}`}
                style={{ ...d(300 + i * 200), width: `${s.pct}%` }}
              >
                {s.pct}%
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-1 font-mono text-xs text-muted">
            {rb.split.map((s) => (
              <span key={s.name} style={{ width: `${s.pct}%` }} className="truncate">
                {s.name === "Validation" ? "val" : s.name.toLowerCase()}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm">
            Test set: <span className="font-medium">{fmt(rb.testFlows)} flows</span>
          </p>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 4 */
function Slabs() {
  return (
    <svg viewBox="0 0 64 52" className="h-12 w-16" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className="a-move"
          style={{ ...d(i * 160), "--fx": "-26px" } as React.CSSProperties}
          d={`M12 ${30 - i * 10} l20 -8 l24 8 l-20 8 z`}
          fill={i === 2 ? "var(--signal)" : "var(--raised)"}
          stroke="var(--text)"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

function StationGlyph({ kind }: { kind: "clean" | "encode" | "scale" }) {
  const st = { fill: "none", stroke: "var(--text)", strokeWidth: 1.8 };
  return (
    <svg viewBox="0 0 64 40" className="h-10 w-16" aria-hidden="true">
      {kind === "clean" && (
        <g {...st}>
          {/* box plot: whiskers, box, an outlier removed */}
          <line x1="6" y1="20" x2="16" y2="20" />
          <rect x="16" y="12" width="22" height="16" rx="2" />
          <line x1="27" y1="12" x2="27" y2="28" />
          <line x1="38" y1="20" x2="48" y2="20" />
          <circle cx="58" cy="20" r="3" stroke="var(--signal)" />
          <line x1="54" y1="16" x2="62" y2="24" stroke="var(--signal)" />
        </g>
      )}
      {kind === "encode" && (
        <g {...st}>
          <rect x="4" y="8" width="22" height="10" rx="3" />
          <rect x="4" y="22" width="22" height="10" rx="3" />
          <path d="M30 13 h8 M30 27 h8" stroke="var(--signal)" />
          <text x="46" y="17" fontSize="12" fill="var(--text)" stroke="none" fontFamily="var(--font-mono)">
            1
          </text>
          <text x="46" y="31" fontSize="12" fill="var(--text)" stroke="none" fontFamily="var(--font-mono)">
            2
          </text>
        </g>
      )}
      {kind === "scale" && (
        <g {...st}>
          <path d="M4 34 C18 34 22 6 32 6 C42 6 46 34 60 34" />
          <line x1="32" y1="6" x2="32" y2="36" strokeDasharray="2 3" stroke="var(--signal)" />
        </g>
      )}
    </svg>
  );
}

export function PrepDiagram() {
  const { prep } = paper;
  const stations = [
    { kind: "clean" as const, name: "Clean", text: "drop incomplete, illogical and duplicated flows; IQR outlier filter", chips: [] as string[] },
    { kind: "encode" as const, name: "Encode", text: "ordinal, not one-hot, to keep the swarm search space small", chips: prep.encoded },
    { kind: "scale" as const, name: "Scale", text: "z-score and robust scaling for wide-range numbers", chips: prep.scaled },
  ];
  return (
    <Diagram
      label={`Data preparation. The data streams in chunks of ${prep.chunk} so it fits in ${prep.ramGB} GB of RAM. Each chunk passes three stations: clean (remove incomplete, illogical and duplicated flows, IQR outlier filter), encode (ordinal encoding of ${prep.encoded.join(", ")}), and scale (z-score and robust scaling of ${prep.scaled.join(", ")}). Four engineered features are added: ${prep.engineered.join(", ")}.`}
    >
      <ol className="relative grid gap-4 lg:grid-cols-[auto_1fr_1fr_1fr]">
        {/* the track the chunks travel along */}
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <line className="a-draw" pathLength={1} x1="4" y1="50" x2="99" y2="50" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="1" />
        </svg>
        <li className="relative flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface p-4 lg:flex-col lg:justify-center lg:text-center">
          <Slabs />
          <div>
            <p className="font-medium">Chunks</p>
            <p className="font-mono text-xs text-muted">{prep.chunk}</p>
            <p className="font-mono text-xs text-muted">fits {prep.ramGB} GB RAM</p>
          </div>
        </li>
        {stations.map((s, i) => (
          <li key={s.name} className="a-up relative rounded-xl border border-line bg-bg p-4" style={d(400 + i * 220)}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">
                <span className="mr-2 font-mono text-xs text-signal">{i + 1}</span>
                {s.name}
              </p>
              <StationGlyph kind={s.kind} />
            </div>
            <p className="mt-2 text-sm text-muted">{s.text}</p>
            {!!s.chips.length && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {s.chips.map((c) => (
                  <li key={c} className="rounded bg-raised px-1.5 py-0.5 font-mono text-xs">
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <div className="a-up mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-signal/50 bg-signal/[0.06] p-4" style={d(1200)}>
        <span className="mr-2 text-sm font-medium">+ 4 engineered features</span>
        {prep.engineered.map((f) => (
          <span key={f} className="rounded border border-signal/60 px-2 py-0.5 font-mono text-xs text-signal">
            {f}
          </span>
        ))}
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 5 */
export function FunnelDiagram() {
  const stages = paper.funnel;
  // Which cells survive each stage is not published; positions here are arbitrary.
  const survivorsOf = (n: number, keep: number) => {
    const r = rng(n * 31 + keep);
    const idx = Array.from({ length: n }, (_, i) => i).sort(() => r() - 0.5);
    return new Set(idx.slice(0, keep));
  };
  return (
    <Diagram
      label={`Feature funnel. 35 features enter. The filter stage (Chi-square, mutual information, ANOVA F-test) keeps 13. The embedded stage (L1-regularised Logistic Regression and Random Forest importance) keeps 12. The consensus vote keeps 10: ${paper.top10.join(", ")}.`}
      caption="Each row shows the features entering a stage; the faded ones are dropped. Positions are only a picture: the paper publishes the final 10, not which features left at each stage."
    >
      <div className="space-y-5">
        {stages.slice(0, 3).map((s, si) => {
          const next = stages[si + 1];
          const keep = survivorsOf(s.n, next.n);
          return (
            <div key={s.stage} className="grid gap-2 md:grid-cols-[13rem_1fr] md:items-center md:gap-6">
              <div>
                <p className="text-sm">
                  <span className="font-mono text-xs text-muted">{s.n} →</span> <span className="font-medium">{next.stage}</span>{" "}
                  <span className="font-mono text-xs text-signal">→ {next.n}</span>
                </p>
                <p className="text-xs text-muted">{next.how}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-[3px] md:justify-start">
                {Array.from({ length: s.n }, (_, i) => (
                  <span
                    key={i}
                    className={`a-dim block size-[7px] rounded-[2px] sm:size-3 ${keep.has(i) ? "bg-text" : "border border-faint"}`}
                    style={d(150 + si * 450 + i * 10)}
                  />
                ))}
              </div>
            </div>
          );
        })}
        <div className="grid gap-2 border-t border-line pt-5 md:grid-cols-[13rem_1fr] md:items-center md:gap-6">
          <p className="text-sm font-medium">
            The Top-10 <span className="ml-1.5 font-mono text-xs text-signal">10 of 35</span>
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {paper.top10.map((f, i) => (
              <li key={f} className="a-pop rounded-md bg-signal px-2 py-1 font-mono text-xs text-signal-ink" style={d(1400 + i * 50)}>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 6 */
export function SwarmDiagram() {
  // ACO: paths from the colony to candidate features; pheromone builds on good choices.
  const nodes = [
    { x: 250, y: 30, good: true },
    { x: 268, y: 62, good: false },
    { x: 276, y: 96, good: true },
    { x: 268, y: 130, good: false },
    { x: 250, y: 162, good: true },
    { x: 224, y: 190, good: false },
  ];
  const nest = { x: 36, y: 112 };
  // GWO: alpha, beta, delta and candidates moving toward them.
  const leaders = [
    { k: "α", x: 150, y: 96 },
    { k: "β", x: 126, y: 128 },
    { k: "δ", x: 176, y: 130 },
  ];
  const r = rng(77);
  const wolves = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + r() * 0.3;
    const start = { x: 150 + Math.cos(a) * (104 + r() * 20), y: 115 + Math.sin(a) * (76 + r() * 10) };
    const end = { x: 150 + Math.cos(a) * (36 + r() * 14), y: 116 + Math.sin(a) * (30 + r() * 10) };
    return { start, end };
  });
  return (
    <Diagram
      label="Illustration of the two nature-inspired searches. Left, Ant Colony Optimization: ants leave the colony and build feature subsets; pheromone builds up on paths to useful features, so thick amber trails lead to good features and faint trails to poor ones. Right, Grey Wolf Optimizer: candidate solutions move toward the three best wolves, alpha, beta and delta, closing in on a compact subset. PSO was also tried but was unstable on the ordinal-encoded space."
      caption="An illustration of how each search behaves, not a trace of the real run. PSO was also tried but was unstable on the ordinal-encoded space, so the final method uses ACO and GWO."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="font-medium">Ant Colony Optimization</p>
          <p className="text-sm text-muted">pheromone builds up on useful features</p>
          <svg viewBox="0 0 300 224" className="mt-3 w-full max-w-[25rem]" aria-hidden="true">
            {nodes.map((n, i) => {
              const path = `M${nest.x} ${nest.y} Q ${(nest.x + n.x) / 2} ${n.y + (n.y < 112 ? -24 : 24)} ${n.x} ${n.y}`;
              return (
                <g key={i}>
                  <path
                    className="a-draw"
                    pathLength={1}
                    style={d(i * 160)}
                    d={path}
                    fill="none"
                    stroke={n.good ? "var(--signal)" : "var(--faint)"}
                    strokeWidth={n.good ? 5 : 1.4}
                    strokeOpacity={n.good ? 0.85 : 0.6}
                    strokeLinecap="round"
                  />
                  <circle cx={n.x} cy={n.y} r="9" fill={n.good ? "var(--signal)" : "var(--bg)"} stroke={n.good ? "var(--signal)" : "var(--faint)"} strokeWidth="1.5" />
                </g>
              );
            })}
            <circle cx={nest.x} cy={nest.y} r="20" fill="var(--raised)" stroke="var(--text)" strokeWidth="1.5" />
            <text x={nest.x} y={nest.y + 4.5} textAnchor="middle" fontSize="13" fill="var(--text)" fontFamily="var(--font-mono)">
              nest
            </text>
          </svg>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Key swatch={<line x1="1" y1="7" x2="13" y2="7" stroke="var(--signal)" strokeWidth="4" strokeLinecap="round" />}>strong trail: useful feature</Key>
            <Key swatch={<line x1="1" y1="7" x2="13" y2="7" stroke="var(--faint)" strokeWidth="1.4" />}>faint trail: weak feature</Key>
          </div>
        </div>
        <div>
          <p className="font-medium">Grey Wolf Optimizer</p>
          <p className="text-sm text-muted">candidates follow the three best wolves</p>
          <svg viewBox="0 0 300 224" className="mt-3 w-full max-w-[25rem]" aria-hidden="true">
            {wolves.map((w, i) => (
              <g key={i}>
                <line
                  className="a-draw"
                  pathLength={1}
                  style={d(300 + i * 40)}
                  x1={w.start.x}
                  y1={w.start.y}
                  x2={w.end.x}
                  y2={w.end.y}
                  stroke="var(--faint)"
                  strokeOpacity="0.55"
                  strokeDasharray="1"
                />
                <circle cx={w.start.x} cy={w.start.y} r="3" fill="none" stroke="var(--faint)" strokeOpacity="0.7" />
                <circle
                  className="a-move"
                  style={{ ...d(300 + i * 40), "--fx": `${w.start.x - w.end.x}px`, "--fy": `${w.start.y - w.end.y}px` } as React.CSSProperties}
                  cx={w.end.x}
                  cy={w.end.y}
                  r="5"
                  fill="var(--muted)"
                />
              </g>
            ))}
            {leaders.map((l) => (
              <g key={l.k}>
                <circle cx={l.x} cy={l.y} r="13" fill="var(--signal)" />
                <text x={l.x} y={l.y + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--signal-ink)">
                  {l.k}
                </text>
              </g>
            ))}
          </svg>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Key swatch={<circle cx="7" cy="7" r="5.5" fill="var(--signal)" />}>α β δ: the three best</Key>
            <Key swatch={<><circle cx="3" cy="7" r="2.2" fill="none" stroke="var(--faint)" /><circle cx="10.5" cy="7" r="3" fill="var(--muted)" /></>}>candidate: start, then now</Key>
          </div>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 7 */
const VOTERS = ["RF", "ACO", "GWO"] as const;

export function ConsensusVoteDiagram() {
  const [sel, setSel] = useState<string>(paper.unanimous[0]);
  const all = (f: string) => paper.unanimous.includes(f);
  const detail = (f: string) =>
    all(f)
      ? `${f}: chosen by Random Forest, ACO and GWO (and by every method tested).`
      : `${f}: chosen by at least two of Random Forest, ACO and GWO.`;
  return (
    <Diagram
      interactive
      label={`Consensus vote. Random Forest, ACO and GWO each propose features; a feature is kept if at least two of the three choose it. The Top-10 kept: ${paper.top10.join(", ")}. ${paper.unanimous.join(", ")} were chosen by every method tested; each of the other six by at least two of the three.`}
      caption={
        <>
          Rule: <span className="text-text">kept if at least 2 of 3 choose it</span>. Requiring two votes filters out features only one method happened to
          like. The paper names the four chosen by every method; for the other six, the source records the result of the vote (at least two), so they are shown
          as such rather than guessed.
        </>
      }
    >
      <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2">
        <Key swatch={<circle cx="7" cy="7" r="5" fill="var(--signal)" />}>chosen</Key>
        <Key swatch={<rect x="1" y="3" width="12" height="8" rx="4" fill="none" stroke="var(--signal)" strokeWidth="1.5" />}>at least 2 of 3</Key>
      </div>
      <div className="grid gap-x-8 md:grid-cols-2">
        {[paper.top10.slice(0, 5), paper.top10.slice(5)].map((col, ci) => (
          <div key={ci} className={ci === 1 ? "max-md:-mt-px" : ""}>
            <div className={`grid grid-cols-[1fr_repeat(3,2.75rem)_3.5rem] items-center border-b border-line pb-2 font-mono text-xs text-muted ${ci === 1 ? "max-md:hidden" : ""}`}>
              <span>feature</span>
              {VOTERS.map((v) => (
                <span key={v} className="text-center">
                  {v}
                </span>
              ))}
              <span className="text-right">result</span>
            </div>
            <ul>
              {col.map((f, i) => {
                const on = sel === f;
                return (
                  <li key={f}>
                    <button
                      type="button"
                      onClick={() => setSel(f)}
                      aria-pressed={on}
                      className={`grid min-h-11 w-full grid-cols-[1fr_repeat(3,2.75rem)_3.5rem] items-center border-b border-l-2 border-b-line py-2.5 text-left transition-colors ${on ? "border-l-signal bg-raised" : "border-l-transparent hover:bg-raised/60"}`}
                    >
                      <span className={`pl-2 font-mono text-sm ${on ? "text-text" : "text-muted"}`}>{f}</span>
                      {all(f) ? (
                        VOTERS.map((v, k) => (
                          <span key={v} className="flex justify-center">
                            <span className="a-pop block size-3.5 rounded-full bg-signal" style={d(200 + (ci * 5 + i) * 90 + k * 60)} />
                          </span>
                        ))
                      ) : (
                        <span className="col-span-3 flex justify-center px-2">
                          <span className="a-gx flex h-5 w-full items-center justify-center rounded-full border-[1.5px] border-signal font-mono text-xs text-signal" style={d(200 + (ci * 5 + i) * 90)}>
                            2+ of 3
                          </span>
                        </span>
                      )}
                      <span className="pr-2 text-right font-mono text-xs text-signal">kept</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 min-h-[3rem] rounded-lg bg-bg px-3 py-2.5 text-sm" aria-live="polite">
        {detail(sel)}
      </p>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 8 */
function Sigmoid() {
  return <path d="M-18 10 C-6 10 -6 -10 0 -10 C6 -10 6 -10 18 -10" transform="translate(0 0)" fill="none" stroke="var(--signal-ink)" strokeWidth="2.4" />;
}

export function ModelDiagram() {
  const f = paper.top10;
  const H = 300;
  const rowY = (i: number) => 22 + i * ((H - 44) / 9);
  const node = { x: 420, y: H / 2 };
  return (
    <Diagram
      label={`The model. The 10 selected features, ${f.join(", ")}, feed a single Logistic Regression with the SAGA solver and an L2 penalty, which outputs one of two labels: normal or attack. Trained and tested on CPU only, Google Colab Pro, 12 GB RAM, no GPU.`}
      caption="One linear model, one decision. Trained and run on CPU only (Google Colab Pro, 12 GB RAM, no GPU) to match edge constraints."
    >
      {/* Desktop: features fan into one node, then two outcomes */}
      <svg viewBox={`0 0 680 ${H}`} className="hidden w-full sm:block" aria-hidden="true">
        {f.map((name, i) => (
          <g key={name}>
            <path
              className="a-draw"
              pathLength={1}
              style={d(150 + i * 70)}
              d={`M150 ${rowY(i)} C 290 ${rowY(i)} 300 ${node.y} ${node.x - 46} ${node.y}`}
              fill="none"
              stroke="var(--muted)"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
            <rect x="20" y={rowY(i) - 12} width="130" height="24" rx="6" fill="var(--bg)" stroke="var(--line)" />
            <text x="34" y={rowY(i) + 4.5} fontSize="13" fill="var(--text)" fontFamily="var(--font-mono)">
              {name}
            </text>
          </g>
        ))}
        <g className="a-pop" style={d(900)}>
          <circle cx={node.x} cy={node.y} r="46" fill="var(--signal)" />
          <g transform={`translate(${node.x} ${node.y - 8})`}>
            <Sigmoid />
          </g>
          <text x={node.x} y={node.y + 22} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--signal-ink)">
            LR
          </text>
        </g>
        <text x={node.x} y={node.y + 70} textAnchor="middle" fontSize="13" fill="var(--muted)" fontFamily="var(--font-mono)">
          SAGA · L2
        </text>
        {[
          { y: node.y - 62, label: "Normal", strong: false },
          { y: node.y + 62, label: "Attack", strong: true },
        ].map((o, k) => (
          <g key={o.label}>
            <path
              className="a-draw"
              pathLength={1}
              style={d(1200 + k * 150)}
              d={`M${node.x + 46} ${node.y} C ${node.x + 100} ${node.y} ${node.x + 100} ${o.y} 560 ${o.y}`}
              fill="none"
              stroke={o.strong ? "var(--signal)" : "var(--text)"}
              strokeWidth="2"
            />
            <rect className="a-fade" style={d(1400 + k * 150)} x="560" y={o.y - 16} width="100" height="32" rx="16" fill={o.strong ? "var(--signal)" : "var(--raised)"} />
            <text className="a-fade" style={d(1400 + k * 150)} x="610" y={o.y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill={o.strong ? "var(--signal-ink)" : "var(--text)"}>
              {o.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Mobile: stacked */}
      <div className="sm:hidden">
        <ul className="grid grid-cols-2 gap-1.5">
          {f.map((name, i) => (
            <li key={name} className="a-up rounded-md border border-line bg-bg px-2 py-1.5 text-center font-mono text-xs" style={d(i * 50)}>
              {name}
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 280 46" className="w-full" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} className="a-draw" pathLength={1} style={d(500 + i * 40)} x1={20 + i * 26.7} y1="0" x2="140" y2="46" stroke="var(--muted)" strokeOpacity="0.5" />
          ))}
        </svg>
        <div className="a-pop mx-auto grid size-24 place-items-center rounded-full bg-signal text-center text-signal-ink" style={d(900)}>
          <div>
            <svg viewBox="-20 -14 40 28" className="mx-auto h-6 w-10" aria-hidden="true">
              <Sigmoid />
            </svg>
            <p className="text-sm font-semibold">LR</p>
          </div>
        </div>
        <p className="mt-2 text-center font-mono text-xs text-muted">SAGA · L2</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <p className="a-fade rounded-full bg-raised py-2 text-center text-sm font-semibold" style={d(1300)}>
            Normal
          </p>
          <p className="a-fade rounded-full bg-signal py-2 text-center text-sm font-semibold text-signal-ink" style={d(1400)}>
            Attack
          </p>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 9 */
type Metric = "sizeMB" | "inferMs" | "trainS";
function SmallMultiple({ title, unit, metric, note }: { title: string; unit: string; metric: Metric; note: string }) {
  const max = Math.max(...paper.results.map((r) => r[metric]));
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="font-medium">{title}</p>
      <p className="font-mono text-xs text-muted">
        {unit} · {note}
      </p>
      <ul className="mt-4 space-y-3">
        {paper.results.map((r, i) => {
          const lr = r.short === "LR";
          return (
            <li key={r.short} className="grid grid-cols-[4.6rem_1fr] items-center gap-2">
              <span className={`text-xs ${lr ? "font-semibold text-signal" : "text-muted"}`}>{r.short}</span>
              <div className="flex items-center gap-2">
                <div className="h-3.5 flex-1">
                  <div
                    className={`a-gx h-full rounded-sm ${lr ? "bg-signal" : "bg-muted"}`}
                    style={{ ...d(200 + i * 160), width: `${Math.max((r[metric] / max) * 100, 1.5)}%` }}
                  />
                </div>
                <span className={`w-14 text-right font-mono text-xs ${lr ? "text-signal" : "text-muted"}`}>{metric === "trainS" ? trainFmt(r[metric]) : r[metric].toFixed(metric === "inferMs" ? 3 : 2)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Training times as the paper prints them: 10.0, 3.14, 48.10. */
const trainFmt = (s: number) => s.toFixed(Number.isInteger(s) ? 1 : 2);

export function ResultsDiagram() {
  const R = paper.results;
  return (
    <Diagram
      label={`Results on the 1 to 100 test set of ${fmt(paper.rebalance.testFlows)} flows. Model size: Logistic Regression ${R[0].sizeMB.toFixed(2)} MB, LightGBM ${R[1].sizeMB.toFixed(2)} MB, Random Forest ${R[2].sizeMB.toFixed(2)} MB. Inference per 1,000 flows: ${R[0].inferMs}, ${R[1].inferMs} and ${R[2].inferMs} ms. Training time: ${R.map((r) => trainFmt(r.trainS)).join(", ").replace(/, ([^,]+)$/, " and $1")} seconds, LightGBM fastest. ${R.map((r) => `${r.model}: accuracy ${r.accuracy.toFixed(2)}%, macro F1 ${r.macroF1.toFixed(2)}%, precision ${r.precision.toFixed(2)}%, recall ${r.recall.toFixed(2)}%, ROC-AUC ${r.rocAuc.toFixed(2)}%, PR-AUC ${r.prAuc.toFixed(2)}%`).join(". ")}.`}
      caption="Logistic Regression is the smallest and fastest at inference. LightGBM trains faster (3.14 s against 10.0 s), and both tree models catch a larger share of attacks (higher recall)."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <SmallMultiple title="Model size" unit="MB" metric="sizeMB" note="smaller is better" />
        <SmallMultiple title="Inference" unit="ms per 1,000 flows" metric="inferMs" note="lower is better" />
        <SmallMultiple title="Training" unit="seconds" metric="trainS" note="lower is better" />
      </div>
      {/* Phones: metrics down the side, the three models across, so nothing scrolls sideways. */}
      <table className="mt-6 w-full text-left text-sm sm:hidden">
        <caption className="sr-only">Accuracy metrics on the 1:100 test set, percent</caption>
        <thead>
          <tr className="border-b border-line font-mono text-xs text-muted">
            <th scope="col" className="py-2 font-normal">%</th>
            {R.map((r) => (
              <th key={r.model} scope="col" className={`px-1 py-2 text-right font-normal ${r.short === "LR" ? "text-signal" : ""}`}>
                {r.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(
            [
              ["Accuracy", "accuracy"],
              ["Macro F1", "macroF1"],
              ["Precision", "precision"],
              ["Recall", "recall"],
              ["ROC-AUC", "rocAuc"],
              ["PR-AUC", "prAuc"],
            ] as const
          ).map(([name, key]) => (
            <tr key={key} className="border-b border-line">
              <th scope="row" className="py-2 text-xs font-normal text-muted">
                {name}
              </th>
              {R.map((r) => (
                <td key={r.model} className={`px-1 py-2 text-right font-mono text-xs ${r.short === "LR" ? "text-text" : "text-muted"}`}>
                  {r[key].toFixed(2)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <caption className="sr-only">Accuracy metrics on the 1:100 test set, percent</caption>
          <thead>
            <tr className="border-b border-line font-mono text-xs text-muted">
              {["Model", "Accuracy", "Macro F1", "Precision", "Recall", "ROC-AUC", "PR-AUC"].map((h) => (
                <th key={h} scope="col" className="px-2 py-2 font-normal first:pl-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {R.map((r) => {
              const lr = r.short === "LR";
              return (
                <tr key={r.model} className={`border-b border-line ${lr ? "bg-signal/[0.08]" : ""}`}>
                  <th scope="row" className={`px-2 py-2.5 font-medium first:pl-2 ${lr ? "text-signal" : ""}`}>
                    {r.model}
                  </th>
                  {[r.accuracy, r.macroF1, r.precision, r.recall, r.rocAuc, r.prAuc].map((v, k) => (
                    <td key={k} className={`px-2 py-2.5 font-mono text-xs ${lr ? "text-text" : "text-muted"}`}>
                      {v.toFixed(2)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Diagram>
  );
}

/* ----------------------------------------------------------------- 10 */
export function RecallDiagram() {
  const lr = paper.results[0];
  const caught = Math.round(lr.recall); // 76.92% → about 77 in 100
  return (
    <Diagram
      label={`Attack recall of ${lr.recall}%: of every 100 attacks in the test set, about ${caught} are caught and ${100 - caught} are missed. Precision is ${lr.precision.toFixed(0)}%, so there are no false alarms. Accuracy is high mainly because 99% of the test traffic is normal.`}
      caption={`Recall ${lr.recall}%, rounded to about ${caught} of every 100 attacks. Precision ${lr.precision.toFixed(0)}%: no false alarms. Accuracy is high mainly because 99% of the test traffic is normal.`}
    >
      <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
        <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[15rem]" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => {
            const hit = i < caught;
            return (
              <circle
                key={i}
                className="a-pop"
                style={d(i * 14)}
                cx={10 + (i % 10) * 20}
                cy={10 + Math.floor(i / 10) * 20}
                r="7"
                fill={hit ? "var(--signal)" : "none"}
                stroke={hit ? "var(--signal)" : "var(--muted)"}
                strokeWidth="1.6"
              />
            );
          })}
        </svg>
        <div className="space-y-4">
          <div>
            <p className="font-display text-4xl font-semibold tracking-tight text-signal">≈ {caught}</p>
            <p className="text-sm text-muted">attacks caught out of 100</p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold tracking-tight">≈ {100 - caught}</p>
            <p className="text-sm text-muted">missed: about one in four</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Key swatch={<circle cx="7" cy="7" r="5" fill="var(--signal)" />}>caught</Key>
            <Key swatch={<circle cx="7" cy="7" r="5" fill="none" stroke="var(--muted)" strokeWidth="1.5" />}>missed</Key>
          </div>
        </div>
      </div>
    </Diagram>
  );
}
