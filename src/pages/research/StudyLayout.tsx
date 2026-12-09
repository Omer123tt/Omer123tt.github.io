import { Suspense, useMemo, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";

export type StepDef = { id: string; title: string };
/** A labelled group of steps: the case study reads as a few parts, not a long list of equal sections. */
export type PartDef = { id: string; title: string; steps: StepDef[] };

type HeaderProps = {
  title: string;
  summary: string;
  facts: { value: string; label: string }[];
  /** Venue, date and people, as one or two plain lines under the summary. */
  byline: ReactNode;
  /** Drawn right under the key numbers. */
  workflow?: ReactNode;
};

export function StudyHeader({ title, summary, facts, byline, workflow }: HeaderProps) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-14">
        <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 py-1 text-sm text-muted transition-colors hover:text-text">
          <ArrowLeft className="size-4" aria-hidden="true" /> All research
        </Link>
        <h1 className="display mt-10 max-w-[24ch] text-[clamp(2.1rem,5vw,4.3rem)] font-[640] text-balance">{title}</h1>
        <p className="measure mt-7 text-lg text-muted sm:text-xl sm:leading-relaxed">{summary}</p>
        <div className="mt-4 space-y-0.5 text-sm text-faint">{byline}</div>

        {/* Key numbers as a plain row of facts, each next to what it was measured on. */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:flex sm:flex-wrap sm:gap-x-10">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col">
              <dt className="order-2 text-sm text-muted">{f.label}</dt>
              <dd className="font-display text-2xl font-semibold leading-tight tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
        {workflow}
      </div>
    </header>
  );
}

/** Body grid: sticky contents on the left (desktop), grouped by part; the parts on the right. */
export function StudyBody({ parts, children }: { parts: PartDef[]; children: ReactNode }) {
  const ids = useMemo(() => parts.flatMap((p) => p.steps.map((s) => s.id)), [parts]);
  const active = useActiveSection(ids);
  return (
    <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12">
      <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-28 space-y-5 text-sm">
          {parts.map((p) => (
            <div key={p.id}>
              <p id={`toc-${p.id}`} className="mb-1.5 text-xs font-medium text-faint">
                {p.title}
              </p>
              <ul aria-labelledby={`toc-${p.id}`} className="space-y-1 border-l border-line">
                {p.steps.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={{ hash: s.id }}
                      aria-current={active === s.id ? "location" : undefined}
                      className={`-ml-px block border-l py-0.5 pl-4 transition-colors hover:text-text ${
                        active === s.id ? "border-signal text-text" : "border-transparent text-muted hover:border-faint"
                      }`}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
      <div className="min-w-0 space-y-24 lg:col-span-9">{children}</div>
    </div>
  );
}

/** A part of the case study. `tone` lifts it onto the surface colour: used once, for the evidence. */
export function Part({ part, tone, children }: { part: PartDef; tone?: boolean; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-labelledby={`${part.id}-h`}
      className={tone ? "-mx-5 space-y-16 bg-surface px-5 py-14 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-10 lg:py-12" : "space-y-16"}
    >
      <h2 id={`${part.id}-h`} className="h2 border-b border-line pb-5">
        {part.title}
      </h2>
      {children}
    </div>
  );
}

export function Step({ step, children, diagram, compact }: { step: StepDef; children: ReactNode; diagram?: ReactNode; compact?: boolean }) {
  return (
    <section id={step.id} aria-labelledby={`${step.id}-h`} className="lazy-step">
      <h3 id={`${step.id}-h`} className={`h3 ${compact ? "text-xl" : "text-2xl"}`}>
        {step.title}
      </h3>
      <div className={`measure space-y-4 leading-relaxed ${compact ? "mt-4" : "mt-5"}`}>{children}</div>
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
        <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-2.5 before:bg-faint">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** The end of a case study: the one action, an email, while the reader still has the work in mind. */
export function StudyContact({ topic }: { topic: string }) {
  return (
    <div className="border-t border-line pt-10">
      <h2 className="h3 text-2xl">Questions about this work?</h2>
      <p className="measure mt-3 text-muted">I'm happy to talk through the method, the data or the limits of {topic}.</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${topic}`)}`}
          className="inline-flex min-h-11 items-center rounded-full bg-signal px-6 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none"
        >
          Email me
        </a>
        <span className="text-sm text-muted">{profile.email}</span>
      </div>
    </div>
  );
}

export function StudyNext({ to, label, title, direction }: { to: string; label: string; title: string; direction: "next" | "previous" }) {
  const Icon = direction === "next" ? ArrowRight : ArrowLeft;
  return (
    <div className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 md:py-16">
        <p className="flex items-center gap-2 text-sm text-muted">
          {direction === "previous" && <Icon className="size-4" aria-hidden="true" />}
          {label}
          {direction === "next" && <Icon className="size-4" aria-hidden="true" />}
        </p>
        <Link
          to={to}
          className="h3 mt-2 inline-block max-w-[32ch] text-2xl text-balance underline decoration-line decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-signal sm:text-[2rem]"
        >
          {title}
        </Link>
      </div>
    </div>
  );
}

/** Small label used inside diagrams (never below 12px). Words in the sans; data passes `mono`. */
export const Tag = ({ children, strong, mono }: { children: ReactNode; strong?: boolean; mono?: boolean }) => (
  <span className={`text-xs ${mono ? "font-mono" : ""} ${strong ? "font-medium text-text" : "text-muted"}`}>{children}</span>
);
