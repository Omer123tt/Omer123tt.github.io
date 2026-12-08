import { nav, profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Brand";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title}, focused on lightweight intrusion detection.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`/#${n.id}`} className="hover:text-text">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full text-muted hover:bg-raised hover:text-text">
            <LinkedInIcon />
          </a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full text-muted hover:bg-raised hover:text-text">
            <GitHubIcon />
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 pb-10 text-xs text-faint sm:px-8">
        <p>© {YEAR} {profile.fullName}</p>
        <p>
          <a href="/cv/" className="hover:text-text">One-page CV</a> · Press Ctrl+K to search, or type &gt; in it for a terminal
        </p>
      </div>
    </footer>
  );
}
