import type { CSSProperties, ReactNode } from "react";
import { Download, Mail, Printer } from "lucide-react";
import { about, achievements, certificates, profile, projects, publication, skills, timeline } from "../data/profile";
import { citation } from "../publication";
import { QrCode } from "../components/QrCode";

/* A one-page CV built from profile.ts, so the website and the CV never disagree.
   On screen it is a sheet of paper; Print / Save as PDF gives a clean A4 page. */

// The sheet always uses light "paper" colours, whatever the site theme.
const paper = {
  "--bg": "#ffffff",
  "--surface": "#ffffff",
  "--raised": "#eef1f5",
  "--line": "#d3dae5",
  "--text": "#0c1626",
  "--muted": "#3d4a60",
  "--faint": "#5f6b80",
  "--signal": "#8a5700",
} as CSSProperties;

function H({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 mt-6 flex items-center gap-3 font-display text-base font-semibold tracking-tight text-text first:mt-0">
      {children}
      <span className="trace flex-1" aria-hidden="true" />
    </h2>
  );
}

const host = profile.siteUrl.replace(/^https?:\/\//, "");
// Shown on the printed CV, so it must be the full address people can type.
const linkedinShort = profile.socials.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function CvPage() {
  const work = timeline.filter((t) => t.kind === "Work" || t.kind === "Research");
  const edu = timeline.filter((t) => t.kind === "Education");
  const vol = timeline.filter((t) => t.kind === "Volunteering");
  // The paper is already listed under Publication.
  const featured = projects.filter((p) => p.featured && p.id !== publication.projectId);
  const other = projects.filter((p) => !p.featured);
  const sec = certificates.filter((c) => c.group === "Security");
  const training = certificates.filter((c) => c.group === "Training");

  return (
    <div className="px-3 pb-20 pt-24 sm:px-6 print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Generated from the same data as this website.</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-medium text-signal-ink"
          >
            <Printer className="size-4" aria-hidden="true" /> Print or save as PDF
          </button>
          <a href={profile.cv} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-text">
            <Download className="size-4" aria-hidden="true" /> Designed PDF
          </a>
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-text">
            <Mail className="size-4" aria-hidden="true" /> Email me
          </a>
        </div>
      </div>

      <div
        style={paper}
        className="cv-sheet mx-auto max-w-[210mm] rounded-sm border border-line bg-bg px-6 py-8 text-sm leading-[1.5] text-text sm:px-[14mm] sm:py-[13mm] print:border-0"
      >
        <header className="flex items-start justify-between gap-6 border-b border-line pb-5">
          <div>
            <h1 className="font-display text-3xl font-semibold leading-none tracking-tight">{profile.fullName}</h1>
            <p className="mt-2 font-medium">
              {profile.title}: {profile.subtitle}
            </p>
            <p className="mt-2 text-xs text-muted">
              {profile.location}, <a href={`mailto:${profile.email}`}>{profile.email}</a>, <a href={profile.siteUrl} target="_blank" rel="noreferrer">
                {host}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <br />
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                {linkedinShort}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              ,{" "}
              <a href={profile.socials.github} target="_blank" rel="noreferrer">
                github.com/Omer123tt
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
          </div>
          <div className="hidden shrink-0 text-center sm:block">
            <QrCode value={profile.siteUrl} title={`QR code linking to ${host}`} className="size-[22mm] text-text" />
          </div>
        </header>

        <p className="mt-5">{profile.intro}</p>

        <div className="mt-2 grid gap-x-8 sm:grid-cols-[1fr_15rem]">
          <div>
            <H>Research and experience</H>
            {work.map((t) => (
              <div key={t.title} className="avoid-break mb-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-semibold">{t.title}</h3>
                  <span className="text-xs text-faint">{t.date}</span>
                </div>
                <p className="text-xs text-muted">{t.place}</p>
                {t.points && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-faint">
                    {t.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <H>Publication</H>
            <p className="avoid-break">{citation()}</p>

            <H>Projects</H>
            {featured.map((p) => (
              <div key={p.id} className="avoid-break mb-2.5">
                <h3 className="font-semibold">
                  {p.title} <span className="font-normal text-faint">({p.year})</span>
                </h3>
                <p className="text-muted">{p.result}</p>
              </div>
            ))}
            <p className="text-muted">
              Also: {other.map((p) => `${p.title} (${p.stack[0]}, ${p.year})`).join("; ")}.
            </p>

            <H>Education</H>
            {edu.map((t) => (
              <div key={t.title} className="avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-semibold">{t.title}</h3>
                  <span className="text-xs text-faint">{t.date}</span>
                </div>
                <p className="text-xs text-muted">{t.place}</p>
                <p className="mt-1">{t.text}</p>
                {t.points && <p className="text-muted">{t.points.join("; ")}</p>}
              </div>
            ))}

            <H>Recognition</H>
            <ul className="list-disc space-y-0.5 pl-4 marker:text-faint">
              {achievements.map((a) => (
                <li key={a.title}>
                  {a.title}: <span className="text-muted">{a.text}</span>
                </li>
              ))}
            </ul>

            <H>Volunteering</H>
            <ul className="space-y-0.5">
              {vol.map((v) => (
                <li key={v.title}>
                  {v.title}, {v.place} <span className="text-faint">({v.date})</span>
                </li>
              ))}
            </ul>
          </div>

          <aside>
            <H>Skills</H>
            {skills.map((g) => (
              <div key={g.name} className="avoid-break mb-2.5">
                <h3 className="text-xs font-semibold">{g.name}</h3>
                <p className="text-xs text-muted">{g.items.map((i) => i.name).join(", ")}</p>
              </div>
            ))}

            <H>Certificates</H>
            <ul className="space-y-1 text-xs">
              {sec.map((c) => (
                <li key={c.title}>
                  {c.title} <span className="text-faint">({c.issuer}, {c.date})</span>
                </li>
              ))}
              <li className="text-muted">
                Plus {training.length} training programmes in governance and development ({[...new Set(training.map((c) => c.issuer.split(" /")[0]))].join(", ")})
              </li>
            </ul>

            <H>Languages</H>
            <p className="text-xs">{about.facts.find((f) => f.label === "Languages")?.value}</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
