import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { projects, type Project } from "../data/profile";
import { dl, paper } from "../data/studies";
import { GitHubIcon } from "./Brand";
import { Section } from "./Section";

/* ---------- Figures drawn in code, so they follow the theme ---------- */

function Node({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 text-center text-sm leading-snug ${
        strong ? "border-signal bg-signal text-signal-ink font-medium" : "border-line bg-bg"
      }`}
    >
      {children}
    </div>
  );
}
const Arrow = () => <div aria-hidden="true" className="mx-auto h-5 w-px bg-line" />;

export function ConsensusFigure() {
  return (
    <div className="space-y-0" role="img" aria-label="Method: Random Forest, Ant Colony and Grey Wolf each propose traffic features; the 10 chosen by at least two of them are kept; Logistic Regression decides normal or attack: 99.89% accuracy, 93.45% macro F1">
      <Node>IoT network traffic features</Node>
      <Arrow />
      <div className="grid grid-cols-3 gap-2">
        <Node>Random Forest</Node>
        <Node>Ant Colony</Node>
        <Node>Grey Wolf</Node>
      </div>
      <Arrow />
      <Node>Chosen by at least two → 10 features</Node>
      <Arrow />
      <Node>Logistic Regression</Node>
      <Arrow />
      <Node strong>99.89% accuracy · 93.45% macro F1</Node>
    </div>
  );
}

export function PipelineFigure() {
  return (
    <div role="img" aria-label="Pipeline: 39 CICIoT2023 features; filter, embedded and swarm selectors vote by Borda count down to 15; a compact 1D-CNN classifies 34 classes: 90.72% accuracy, 41.44% macro F1">
      <Node>CICIoT2023 · 39 features</Node>
      <Arrow />
      <div className="grid grid-cols-3 gap-2">
        <Node>Filter</Node>
        <Node>Embedded</Node>
        <Node>PSO · ACO · GWO</Node>
      </div>
      <Arrow />
      <Node>Borda voting → 15 features</Node>
      <Arrow />
      <Node>Compact 1D-CNN</Node>
      <Arrow />
      <Node strong>34 classes · 90.72% accuracy · 41.44% macro F1</Node>
    </div>
  );
}

const CODE = `from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression

# After the filter and embedded stages (35 -> 12 features),
# three methods each propose traffic features
rf_top  = top_k(RandomForestClassifier().fit(X, y).feature_importances_)
aco_top = ant_colony_select(X, y)
gwo_top = grey_wolf_select(X, y)

# Keep a feature if at least 2 of the 3 choose it (10 on Bot-IoT)
keep = consensus(rf_top, aco_top, gwo_top)
ids  = LogisticRegression(solver="saga", penalty="l2").fit(X[keep], y)
print(ids.score(X_test[keep], y_test))`;

function Links({ p }: { p: Project }) {
  if (!p.repo && !p.live) return null;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 py-1">
          <GitHubIcon className="size-4" /> {p.featured ? "Write-up on GitHub" : "Code on GitHub"}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      )}
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 py-1">
          <ExternalLink className="size-4" aria-hidden="true" /> Live project
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      )}
    </div>
  );
}

function Featured({ p, index }: { p: Project; index: number }) {
  const [showCode, setShowCode] = useState(false);
  return (
    <article className="group grid gap-10 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-muted/60 sm:p-10 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${index % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
        <p className="text-sm text-muted">
          {p.kind} · {p.year}
        </p>
        <h3 className="h3 mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] text-balance">{p.title}</h3>
        <p className="measure mt-5 text-muted">{p.summary}</p>
        {p.stats ? (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-l-2 border-signal pl-4" aria-label="Results">
            {p.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          p.result && <p className="mt-6 border-l-2 border-signal pl-4 font-medium">{p.result}</p>
        )}
        {p.details && (
          <ul className="mt-6 space-y-1.5 text-[0.95rem] text-muted">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md bg-raised px-2.5 py-1 text-sm text-muted">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {p.slug && (
            <Link
              to={`/research/${p.slug}/`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-text px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Read the case study <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          )}
          <Links p={p} />
          {p.figure === "consensus" && (
            <button
              type="button"
              aria-expanded={showCode}
              aria-controls={`code-${p.id}`}
              onClick={() => setShowCode((s) => !s)}
              className="link inline-flex min-h-11 items-center gap-1 py-1 text-sm"
            >
              {showCode ? "Hide" : "Show"} the method in code
              <ChevronDown className={`size-4 transition-transform ${showCode ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          )}
        </div>
        {p.figure === "consensus" && (
          <div id={`code-${p.id}`} className="collapse" data-open={showCode} inert={!showCode}>
            <div>
              <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-bg p-5 font-mono text-[0.8rem] leading-relaxed text-muted">
                <code>{CODE}</code>
              </pre>
              <p className="mt-2 text-xs text-faint">An illustrative sketch of the method. The original experiment code was lost; a clean re-implementation is planned.</p>
            </div>
          </div>
        )}
      </div>
      <div className={`self-center lg:col-span-4 ${index % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
        {p.figure === "consensus" ? <ConsensusFigure /> : <PipelineFigure />}
      </div>
    </article>
  );
}


/* ---------- Paper → B.Tech project: the two works side by side ---------- */
const LR = paper.results[0];
const CNN = dl.results.find((r) => r.short === "1D-CNN")!;
const BRIDGE: { label: string; paper: string; dl: string; metric?: boolean }[] = [
  { label: "Dataset", paper: "Bot-IoT (UNSW 2018)", dl: "CICIoT2023" },
  { label: "Classes", paper: "2: normal or attack", dl: `${dl.classes}: benign + 33 attack types` },
  { label: "Features kept", paper: "10 of 35", dl: `${dl.selection.final} of ${dl.features}` },
  { label: "Selection", paper: "RF, ACO, GWO; kept by ≥2 of 3", dl: "5 methods; Borda vote" },
  { label: "Model", paper: "Logistic Regression (SAGA-L2)", dl: "1D-CNN, compared with LR and MLP" },
  { label: "Accuracy", paper: `${LR.accuracy}%`, dl: `${CNN.accuracy}%`, metric: true },
  { label: "Macro F1", paper: `${LR.macroF1}%`, dl: `${CNN.macroF1}%`, metric: true },
];
const cols = "grid grid-cols-[minmax(0,1fr)_3.75rem_minmax(0,1fr)] sm:grid-cols-[8.5rem_minmax(0,1fr)_6.5rem_minmax(0,1fr)]";

function Bridge() {
  return (
    <section aria-labelledby="bridge-title" className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <h3 id="bridge-title" className="font-mono text-xs text-muted">
        How the two works connect
      </h3>
      <div className={`${cols} mt-4 items-stretch`}>
        <span className="hidden sm:block" />
        <Link to="/research/iot-ids/" className="group rounded-xl border border-line bg-bg p-3 transition-colors hover:border-muted sm:p-4">
          <span className="block text-xs text-muted">
            Springer paper
            <span className="block sm:inline">
              <span className="hidden sm:inline"> · </span>2026
            </span>
          </span>
          <span className="mt-1 block text-[0.95rem] font-medium leading-snug sm:text-base">Logistic Regression on Bot-IoT</span>
          <span className="link mt-2 inline-flex items-center gap-1 text-xs">
            Case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </Link>
        <div className="flex flex-col items-center justify-center px-1 text-center text-signal" aria-hidden="true">
          <span className="text-xs leading-tight sm:font-mono">
            extended
            <br className="sm:hidden" /> to
          </span>
          <ArrowRight className="mt-1 size-5" />
        </div>
        <Link to="/research/dl-ids/" className="group rounded-xl border border-line bg-bg p-3 transition-colors hover:border-muted sm:p-4">
          <span className="block text-xs text-muted">
            B.Tech project
            <span className="block sm:inline">
              <span className="hidden sm:inline"> · </span>2026
            </span>
          </span>
          <span className="mt-1 block text-[0.95rem] font-medium leading-snug sm:text-base">Deep learning on CICIoT2023</span>
          <span className="link mt-2 inline-flex items-center gap-1 text-xs">
            Case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>
      <p className="sr-only">The B.Tech project extends the Springer paper.</p>
      <dl className="mt-4">
        {BRIDGE.map((r) => (
          <div key={r.label} className={`${cols} border-t border-line py-2.5 text-sm`}>
            <dt className="col-span-3 mb-1 font-mono text-xs text-muted sm:col-span-1 sm:mb-0 sm:self-center">{r.label}</dt>
            <dd className={`sm:px-4 ${r.metric ? "font-display text-lg font-semibold tracking-tight" : ""}`}>
              <span className="sr-only">Paper: </span>
              {r.paper}
            </dd>
            <span aria-hidden="true" />
            <dd className={`sm:px-4 ${r.metric ? "font-display text-lg font-semibold tracking-tight" : ""}`}>
              <span className="sr-only">B.Tech project: </span>
              {r.dl}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 border-t border-line pt-3 text-sm text-muted">
        Different datasets and class counts, so the numbers are not a contest. With 34 classes, macro F1 shows the hard part: many small attack types.
      </p>
    </section>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section
      id="projects"
      title="Research and projects"
      lead="Two research projects on lightweight intrusion detection, then the software I built while learning."
    >
      <div className="space-y-6">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} index={i} />
        ))}
        <Bridge />
      </div>

      <h3 className="h3 mb-2 mt-20 text-2xl">Other projects</h3>
      <ul className="border-t border-line">
        {rest.map((p) => (
          <li
            key={p.id}
            className="group relative grid gap-2 border-b border-line py-6 transition-colors sm:grid-cols-12 sm:gap-6 sm:px-3 hover:bg-surface"
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-signal transition-transform duration-300 group-hover:scale-y-100" />
            <span className="text-sm text-faint sm:col-span-1 sm:pt-1">{p.year}</span>
            <div className="sm:col-span-4">
              <h4 className="h3 text-lg">{p.title}</h4>
              <p className="text-sm text-muted">{p.kind}</p>
            </div>
            <p className="text-muted sm:col-span-5">{p.summary}</p>
            <div className="flex flex-wrap content-start gap-1.5 sm:col-span-2 sm:justify-end">
              {p.stack.map((s) => (
                <span key={s} className="rounded-md bg-raised px-2 py-0.5 text-xs text-muted">
                  {s}
                </span>
              ))}
              <Links p={p} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
