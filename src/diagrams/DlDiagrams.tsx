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
  const blocks = [
    ...W.shares.filter((s) => s.name !== "Benign").map((s, i) => ({ ...s, fill: "var(--signal)", op: 1 - i * 0.28, text: "var(--signal-ink)" })),
    { name: "Other families", pct: rest, fill: "var(--muted)", op: 0.55, text: "var(--text)" },
    { name: "Benign", pct: 2.33, fill: "var(--text)", op: 1, text: "var(--bg)" },
  ];
  const benign = W.shares.find((s) => s.name === "Benign")!;
  const attackPct = (100 - benign.pct).toFixed(2);
  return (
    <Diagram
      label={`CICIoT2023 working window of ${fmt(W.flows)} flows, drawn as proportional blocks: DDoS 72.31%, DoS 17.20%, Mirai 5.57%, all other attack families together, and benign traffic only 2.33% (${fmt(benign.n!)} flows). Two levels of imbalance: benign versus attack, and inside the attacks, where a few flood types dominate. Magnified: Web-based attacks are 320 flows (0.04%) and brute-force 204 flows (0.03%), tiny even next to benign.`}
      caption="Two levels of imbalance: benign against attack (macro), and inside the attacks, where a few flood types dominate (micro)."
    >
      <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium">Working window · {fmt(W.flows)} flows</span>
        <span className="font-mono text-xs text-muted">
          {dl.classes} classes · {dl.features} features · {dl.csvFiles} CSV files
        </span>
      </p>

      {/* micro-level bracket over the attacks */}
      <div className="mt-4 flex items-end font-mono text-xs text-muted" style={{ paddingRight: `${benign.pct}%` }}>
        <div className="flex-1 border-x border-t border-line px-2 pb-1 pt-0.5 text-center">micro: inside the attacks ({attackPct}%), floods dominate</div>
      </div>
      <div className="mt-1 flex h-14 w-full overflow-hidden rounded-md">
        {blocks.map((b, i) => (
          <div
            key={b.name}
            className="a-gx relative flex items-center overflow-hidden border-r-2 border-surface last:border-r-0"
            style={{ ...d(i * 160), width: `${b.pct}%`, background: `color-mix(in srgb, ${b.fill} ${b.op * 100}%, transparent)` }}
          >
            {b.pct > 10 && (
              // Phones: only the widest block keeps its label; the legend below lists every value.
              <span className={`whitespace-nowrap px-2 font-mono text-xs ${b.pct < 20 ? "max-sm:hidden" : ""}`} style={{ color: i === 0 ? b.text : "#0d1526" }}>
                {b.name} {b.pct.toFixed(2)}%
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-end font-mono text-xs">
        <span className="whitespace-nowrap border-x border-b border-line px-2 pb-0.5 text-text">
          macro: benign {benign.pct}% vs <span className="max-sm:hidden">attacks </span>
          {attackPct}% ↑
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

      {/* magnifier */}
      <div className="a-up mt-6 grid items-center gap-5 rounded-xl border border-line bg-bg p-4 sm:grid-cols-[auto_1fr]" style={d(1000)}>
        <svg viewBox="0 0 64 64" className="size-14" aria-hidden="true">
          <circle cx="26" cy="26" r="19" fill="none" stroke="var(--signal)" strokeWidth="3" />
          <line x1="40" y1="40" x2="58" y2="58" stroke="var(--signal)" strokeWidth="5" strokeLinecap="round" />
          <rect x="14" y="22" width="4" height="10" fill="var(--signal)" />
          <rect x="22" y="26" width="3" height="6" fill="var(--signal)" fillOpacity="0.6" />
        </svg>
        <div>
          <p className="text-sm text-muted">Magnified, on one scale with benign traffic:</p>
          <ul className="mt-3 space-y-2">
            {[{ name: "Benign", n: benign.n!, pct: benign.pct }, ...W.tiny].map((t, i) => (
              <li key={t.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
                <span className="text-xs">{t.name}</span>
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <div className={`a-gx h-3 rounded-sm ${i === 0 ? "bg-text" : "bg-signal"}`} style={{ ...d(1200 + i * 200), width: `${Math.max((t.n / benign.n!) * 100, 0.6)}%`, minWidth: 3 }} />
                  </div>
                  <span className="w-[7.5rem] shrink-0 whitespace-nowrap font-mono text-xs text-muted">
                    {fmt(t.n)} · {t.pct.toFixed(2)}%
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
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
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">Stage I · class cap</p>
          <p className="mt-1 text-sm">
            <span className="font-medium">{fmt(s1.full)}</span> <span className="text-muted">→</span>{" "}
            <span className="font-medium text-signal">{fmt(s1.after)}</span> flows
          </p>
          <svg viewBox="0 0 300 200" className="mt-3 w-full" aria-hidden="true">
            <defs>{hatch.def}</defs>
            {bars.map((h, i) => {
              const x = 8 + i * 16;
              const top = 196 - h;
              const over = top < capY;
              return (
                <g key={i}>
                  {over && <rect className="a-dim opacity-40" style={d(700 + i * 40)} x={x} y={top} width="11" height={capY - top} fill={hatch.fill} />}
                  <rect className="a-gy" style={d(i * 40)} x={x} y={over ? capY : top} width="11" height={over ? 196 - capY : h} rx="1.5" fill={over ? "var(--signal)" : "var(--muted)"} />
                </g>
              );
            })}
            <line className="a-draw" pathLength={1} style={d(500)} x1="2" x2="298" y1={capY} y2={capY} stroke="var(--signal)" strokeWidth="2" strokeDasharray="1" />
            <rect x="150" y={capY - 29} width="146" height="23" rx="4" fill="var(--bg)" />
            <text x="294" y={capY - 12} textAnchor="end" fontSize="15" fill="var(--signal)" fontFamily="var(--font-mono)">
              cap {fmt(s1.cap)}
            </text>
          </svg>
          <p className="mt-2 text-sm text-muted">Big classes are cut to the cap; rare classes keep every flow.</p>
        </div>

        <div className="rounded-xl border border-line bg-bg p-4">
          <p className="font-mono text-xs text-muted">Stage II · 70 : 30 redistribution</p>
          <div className="mt-3 space-y-3">
            {[
              { k: "before (working window)", b: s2.benignBefore, a: s2.attackBefore },
              { k: "after", b: s2.benignAfter, a: s2.attackAfter },
            ].map((row, i) => (
              <div key={row.k}>
                <p className="font-mono text-xs text-muted">{row.k}</p>
                <div className="mt-1 flex h-8 overflow-hidden rounded-md">
                  <div className="a-gx flex items-center bg-text px-2 font-mono text-xs text-bg" style={{ ...d(200 + i * 400), width: `${row.b}%`, minWidth: 4 }}>
                    {row.b >= 10 && `benign ${row.b}%`}
                  </div>
                  <div className="a-gx flex items-center justify-end bg-signal px-2 font-mono text-xs text-signal-ink" style={{ ...d(300 + i * 400), width: `${row.a}%` }}>
                    {row.b < 10 ? `benign ${row.b}% · attacks ${row.a}%` : `attacks ${row.a}%`}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs text-muted">final set · {fmt(dl.final.total)} flows</p>
          <ul className="mt-2 space-y-1">
            {dl.final.families.map((f, i) => (
              <li key={f.name} className="grid grid-cols-[5.6rem_1fr_6.2rem] items-center gap-2">
                <span className="truncate text-xs">{f.name}</span>
                <div className="h-2.5">
                  <div
                    className={`a-gx h-full rounded-sm ${i === 0 ? "bg-text" : "bg-signal"}`}
                    style={{ ...d(900 + i * 60), width: `${(f.n / maxFam) * 100}%`, minWidth: 2 }}
                  />
                </div>
                <span className="text-right font-mono text-xs text-muted">{fmt(f.n)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex h-7 gap-1">
            {dl.split.map((s, i) => (
              <div key={s.name} className={`a-gx flex items-center justify-center rounded font-mono text-xs ${i === 0 ? "bg-raised" : "bg-raised/60"}`} style={{ ...d(1500 + i * 120), width: `${s.pct}%` }}>
                {s.pct}%
              </div>
            ))}
          </div>
          <p className="mt-1 font-mono text-xs text-muted">stratified split: train / validation / test</p>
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

function LaneGlyph({ kind }: { kind: "PSO" | "ACO" | "GWO" }) {
  return (
    <svg viewBox="0 0 48 24" className="h-6 w-12" aria-hidden="true">
      {kind === "PSO" &&
        [
          [6, 8],
          [14, 16],
          [22, 6],
          [30, 14],
          [40, 10],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="2.4" fill="var(--signal)" />
            <line x1={x} y1={y} x2={x + 5} y2={y - 2} stroke="var(--signal)" strokeOpacity="0.6" />
          </g>
        ))}
      {kind === "ACO" && <path d="M2 18 C 12 2, 22 22, 32 8 S 44 12, 46 6" fill="none" stroke="var(--signal)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 4" />}
      {kind === "GWO" && (
        <g>
          <polygon points="24,3 34,20 14,20" fill="none" stroke="var(--signal)" strokeWidth="1.6" />
          <circle cx="24" cy="3" r="2.6" fill="var(--signal)" />
          <circle cx="34" cy="20" r="2.6" fill="var(--signal)" />
          <circle cx="14" cy="20" r="2.6" fill="var(--signal)" />
        </g>
      )}
    </svg>
  );
}

export function SelectionDiagram() {
  const S = dl.selection;
  return (
    <Diagram
      label={`Three-layer feature selection with five methods. ${dl.features} features enter. Layer 1, filter: mutual information and ANOVA F-score combined in a four-part score, MI plus ANOVA minus a redundancy penalty minus a sparsity penalty. Layer 2, embedded: Random Forest importance and L1-regularised Logistic Regression. Features supported by both filter and embedded rankings form a candidate pool of ${S.pool}. Layer 3: PSO, ACO and GWO each search subsets of the ${S.pool}, scored by validation macro F1. A final vote across the methods keeps ${S.final} features.`}
      caption={`Swarm subsets are scored by validation macro F1, not accuracy, because accuracy hides weak minority classes.`}
    >
      <ol className="grid gap-4 lg:grid-cols-[1fr_1.2fr_auto_1.3fr_auto]">
        <li className="a-up rounded-xl border border-line bg-bg p-4" style={d(0)}>
          <p className="font-mono text-xs text-muted">input</p>
          <p className="font-display text-2xl font-semibold">{dl.features}</p>
          <p className="mb-3 text-xs text-muted">features</p>
          <Cells n={dl.features} />
        </li>
        <li className="a-up space-y-3" style={d(250)}>
          <div className="rounded-xl border border-line bg-bg p-4">
            <p className="font-mono text-xs text-signal">1 · filter</p>
            <p className="mt-1 font-mono text-xs leading-relaxed">MI + ANOVA − redundancy − sparsity</p>
            <p className="mt-1 text-xs text-muted">sparsity = share of zero values</p>
          </div>
          <div className="rounded-xl border border-line bg-bg p-4">
            <p className="font-mono text-xs text-signal">2 · embedded</p>
            <p className="mt-1 text-sm">Random Forest importance + L1 Logistic Regression</p>
          </div>
        </li>
        <li className="a-up flex flex-col items-center justify-center rounded-xl border border-signal/60 bg-signal/[0.06] p-4 text-center" style={d(500)}>
          <p className="font-mono text-xs text-muted">pool</p>
          <p className="font-display text-3xl font-semibold text-signal">{S.pool}</p>
          <p className="text-xs text-muted">supported by both</p>
        </li>
        <li className="a-up rounded-xl border border-line bg-bg p-4" style={d(750)}>
          <p className="font-mono text-xs text-signal">3 · metaheuristic search</p>
          <ul className="mt-2 space-y-2">
            {(["PSO", "ACO", "GWO"] as const).map((k, i) => (
              <li key={k} className="flex items-center gap-3">
                <span className="w-10 font-mono text-xs">{k}</span>
                <LaneGlyph kind={k} />
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="h-2.5 flex-1" aria-hidden="true">
                  <line className="a-draw" pathLength={1} style={d(900 + i * 150)} x1="0" y1="5" x2="100" y2="5" stroke="var(--signal)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="1" />
                </svg>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">subsets scored by validation macro F1</p>
        </li>
        <li className="a-up flex flex-col justify-center rounded-xl bg-signal p-4 text-signal-ink" style={d(1300)}>
          <p className="font-mono text-xs">final vote</p>
          <p className="font-display text-3xl font-semibold">{S.final}</p>
          <p className="text-xs">features</p>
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
          Borda score = Σ over methods of (15 − rank + 1), so the maximum is {maxScore}. The five features in amber were chosen by all five methods.
          Scores are shown only where they are known; the other selected features appear without a score rather than an estimate.
        </>
      }
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 border-b border-line pb-2 font-mono text-xs text-muted sm:grid-cols-[11rem_auto_1fr]">
        <span className="hidden sm:block">feature</span>
        <span className="pl-2 sm:pl-0">5 methods</span>
        <span>Borda (max {maxScore})</span>
      </div>
      <ul>
        {rows.map((r, i) => {
          const on = sel === r.name;
          const stable = r.votes !== null;
          return (
            <li key={r.name}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSel(r.name)}
                className={`grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 border-b border-l-2 border-b-line py-2.5 text-left transition-colors sm:grid-cols-[11rem_auto_1fr] ${on ? "border-l-signal bg-raised" : "border-l-transparent hover:bg-raised/60"}`}
              >
                <span className={`col-span-2 pl-2 text-sm sm:col-span-1 ${stable ? "font-medium text-text" : "text-muted"}`}>{r.name}</span>
                <span className="flex gap-1 pl-2 sm:pl-0" aria-hidden="true">
                  {Array.from({ length: S.methods }, (_, k) => (
                    <span
                      key={k}
                      className={`a-pop block size-3 rounded-full ${stable ? "bg-signal" : "border border-dashed border-faint"}`}
                      style={d(150 + i * 80 + k * 40)}
                    />
                  ))}
                </span>
                <span className="flex items-center gap-2 pr-2">
                  {stable ? (
                    <>
                      <span className="h-3 flex-1">
                        <span className="a-gx block h-full rounded-sm bg-signal" style={{ ...d(400 + i * 100), width: `${(r.borda! / maxScore) * 100}%` }} />
                      </span>
                      <span className="w-6 text-right font-mono text-xs text-signal">{r.borda}</span>
                    </>
                  ) : (
                    <span className="font-mono text-xs text-muted">selected</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 font-mono text-xs text-muted">+ 5 more features complete the final {S.final}</p>
      <p className="mt-3 min-h-[3rem] rounded-lg bg-bg px-3 py-2.5 text-sm" aria-live="polite">
        {cur.votes !== null
          ? `${cur.name}: chosen by all ${cur.votes} methods · Borda score ${cur.borda} of ${maxScore}.`
          : `${cur.name}: in the final ${S.final}. Its vote count and Borda score are not listed here.`}
      </p>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 5 */
const CLUSTERS = ["Structure", "Volume", "Timing", "TCP", "Protocol", "Packet size"] as const;

function ClusterGlyph({ c }: { c: (typeof CLUSTERS)[number] }) {
  const S = "var(--signal)";
  const T = "var(--muted)";
  return (
    <svg viewBox="0 0 64 32" className="h-8 w-16" aria-hidden="true">
      {c === "Structure" && (
        <g>
          <rect x="2" y="6" width="60" height="20" rx="3" fill="none" stroke={T} strokeWidth="1.5" />
          <rect x="2" y="6" width="18" height="20" rx="3" fill={S} />
        </g>
      )}
      {c === "Volume" && [4, 9, 6, 14, 20, 26].map((h, i) => <rect key={i} x={4 + i * 10} y={30 - h} width="7" height={h} rx="1" fill={i > 3 ? S : T} />)}
      {c === "Timing" && (
        <g>
          <line x1="2" y1="24" x2="62" y2="24" stroke={T} strokeWidth="1.5" />
          {[6, 10, 13, 15, 17, 30, 50].map((x, i) => (
            <line key={i} x1={x} x2={x} y1="24" y2={i < 5 ? 8 : 16} stroke={i < 5 ? S : T} strokeWidth="2" />
          ))}
        </g>
      )}
      {c === "TCP" && (
        <g fill="none" strokeWidth="1.8">
          <path d="M6 10 H54 l-5 -4 M54 10 l-5 4" stroke={T} />
          <path d="M58 22 H10 l5 -4 M10 22 l5 4" stroke={S} />
        </g>
      )}
      {c === "Protocol" && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={8 + i * 12} cy="16" r={7 - i * 1.2} fill={i === 0 ? S : "none"} stroke={i === 0 ? S : T} strokeWidth="1.5" />)}
      {c === "Packet size" && [8, 12, 10, 26, 9, 11].map((h, i) => <rect key={i} x={4 + i * 10} y={30 - h} width="7" height={h} rx="1" fill={h > 20 ? S : T} />)}
    </svg>
  );
}

export function FeatureMapDiagram() {
  return (
    <Diagram
      label={`Feature map of ten selected features, grouped by what they catch. ${CLUSTERS.map((c) => `${c}: ${dl.featureMap
        .filter((f) => f.cluster === c)
        .map((f) => `${f.name} (${f.catches})`)
        .join(", ")}`).join(". ")}.`}
      caption="Ten of the fifteen selected features, grouped by the kind of attack behaviour each one exposes. The clusters merge some of the report's groups: Number (flow dynamics) sits with volume, and TCP and protocol fields are paired."
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CLUSTERS.map((c, i) => (
          <li key={c} className="a-up rounded-xl border border-line bg-bg p-4" style={d(i * 120)}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-lg font-semibold tracking-tight">{c}</p>
              <ClusterGlyph c={c} />
            </div>
            <ul className="mt-3 space-y-2.5">
              {dl.featureMap
                .filter((f) => f.cluster === c)
                .map((f) => (
                  <li key={f.name}>
                    <p className="font-mono text-sm text-signal">{f.name}</p>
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
                <rect className="a-pop" style={d(2500 + i * 10)} x={14 + col * 16.5} y={284 + row * 18} width="12" height="12" rx="2" fill={i === 0 ? "var(--text)" : "var(--signal)"} fillOpacity={i === 0 ? 1 : 0.7} />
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
            <p className="font-medium text-signal">convolution</p>
            <p className="text-muted">a small kernel slides along, learning combinations of neighbouring features</p>
          </li>
          <li>
            <p className="font-medium">dense layers</p>
            <p className="text-muted">combine what the kernels found</p>
          </li>
          <li>
            <p className="font-medium">{dl.classes} classes</p>
            <p className="text-muted">benign + 33 attack types</p>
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
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="font-medium">{title}</p>
      <p className="font-mono text-xs text-muted">% · same 0–100 scale</p>
      {/* pt-6 keeps headroom so a value label never runs past the top, even at 100%. */}
      <div className="mt-4 flex h-32 gap-3 border-b border-line pt-6 sm:h-44">
        {dl.results.map((r, i) => {
          const cnn = r.short === "1D-CNN";
          return (
            <div key={r.short} className="relative flex-1">
              <div className={`a-gy absolute inset-x-0 bottom-0 rounded-t-sm ${cnn ? "bg-signal" : "bg-muted"}`} style={{ ...d(200 + i * 150), height: `${r[metric]}%` }} />
              <span
                className={`a-fade absolute inset-x-0 text-center font-mono text-xs ${cnn ? "text-signal" : "text-muted"}`}
                style={{ ...d(500 + i * 150), bottom: `calc(${r[metric]}% + 4px)` }}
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
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricPanel metric="accuracy" title="Accuracy" />
        <MetricPanel metric="macroF1" title="Macro F1" />
        <MetricPanel metric="weightedF1" title="Weighted F1" />
      </div>
      <div className="mt-4 rounded-xl border border-line bg-bg p-4">
        <p className="font-medium">Inference time on the test set</p>
        <p className="font-mono text-xs text-muted">seconds · lower is better</p>
        <ul className="mt-3 space-y-2.5">
          {R.map((r, i) => (
            <li key={r.short} className="grid grid-cols-[4rem_1fr] items-center gap-3">
              <span className={`text-xs ${r.short === "LR" ? "font-semibold text-text" : "text-muted"}`}>{r.short}</span>
              <div className="flex items-center gap-2">
                <div className="h-3.5 flex-1">
                  <div className={`a-gx h-full rounded-sm ${r.short === "LR" ? "bg-text" : r.short === "1D-CNN" ? "bg-signal" : "bg-muted"}`} style={{ ...d(300 + i * 150), width: `${Math.max((r.inferS / maxInf) * 100, 1.2)}%` }} />
                </div>
                <span className="shrink-0 whitespace-nowrap text-right font-mono text-xs text-muted">
                  {r.inferS.toFixed(2)} s{r.short === "LR" ? " · fastest" : ""}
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
          <tr className="border-b border-line font-mono text-xs text-muted">
            <th scope="col" className="py-2 font-normal" />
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
            <tr className="border-b border-line font-mono text-xs text-muted">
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
  const xL = 74;
  const xR = 160;
  return (
    <Diagram
      label={`Slope chart for the 1D-CNN, original data to rebalanced data. ${dl.slope.map((s) => `${s.metric} ${s.before.toFixed(2)}% to ${s.after.toFixed(2)}%`).join("; ")}. Accuracy and weighted F1 go up; macro F1 goes down.`}
      caption="Macro F1 fell after rebalancing. The report's reading: the rebalanced test set exposes harder distinctions between attack classes. It also means rebalancing alone does not fix minority classes."
    >
      <svg viewBox="0 0 300 280" className="mx-auto w-full max-w-[30rem]" aria-hidden="true">
        <line x1={xL} x2={xL} y1="20" y2="256" stroke="var(--line)" strokeWidth="1.5" />
        <line x1={xR} x2={xR} y1="20" y2="256" stroke="var(--line)" strokeWidth="1.5" />
        <text x={xL} y="274" textAnchor="middle" fontSize="13" fill="var(--muted)" fontFamily="var(--font-mono)">
          original
        </text>
        <text x={xR} y="274" textAnchor="middle" fontSize="13" fill="var(--muted)" fontFamily="var(--font-mono)">
          rebalanced
        </text>
        {dl.slope.map((s, i) => {
          const down = s.after < s.before;
          const c = down ? "var(--signal)" : "var(--text)";
          // nudge the two close lines' labels apart
          const ly = (v: number) => y(v) + (i === 0 ? -7 : i === 1 ? 7 : 0);
          return (
            <g key={s.metric}>
              <line className="a-draw" pathLength={1} style={d(300 + i * 250)} x1={xL} y1={y(s.before)} x2={xR} y2={y(s.after)} stroke={c} strokeWidth={down ? 3.5 : 2} strokeDasharray="1" />
              <circle cx={xL} cy={y(s.before)} r="4.5" fill={c} />
              <circle className="a-pop" style={d(900 + i * 250)} cx={xR} cy={y(s.after)} r="4.5" fill={c} />
              <text x={xL - 9} y={ly(s.before) + 4.5} textAnchor="end" fontSize="13" fill={down ? c : "var(--muted)"} fontFamily="var(--font-mono)">
                {s.before.toFixed(2)}
              </text>
              <text className="a-fade" style={d(900 + i * 250)} x={xR + 9} y={ly(s.after) + 4.5} fontSize="13" fill={c} fontFamily="var(--font-mono)" fontWeight={down ? 600 : 400}>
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
