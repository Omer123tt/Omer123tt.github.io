import { Link, useLocation } from "react-router";
import { nav, profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Brand";

const YEAR = new Date().getFullYear();

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_auto_auto] lg:items-end lg:gap-12">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title}, focused on lightweight intrusion detection.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.id}>
                <Link to={`/#${n.id}`} className="inline-flex min-h-11 items-center hover:text-text">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={`mailto:${profile.email}`} className="link mr-2 inline-flex min-h-11 items-center whitespace-nowrap text-sm">
            {profile.email}
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in new tab)" className="grid size-11 place-items-center rounded-full text-muted hover:bg-raised hover:text-text">
            <LinkedInIcon />
          </a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in new tab)" className="grid size-11 place-items-center rounded-full text-muted hover:bg-raised hover:text-text">
            <GitHubIcon />
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 pb-10 text-xs text-faint sm:px-8">
        <p>© {YEAR} {profile.fullName}</p>
        <p className="flex flex-wrap items-center gap-x-5">
          {!pathname.startsWith("/cv") && (
            <Link to="/cv/" className="inline-flex min-h-11 items-center hover:text-text">
              One-page CV
            </Link>
          )}
          <span className="max-sm:hidden">Ctrl K searches the site</span>
        </p>
      </div>
    </footer>
  );
}
