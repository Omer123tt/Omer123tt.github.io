import { Suspense, useMemo, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useActiveSection } from "../../hooks/useActiveSection";

export type StepDef = { id: string; title: string };

type HeaderProps = {
  eyebrow: string;
  title: string;
  summary: string;
  facts: { value: string; label: string }[];
  byline: ReactNode;
  /** Drawn right under the key numbers. */
  workflow?: ReactNode;
};

export function StudyHeader({ eyebrow, title, summary, facts, byline, workflow }: HeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-0" style={{ "--dots-at": "85% 10%" } as React.CSSProperties} />
      <div className="relative mx-auto max-w-[1240px] px-5 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-14">
        <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 py-1 text-sm text-muted transition-colors hover:text-text">
          <ArrowLeft className="size-4" aria-hidden="true" /> All research
        </Link>
        <p className="rise mt-10 text-sm text-muted">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[24ch] text-[clamp(2.1rem,5vw,4.3rem)] font-[640] text-balance">{title}</h1>
        <p className="measure mt-7 text-lg text-muted sm:text-xl sm:leading-relaxed">{summary}</p>
        <p className="mt-4 text-sm text-faint">{byline}</p>

        {/* Key numbers as a plain row of facts. */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:flex sm:flex-wrap sm:gap-x-10">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col">
              <dt className="order-2 text-sm text-muted">{f.label}</dt>
              <dd className="font-display text-[1.65rem] font-semibold leading-tight tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
        {workflow}
      </div>
    </header>
  );
}

/** Body grid: sticky contents on the left (desktop), steps on the right. */
export function StudyBody({ steps, children }: { steps: StepDef[]; children: ReactNode }) {
  const ids = useMemo(() => steps.map((s) => s.id), [steps]);
  const active = useActiveSection(ids);
  return (
    <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12">
      <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
        <ol className="sticky top-28 space-y-1.5 border-l border-line text-sm">
          {steps.map((s, i) => (
            <li key={s.id}>
              <Link
                to={{ hash: s.id }}
                aria-current={active === s.id ? "location" : undefined}
                className={`-ml-px block border-l py-0.5 pl-4 transition-colors hover:text-text ${
                  active === s.id ? "border-signal text-text" : "border-transparent text-muted hover:border-faint"
                }`}
              >
                <span className="mr-2 font-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0 space-y-20 lg:col-span-9">{children}</div>
    </div>
  );
}

export function Step({ step, n, children, diagram }: { step: StepDef; n: number; children: ReactNode; diagram?: ReactNode }) {
  return (
    <section id={step.id} aria-labelledby={`${step.id}-h`} className={n > 1 ? "lazy-step" : undefined}>
      <p className="font-mono text-sm text-signal">{String(n).padStart(2, "0")}</p>
      <h2 id={`${step.id}-h`} className="h3 mt-2 text-[clamp(1.6rem,3vw,2.25rem)]">
        {step.title}
      </h2>
      <div className="measure mt-5 space-y-4 text-[1.05rem] leading-relaxed">{children}</div>
      {/* Its own boundary, so React hydrates each diagram in a separate task instead of one long one. */}
      {diagram && (
        <Suspense fallback={null}>
          <div className="mt-9">{diagram}</div>
        </Suspense>
      )}
    </section>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t, i) => (
        <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-2.5 before:bg-signal">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function StudyNext({ to, label, title, direction }: { to: string; label: string; title: string; direction: "next" | "previous" }) {
  return (
    <Link to={to} className="group block border-t border-line bg-surface transition-colors hover:bg-raised">
      <div className={`mx-auto flex max-w-[1240px] items-center gap-8 px-5 py-12 sm:px-8 md:py-16 ${direction === "previous" ? "flex-row-reverse justify-end" : "justify-between"}`}>
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="h3 mt-2 max-w-[32ch] text-[clamp(1.3rem,3vw,2.1rem)] text-balance">{title}</p>
        </div>
        {direction === "next" ? (
          <ArrowRight className="size-8 shrink-0 text-signal transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
        ) : (
          <ArrowLeft className="size-8 shrink-0 text-signal transition-transform group-hover:-translate-x-1.5" aria-hidden="true" />
        )}
      </div>
    </Link>
  );
}

/** Small mono label used inside diagrams (never below 12px). */
export const Tag = ({ children, strong }: { children: ReactNode; strong?: boolean }) => (
  <span className={`font-mono text-xs ${strong ? "text-signal" : "text-muted"}`}>{children}</span>
);
