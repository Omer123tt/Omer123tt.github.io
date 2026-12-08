import { Download, Mail } from "lucide-react";
import { Link } from "react-router";
import { audiences, profile, type Audience } from "../data/profile";
import { IdsDemo } from "./IdsDemo";
import { GitHubIcon, LinkedInIcon } from "./Brand";

const kinds = Object.keys(audiences) as Audience[];
const words = profile.headline.split(" ");
const headLast = words.pop();
const headStart = words.join(" ");

/* Hero text animates with CSS (not JavaScript), so it shows before the page's
   scripts load. Status line and main button change with the tailored link. */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-0" style={{ "--dots-at": "80% 30%" } as React.CSSProperties} />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="rise mb-8 inline-flex items-center gap-2.5 text-sm text-muted" style={{ animationDelay: "0ms" }}>
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-signal opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-signal" />
            </span>
            {kinds.map((k) => (
              <span key={k} className={`aud-${k}`}>
                {audiences[k].status}
              </span>
            ))}
          </p>

          <h1>
            <span className="rise mb-5 flex items-center gap-3 font-display text-lg font-medium tracking-tight text-muted sm:text-2xl" style={{ animationDelay: "60ms" }}>
              <img
                src={profile.photo.avatar}
                alt=""
                width={48}
                height={48}
                className="size-11 rounded-full object-cover object-top ring-1 ring-line sm:size-12"
              />
              <span>
                {profile.name}, {profile.titleInline}
              </span>
            </span>
            <span className="display block text-[clamp(3rem,8.4vw,6.9rem)] font-[640] text-balance">
              {headStart} <span className="headline-fit">{headLast}</span>
            </span>
          </h1>

          {/* Not animated: this paragraph is usually the largest paint, so it shows at once. */}
          <p className="measure mt-8 text-lg text-muted sm:text-xl sm:leading-relaxed">
            {profile.intro}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "240ms" }}>
            {kinds.map((k) => (
              <span key={k} className={`aud-${k}`}>
                <Link
                  to={audiences[k].cta.href.startsWith("#") ? `/${audiences[k].cta.href}` : audiences[k].cta.href}
                  className="rounded-full bg-signal px-6 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {audiences[k].cta.label}
                </Link>
              </span>
            ))}
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-text"
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in new tab)" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <LinkedInIcon />
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in new tab)" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <GitHubIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <Mail className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="rise lg:col-span-5" style={{ animationDelay: "320ms" }}>
          <IdsDemo />
        </div>
      </div>
    </section>
  );
}
