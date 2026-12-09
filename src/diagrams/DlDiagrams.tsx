/* Diagrams for /research/dl-ids (the B.Tech major project). Numbers: src/data/studies.ts → dl. */
import { useState } from "react";
import { dl, fmt } from "../data/studies";
import { Diagram, d } from "./Diagram";
import { rng, useHatch } from "./shared";

/* ------------------------------------------------------------------ 1 */
export function ImbalanceDiagram() {
  const W = dl.window;
  const known = W.shares.reduce((s, x) => s + x.pct, 0);
  const rest = +(100 - known).toFixed(2);
  // Attack families in neutral steps; benign in text colour. Amber is kept for meaning elsewhere.
  const blocks = [
    ...W.shares.filter((s) => s.name !== "Benign").map((s, i) => ({ ...s, fill: "var(--muted)", op: 1 - i * 0.25 })),
    { name: "Other families", pct: rest, fill: "var(--muted)", op: 0.3 },
    { name: "Benign", pct: 2.33, fill: "var(--text)", op: 1 },
  ];
  const benign = W.shares.find((s) => s.name === "Benign")!;
  const attackPct = (100 - benign.pct).toFixed(2);
  return (
    <Diagram
      label={`CICIoT2023 working window of ${fmt(W.flows)} flows, drawn as proportional blocks: DDoS 72.31%, DoS 17.20%, Mirai 5.57%, all other attack families together, and benign traffic only 2.33% (${fmt(benign.n!)} flows). Two levels of imbalance: benign versus attack, and inside the attacks, where a few flood types dominate. Magnified: Web-based attacks are 320 flows (0.04%) and brute-force 204 flows (0.03%), tiny even next to benign.`}
      caption="Two levels of imbalance: benign against attack (macro), and inside the attacks, where a few flood types dominate (micro)."
    >
      <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium">
          Working window: <span className="font-mono">{fmt(W.flows)}</span> flows
        </span>
        <span className="text-xs text-muted">
          {dl.classes} classes, {dl.features} features, {dl.csvFiles} CSV files
        </span>
      </p>

      {/* micro-level bracket over the attacks */}
      <div className="mt-4 flex items-end text-xs text-muted" style={{ paddingRight: `${benign.pct}%` }}>
        <div className="flex-1 border-x border-t border-line px-2 pt-0.5 pb-1 text-center">Micro: inside the attacks ({attackPct}%), floods dominate</div>
      </div>
      <div className="mt-1 flex h-14 w-full gap-[2px] overflow-hidden rounded-md">
        {blocks.map((b, i) => (
          <div
            key={b.name}
            className="relative flex items-center overflow-hidden"
            style={{ width: `${b.pct}%`, background: `color-mix(in srgb, ${b.fill} ${b.op * 100}%, transparent)` }}
          >
            {i === 0 && <span className="whitespace-nowrap px-2 font-mono text-xs text-bg">{b.name} {b.pct.toFixed(2)}%</span>}
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-end text-xs">
        <span className="whitespace-nowrap border-x border-b border-line px-2 pb-0.5 text-text">
          Macro: benign {benign.pct}% against <span className="max-sm:hidden">attacks </span>
          {attackPct}%
        </span>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-5">
        {blocks.map((b) => (
          <li key={b.name} className="flex items-center gap-2">
            <span className="size-3 shrink-0 rounded-sm" style={{ background: `color-mix(in srgb, ${b.fill} ${b.op * 100}%, transparent)` }} />
            <span className="text-xs">
              <span className="text-text">{b.name}</span>{" "}
              {b.name !== "Other families" && <span className="font-mono text-muted">{b.pct.toFixed(2)}%</span>}
            </span>
          </li>
        ))}
      </ul>

      {/* magnified */}
      <div className="mt-8 border-t border-line pt-4">
        <p className="text-sm text-muted">Magnified, on one scale with benign traffic:</p>
        <ul className="mt-3 space-y-2">
          {[{ name: "Benign", n: benign.n!, pct: benign.pct }, ...W.tiny].map((t, i) => (
            <li key={t.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
              <span className="text-xs">{t.name}</span>
              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <div className={`h-3 rounded-sm ${i === 0 ? "bg-text" : "bg-muted"}`} style={{ width: `${Math.max((t.n / benign.n!) * 100, 0.6)}%`, minWidth: 3 }} />
                </div>
                <span className="w-[7.5rem] shrink-0 whitespace-nowrap text-xs text-muted">
                  <span className="font-mono">{fmt(t.n)}</span> (<span className="font-mono">{t.pct.toFixed(2)}%</span>)
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 2 */
export function TwoStageDiagram() {
  const hatch = useHatch("var(--muted)", 0.6);
  const s1 = dl.stage1;
  const s2 = dl.stage2;
  // Illustrative class sizes for Stage I (the per-class counts are not in the source).
  const r = rng(34);
  const bars = Array.from({ length: 18 }, (_, i) => (i < 6 ? 150 + r() * 40 : i < 11 ? 70 + r() * 60 : 6 + r() * 40));
  const capY = 120;
  const maxFam = dl.final.families[0].n;
  return (
    <Diagram
      label={`Two-stage rebalancing, real samples only. Stage I, class cap: each class is capped at ${fmt(s1.cap)} samples, so the full ${fmt(s1.full)} flows become a planned working set of ${fmt(s1.after)} without dropping rare classes. Stage II, 70:30 redistribution: benign goes from ${s2.benignBefore}% (its share in the working window) to ${s2.benignAfter}%, attacks from ${s2.attackBefore}% to ${s2.attackAfter}%, with attack families kept in their original proportions. Final set ${fmt(dl.final.total)} flows: ${dl.final.families.map((f) => `${f.name} ${fmt(f.n)} (${f.pct.toFixed(2)}%)`).join(", ")}. Then a stratified 70, 15, 15 split.`}
      caption="No synthetic data: both stages only choose which real flows to keep. Stage I bar heights are illustrative; the counts are from the report."
    >
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <div className="border-t border-line pt-4">
          <p className="text-xs text-muted">Stage I: class cap</p>
          <p className="mt-1 text-sm">
            <span className="font-mono font-medium">{fmt(s1.full)}</span> <span className="text-muted">to</span>{" "}
            <span className="font-mono font-medium">{fmt(s1.after)}</span> flows
          </p>
          <svg viewBox="0 0 300 200" className="mt-3 w-full" aria-hidden="true">
            <defs>{hatch.def}</defs>
            {bars.map((h, i) => {
              const x = 8 + i * 16;
              const top = 196 - h;
              const over = top < capY;
              return (
                <g key={i}>
                  {over && <rect className="opacity-40" x={x} y={top} width="11" height={capY - top} fill={hatch.fill} />}
                  <rect x={x} y={over ? capY : top} width="11" height={over ? 196 - capY : h} rx="1.5" fill="var(--muted)" />
                </g>
              );
            })}
            <line x1="2" x2="298" y1={capY} y2={capY} stroke="var(--text)" strokeWidth="2" />
          </svg>
          <p className="mt-2 text-sm text-muted">The line is the cap of <span className="font-mono text-text">{fmt(s1.cap)}</span> per class. Big classes are cut to it (hatched); rare classes keep every flow.</p>
        </div>

        <div className="border-t border-line pt-4">
          <p className="text-xs text-muted">Stage II: 70:30 redistribution</p>
          <div className="mt-3 space-y-3">
            {[
              { k: "Before (working window)", b: s2.benignBefore, a: s2.attackBefore },
              { k: "After", b: s2.benignAfter, a: s2.attackAfter },
            ].map((row) => (
              <div key={row.k}>
                <p className="text-xs text-muted">{row.k}</p>
                <div className="mt-1 flex h-8 overflow-hidden rounded-md">
                  <div className="flex items-center whitespace-nowrap bg-text px-2 text-xs text-bg" style={{ width: `${row.b}%`, minWidth: 4 }}>
                    {row.b >= 10 && `Benign ${row.b}%`}
                  </div>
                  <div className="flex items-center justify-end whitespace-nowrap bg-muted px-2 text-xs text-bg" style={{ width: `${row.a}%` }}>
                    {row.b < 10 ? `Benign ${row.b}%, attacks ${row.a}%` : `Attacks ${row.a}%`}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">
            Final set: <span className="font-mono">{fmt(dl.final.total)}</span> flows
          </p>
          <ul className="mt-2 space-y-1">
            {dl.final.families.map((f, i) => (
              <li key={f.name} className="grid grid-cols-[5.6rem_1fr_6.2rem] items-center gap-2">
                <span className="truncate text-xs">{f.name}</span>
                <div className="h-2.5">
                  <div className={`h-full rounded-sm ${i === 0 ? "bg-text" : "bg-muted"}`} style={{ width: `${(f.n / maxFam) * 100}%`, minWidth: 2 }} />
                </div>
                <span className="text-right font-mono text-xs text-muted">{fmt(f.n)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex h-7 gap-1">
            {dl.split.map((s, i) => (
              <div key={s.name} className={`flex items-center justify-center rounded font-mono text-xs ${i === 0 ? "bg-raised" : "bg-raised/60"}`} style={{ width: `${s.pct}%` }}>
                {s.pct}%
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted">Stratified split: train, validation, test</p>
        </div>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 3 */
function Cells({ n, lit, size = "sm" }: { n: number; lit?: number; size?: "sm" | "md" }) {
  return (
    <div className="flex flex-wrap gap-[3px]">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={`block rounded-[2px] ${size === "md" ? "size-3" : "size-2"} ${lit === undefined || i < lit ? "bg-text" : "border border-faint"}`} />
      ))}
    </div>
  );
}

export function SelectionDiagram() {
  const S = dl.selection;
  return (
    <Diagram
      label={`Three-layer feature selection with five methods. ${dl.features} features enter. Layer 1, filter: mutual information and ANOVA F-score combined in a four-part score, MI plus ANOVA minus a redundancy penalty minus a sparsity penalty. Layer 2, embedded: Random Forest importance and L1-regularised Logistic Regression. Features supported by both filter and embedded rankings form a candidate pool of ${S.pool}. Layer 3: PSO, ACO and GWO each search subsets of the ${S.pool}, scored by validation macro F1. A final vote across the methods keeps ${S.final} features.`}
      caption={`Swarm subsets are scored by validation macro F1, not accuracy, because accuracy hides weak minority classes.`}
    >
      <ol className="grid gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto_minmax(0,1.2fr)_auto]">
        <li className="border-t-2 border-faint pt-4">
          <p className="text-xs text-muted">Input</p>
          <p className="font-display text-2xl font-semibold">{dl.features}</p>
          <p className="mb-3 text-xs text-muted">features</p>
          <Cells n={dl.features} />
        </li>
        <li className="space-y-4 border-t-2 border-line pt-4">
          <div>
            <p className="text-sm font-medium">
              <span className="mr-1.5 text-faint">1.</span>Filter
            </p>
            <p className="mt-1 font-mono text-xs leading-relaxed">MI + ANOVA − redundancy − sparsity</p>
            <p className="mt-1 text-xs text-muted">sparsity = share of zero values</p>
          </div>
          <div className="border-t border-line pt-3">
            <p className="text-sm font-medium">
              <span className="mr-1.5 text-faint">2.</span>Embedded
            </p>
            <p className="mt-1 text-sm text-muted">Random Forest importance and L1 Logistic Regression</p>
          </div>
        </li>
        <li className="border-t-2 border-line pt-4 xl:text-center">
          <p className="text-xs text-muted">Pool</p>
          <p className="font-display text-3xl font-semibold">{S.pool}</p>
          <p className="text-xs text-muted">supported by both</p>
        </li>
        <li className="border-t-2 border-line pt-4">
          <p className="text-sm font-medium">
            <span className="mr-1.5 text-faint">3.</span>Metaheuristic search
          </p>
          <p className="mt-2 font-mono text-sm">PSO, ACO, GWO</p>
          <p className="mt-2 text-xs text-muted">each searches subsets of the {S.pool}, scored by validation macro F1</p>
        </li>
        <li className="border-t-2 border-signal pt-4">
          <p className="text-xs text-muted">Final vote</p>
          <p className="font-display text-3xl font-semibold">{S.final}</p>
          <p className="text-xs text-muted">features kept</p>
        </li>
      </ol>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 4 */
export function BordaDiagram() {
  const S = dl.selection;
  const maxScore = S.methods * S.perMethod; // a feature ranked 1st by all five methods
  const rows = [
    ...dl.stable.map((s) => ({ name: s.name, votes: S.methods as number | null, borda: s.borda as number | null })),
    ...dl.otherSelected.map((name) => ({ name, votes: null, borda: null })),
  ];
  const [sel, setSel] = useState(rows[0].name);
  const cur = rows.find((r) => r.name === sel)!;
  return (
    <Diagram
      interactive
      label={`Final vote. Each of the five methods contributes its top ${S.perMethod}. Vote count is how many methods chose a feature; the weighted Borda score adds 15 minus rank plus 1 across methods, so a high rank counts more, up to ${maxScore}. Chosen by all five methods: ${dl.stable.map((s) => `${s.name}, Borda ${s.borda}`).join("; ")}. Other key selected features: ${dl.otherSelected.join(", ")}. The final ${S.final} are the top ${S.final} by Borda score.`}
      caption={
        <>
          Borda score = Σ over methods of (15 − rank + 1), so the maximum is {maxScore}. The five features with a full row of dots were chosen by all five methods.
          Scores are shown only where they are known; the other selected features appear without a score rather than an estimate, and a dash marks a vote count that is not listed.
        </>
      }
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 border-b border-line pb-2 text-xs text-muted max-sm:hidden sm:grid-cols-[11rem_auto_1fr]">
        <span className="hidden sm:block">Feature</span>
        <span className="pl-2 sm:pl-0">Chosen by (of 5)</span>
        <span>Borda (max {maxScore})</span>
      </div>
      <ul>
        {rows.map((r) => {
          const on = sel === r.name;
          const stable = r.votes !== null;
          return (
            <li key={r.name}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSel(r.name)}
                className={`grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 border-b border-line py-2.5 text-left transition-colors sm:grid-cols-[11rem_auto_1fr] ${on ? "bg-raised" : "hover:bg-raised/60"}`}
              >
                <span className={`col-span-2 pl-2 font-mono text-sm sm:col-span-1 ${stable ? "font-medium text-text" : "text-muted"}`}>{r.name}</span>
                {stable ? (
                  <span className="flex gap-1 pl-2 sm:pl-0" aria-hidden="true">
                    {Array.from({ length: S.methods }, (_, k) => (
                      <span key={k} className="block size-3 rounded-full bg-text" />
                    ))}
                  </span>
                ) : (
                  <span className="pl-2 text-xs text-faint sm:pl-0" aria-label="not listed">—</span>
                )}
                <span className="flex items-center gap-2 pr-2">
                  {stable ? (
                    <>
                      <span className="h-3 flex-1">
                        <span className="block h-full rounded-sm bg-text" style={{ width: `${(r.borda! / maxScore) * 100}%` }} />
                      </span>
                      <span className="w-6 text-right font-mono text-xs text-text">{r.borda}</span>
                    </>
                  ) : (
                    <span className="text-xs text-muted">selected</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted">Five more features complete the final {S.final}.</p>
      <p className="mt-4 min-h-[3rem] border-t border-line pt-3 text-sm" aria-live="polite">
        {cur.votes !== null
          ? `${cur.name}: chosen by all ${cur.votes} methods, Borda score ${cur.borda} of ${maxScore}.`
          : `${cur.name}: in the final ${S.final}. Its vote count and Borda score are not listed here.`}
      </p>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 5 */
const CLUSTERS = ["Structure", "Volume", "Timing", "TCP", "Protocol", "Packet size"] as const;

export function FeatureMapDiagram() {
  return (
    <Diagram
      label={`Feature map of ten selected features, grouped by what they catch. ${CLUSTERS.map((c) => `${c}: ${dl.featureMap
        .filter((f) => f.cluster === c)
        .map((f) => `${f.name} (${f.catches})`)
        .join(", ")}`).join(". ")}.`}
      caption="Ten of the fifteen selected features, grouped by the kind of attack behaviour each one exposes. The clusters merge some of the report's groups: Number (flow dynamics) sits with volume, and TCP and protocol fields are paired."
    >
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {CLUSTERS.map((c) => (
          <li key={c} className="border-t border-line pt-4">
            <p className="font-display text-xl font-semibold tracking-tight">{c}</p>
            <ul className="mt-3 space-y-2.5">
              {dl.featureMap
                .filter((f) => f.cluster === c)
                .map((f) => (
                  <li key={f.name}>
                    <p className="font-mono text-sm text-text">{f.name}</p>
                    <p className="text-sm text-muted">{f.catches}</p>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 6 */
export function CnnDiagram() {
  const N = dl.selection.final; // 15 inputs
  const cell = 18;
  const x0 = 15;
  const k = 3; // kernel width in the drawing (schematic)
  const outs = N - k + 1; // 13 positions
  const sweep = (outs - 1) * cell;
  const denseA = [0, 1, 2, 3, 4, 5];
  const denseB = [0, 1, 2, 3];
  return (
    <Diagram
      label={`Schematic of the 1D-CNN. The ${N} selected features are treated as a short sequence. A small convolution kernel slides along it, combining neighbouring features into a feature map. Dense layers then classify each flow into one of ${dl.classes} classes. Layer sizes are not shown: this is a schematic.`}
      caption={`Schematic only: kernel width and layer sizes are drawn for clarity, not taken from the model.`}
    >
      <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[1fr_auto]">
        <svg viewBox="0 0 300 330" className="mx-auto w-full max-w-[24rem]" aria-hidden="true">
          {/* input strip */}
          {Array.from({ length: N }, (_, i) => (
            <rect key={i} className="a-pop" style={d(i * 30)} x={x0 + i * cell} y="14" width={cell - 3} height={cell - 3} rx="2.5" fill="var(--text)" fillOpacity={0.35 + ((i * 7) % 10) / 16} />
          ))}
          {/* kernel window, sweeping once */}
          <g className="kernel-sweep" style={{ "--sweep": `${sweep}px` } as React.CSSProperties}>
            <rect x={x0 - 3} y="9" width={k * cell + 3} height={cell + 7} rx="5" fill="none" stroke="var(--signal)" strokeWidth="2.5" />
            <path d={`M${x0 + cell + 7.5} 39 L ${x0 + cell + 7.5} 80`} stroke="var(--signal)" strokeWidth="1.5" />
          </g>
          {/* feature map produced by the kernel */}
          {Array.from({ length: outs }, (_, i) => (
            <rect
              key={i}
              className="a-fade"
              style={d(300 + (1800 / (outs - 1)) * i)}
              x={x0 + cell + i * cell}
              y="84"
              width={cell - 3}
              height={cell - 3}
              rx="2.5"
              fill="var(--signal)"
              fillOpacity={0.45 + ((i * 5) % 9) / 16}
            />
          ))}
          {/* dense layers */}
          {denseA.map((a) =>
            denseB.map((b) => (
              <line key={`${a}${b}`} className="a-fade" style={d(2200)} x1={60 + a * 36} y1="168" x2={96 + b * 36} y2="228" stroke="var(--muted)" strokeOpacity="0.35" />
            )),
          )}
          {Array.from({ length: outs }, (_, i) =>
            denseA.map((a) => (
              <line key={`m${i}${a}`} className="a-fade" style={d(2100)} x1={x0 + cell + i * cell + 7} y1="100" x2={60 + a * 36} y2="160" stroke="var(--muted)" strokeOpacity="0.12" />
            )),
          )}
          {denseA.map((a) => (
            <circle key={a} className="a-pop" style={d(2100 + a * 40)} cx={60 + a * 36} cy="164" r="7" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.6" />
          ))}
          {denseB.map((b) => (
            <circle key={b} className="a-pop" style={d(2300 + b * 40)} cx={96 + b * 36} cy="232" r="7" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.6" />
          ))}
          {/* 34 outputs */}
          {Array.from({ length: dl.classes }, (_, i) => {
            const col = i % 17;
            const row = Math.floor(i / 17);
            return (
              <g key={i}>
                <line className="a-fade" style={d(2500)} x1={96 + (i % 4) * 36} y1="240" x2={14 + col * 16.5 + 6} y2={284 + row * 18} stroke="var(--muted)" strokeOpacity="0.1" />
                <rect className="a-pop" style={d(2500 + i * 10)} x={14 + col * 16.5} y={284 + row * 18} width="12" height="12" rx="2" fill={i === 0 ? "var(--text)" : "var(--muted)"} fillOpacity={i === 0 ? 1 : 0.6} />
              </g>
            );
          })}
        </svg>
        <ol className="space-y-6 text-sm sm:w-56">
          <li>
            <p className="font-medium">{N} features</p>
            <p className="text-muted">read as a short sequence</p>
          </li>
          <li>
            <p className="font-medium">Convolution</p>
            <p className="text-muted">a small kernel slides along, learning combinations of neighbouring features</p>
          </li>
          <li>
            <p className="font-medium">Dense layers</p>
            <p className="text-muted">combine what the kernels found</p>
          </li>
          <li>
            <p className="font-medium">{dl.classes} classes</p>
            <p className="text-muted">benign and 33 attack types</p>
          </li>
        </ol>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 7 */
type M = "accuracy" | "macroF1" | "weightedF1";
function MetricPanel({ metric, title }: { metric: M; title: string }) {
  return (
    <div className="border-t border-line pt-4">
      <p className="font-medium">{title}</p>
      <p className="text-xs text-muted">Percent, same 0–100 scale</p>
      {/* pt-6 keeps headroom so a value label never runs past the top, even at 100%. */}
      <div className="mt-4 flex h-32 gap-3 border-b border-line pt-6 sm:h-44">
        {dl.results.map((r) => {
          const cnn = r.short === "1D-CNN";
          return (
            <div key={r.short} className="relative flex-1">
              <div className={`absolute inset-x-0 bottom-0 rounded-t-sm ${cnn ? "bg-signal" : "bg-muted"}`} style={{ height: `${r[metric]}%` }} />
              <span
                className={`absolute inset-x-0 text-center font-mono text-xs ${cnn ? "font-semibold text-text" : "text-muted"}`}
                style={{ bottom: `calc(${r[metric]}% + 4px)` }}
              >
                {r[metric].toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex gap-3">
        {dl.results.map((r) => (
          <span key={r.short} className={`flex-1 text-center text-xs ${r.short === "1D-CNN" ? "font-semibold text-signal" : "text-muted"}`}>
            {r.short}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DlResultsDiagram() {
  const R = dl.results;
  const maxInf = Math.max(...R.map((r) => r.inferS));
  return (
    <Diagram
      label={`Test results for three classifiers on the same 15 features. ${R.map((r) => `${r.model}: accuracy ${r.accuracy}%, macro F1 ${r.macroF1}%, weighted F1 ${r.weightedF1}%, training ${r.trainS} s, inference ${r.inferS} s`).join(". ")}. Macro F1 is much lower than accuracy for every model.`}
      caption="Each step from LR to MLP to 1D-CNN improves all three scores. Macro F1, which weighs all 34 classes equally, stays between 34% and 41%: strong on the big classes, weak on many small attack types."
    >
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
        <MetricPanel metric="accuracy" title="Accuracy" />
        <MetricPanel metric="macroF1" title="Macro F1" />
        <MetricPanel metric="weightedF1" title="Weighted F1" />
      </div>
      <div className="mt-8 border-t border-line pt-4">
        <p className="font-medium">Inference time on the test set</p>
        <p className="text-xs text-muted">Seconds, lower is better</p>
        <ul className="mt-3 space-y-2.5">
          {R.map((r) => (
            <li key={r.short} className="grid grid-cols-[4rem_1fr] items-center gap-3">
              <span className={`text-xs ${r.short === "LR" ? "font-semibold text-text" : "text-muted"}`}>{r.short}</span>
              <div className="flex items-center gap-2">
                <div className="h-3.5 flex-1">
                  <div className={`h-full rounded-sm ${r.short === "LR" ? "bg-text" : r.short === "1D-CNN" ? "bg-signal" : "bg-muted"}`} style={{ width: `${Math.max((r.inferS / maxInf) * 100, 1.2)}%` }} />
                </div>
                <span className="shrink-0 whitespace-nowrap text-right font-mono text-xs text-muted">
                  {r.inferS.toFixed(2)} s{r.short === "LR" ? ", fastest" : ""}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* Phones: metrics down the side, the three models across. */}
      <table className="mt-4 w-full text-left text-sm sm:hidden">
        <caption className="sr-only">Test results, percent and seconds</caption>
        <thead>
          <tr className="border-b border-line text-xs text-muted">
            <th scope="col" className="py-2 font-normal">
              <span className="sr-only">Metric</span>
            </th>
            {R.map((r) => (
              <th key={r.short} scope="col" className={`px-1 py-2 text-right font-normal ${r.short === "1D-CNN" ? "text-signal" : ""}`}>
                {r.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(
            [
              ["Accuracy %", "accuracy"],
              ["Macro F1 %", "macroF1"],
              ["Weighted F1 %", "weightedF1"],
              ["Train (s)", "trainS"],
              ["Inference (s)", "inferS"],
            ] as const
          ).map(([name, key]) => (
            <tr key={key} className="border-b border-line">
              <th scope="row" className="py-2 text-xs font-normal text-muted">
                {name}
              </th>
              {R.map((r) => (
                <td key={r.short} className={`px-1 py-2 text-right font-mono text-xs ${r.short === "1D-CNN" ? "text-text" : "text-muted"}`}>
                  {r[key].toFixed(2)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[30rem] text-left text-sm">
          <caption className="sr-only">Test results, percent and seconds</caption>
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              {["Model", "Accuracy", "Macro F1", "Weighted F1", "Train (s)", "Inference (s)"].map((h) => (
                <th key={h} scope="col" className="px-2 py-2 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...R].reverse().map((r) => (
              <tr key={r.model} className={`border-b border-line ${r.short === "1D-CNN" ? "bg-signal/[0.08]" : ""}`}>
                <th scope="row" className={`px-2 py-2.5 font-medium ${r.short === "1D-CNN" ? "text-signal" : ""}`}>
                  {r.model}
                </th>
                {[r.accuracy.toFixed(2), r.macroF1.toFixed(2), r.weightedF1.toFixed(2), r.trainS.toFixed(2), r.inferS.toFixed(2)].map((v, k) => (
                  <td key={k} className="px-2 py-2.5 font-mono text-xs text-muted">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 8 */
export function SlopeDiagram() {
  const y = (v: number) => 250 - ((v - 30) / 70) * 220; // 30–100% range
  const xL = 130;
  const xR = 212;
  return (
    <Diagram
      label={`Slope chart for the 1D-CNN, original data to rebalanced data. ${dl.slope.map((s) => `${s.metric} ${s.before.toFixed(2)}% to ${s.after.toFixed(2)}%`).join("; ")}. Accuracy and weighted F1 go up; macro F1 goes down.`}
      caption="Macro F1 fell after rebalancing. The report's reading: the rebalanced test set exposes harder distinctions between attack classes. It also means rebalancing alone does not fix minority classes."
    >
      <svg viewBox="0 0 360 280" className="mx-auto w-full max-w-[26rem]" aria-hidden="true">
        <line x1={xL} x2={xL} y1="20" y2="256" stroke="var(--line)" strokeWidth="1.5" />
        <line x1={xR} x2={xR} y1="20" y2="256" stroke="var(--line)" strokeWidth="1.5" />
        <text x={xL} y="274" textAnchor="middle" fontSize="12" fill="var(--muted)">
          Original
        </text>
        <text x={xR} y="274" textAnchor="middle" fontSize="12" fill="var(--muted)">
          Rebalanced
        </text>
        {dl.slope.map((s, i) => {
          const down = s.after < s.before;
          const c = down ? "var(--signal)" : "var(--text)";
          // nudge the two close lines' labels apart
          const ly = (v: number) => y(v) + (i === 0 ? -7 : i === 1 ? 7 : 0);
          return (
            <g key={s.metric}>
              <line x1={xL} y1={y(s.before)} x2={xR} y2={y(s.after)} stroke={c} strokeWidth={down ? 3.5 : 2} />
              <circle cx={xL} cy={y(s.before)} r="4.5" fill={c} />
              <circle cx={xR} cy={y(s.after)} r="4.5" fill={c} />
              <text x={xL - 9} y={ly(s.before) + 4.5} textAnchor="end" fontSize="12" fill={down ? c : "var(--muted)"} fontFamily="var(--font-mono)">
                <tspan fontFamily="var(--font-sans)" dx="0">
                  {s.metric.toLowerCase().replace("f1", "F1")}
                </tspan>{" "}
                {s.before.toFixed(2)}
              </text>
              <text x={xR + 9} y={ly(s.after) + 4.5} fontSize="12" fill={c} fontFamily="var(--font-mono)" fontWeight={down ? 600 : 400}>
                {s.after.toFixed(2)}
                <tspan dx="5" fontFamily="var(--font-sans)" fontWeight={down ? 600 : 400} fill={down ? c : "var(--muted)"}>
                  {s.metric.toLowerCase().replace("f1", "F1")}
                </tspan>
              </text>
            </g>
          );
        })}
      </svg>
    </Diagram>
  );
}
