import { Download } from "lucide-react";
import { Link } from "react-router";
import { audiences, profile, type Audience } from "../data/profile";
import { IdsDemo } from "./IdsDemo";
import { GitHubIcon, LinkedInIcon } from "./Brand";

const kinds = Object.keys(audiences) as Audience[];

/* The hero is static on purpose: the one moving thing on the page is the
   detector demo beside it. The secondary button and the status line change
   with the tailored link (?for=research / ?for=gulf). */
export function Hero() {
  return (
    <section id="top" className="pt-16">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <h1>
            <span className="mb-5 flex items-center gap-3 font-display text-lg font-medium tracking-tight text-muted sm:text-2xl">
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
            <span className="display block text-[clamp(3rem,8.4vw,6rem)] font-[640] text-balance">{profile.headline}</span>
          </h1>

          {/* This paragraph is usually the largest paint, so nothing delays it. */}
          <p className="measure mt-8 text-lg text-muted sm:text-xl sm:leading-relaxed">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center rounded-full bg-signal px-6 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none"
            >
              Email me
            </a>
            {kinds.map((k) => (
              <span key={k} className={`aud-${k}`}>
                <Link
                  to={audiences[k].cta.href.startsWith("#") ? `/${audiences[k].cta.href}` : audiences[k].cta.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-text"
                >
                  {audiences[k].cta.label}
                </Link>
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
            <a href={profile.cv} download className="link inline-flex min-h-11 items-center gap-1.5">
              <Download className="size-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
              <LinkedInIcon className="size-4" /> LinkedIn<span className="sr-only"> (opens in new tab)</span>
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
              <GitHubIcon className="size-4" /> GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>

          <p className="mt-6 border-t border-line pt-5 text-sm text-faint">
            {kinds.map((k) => (
              <span key={k} className={`aud-${k}`}>
                {audiences[k].status}
              </span>
            ))}
          </p>
        </div>

        <div className="lg:col-span-5">
          <IdsDemo />
        </div>
      </div>
    </section>
  );
}
