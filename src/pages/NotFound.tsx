import { Link } from "react-router";
import { profile, projects } from "../data/profile";

export function NotFound() {
  const studies = projects.filter((p) => p.featured);
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-28 pb-20 sm:px-8 md:pt-36">
      <h1 className="display text-[clamp(2.6rem,7vw,5rem)] font-[640]">This page doesn't exist.</h1>
      <p className="measure mt-6 text-lg text-muted">
        Error 404: the link may be old or mistyped.
        <span className="max-sm:hidden">
          {" "}
          Press <kbd className="rounded border border-line px-1.5 font-mono text-sm">Ctrl K</kbd> to search the site, or pick a page below.
        </span>
      </p>
      <ul className="mt-10 grid max-w-2xl border-t border-line">
        {studies.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link to={`/research/${p.slug}/`} className="flex min-h-14 items-center py-3 font-medium hover:text-muted">
              {p.title}
            </Link>
          </li>
        ))}
        <li className="border-b border-line">
          <Link to="/cv/" className="flex min-h-14 items-center py-3 font-medium hover:text-muted">
            One-page CV
          </Link>
        </li>
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-signal px-6 py-3 font-medium text-signal-ink">
          Back to the home page
        </Link>
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>
      </div>
    </section>
  );
}
