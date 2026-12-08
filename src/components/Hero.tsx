import { motion, useReducedMotion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { ConsensusStrip } from "./ConsensusStrip";
import { GitHubIcon, LinkedInIcon } from "./Brand";

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Background: a faint grid of nodes, like a device map, fading out to the bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_75%_20%,black,transparent_65%)]"
        style={{
          backgroundImage: "radial-gradient(var(--line) 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="mb-8 inline-flex items-center gap-2.5 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-signal opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-signal" />
            </span>
            {profile.status}
          </motion.p>

          <h1>
            <motion.span {...rise(0.08)} className="mb-5 flex items-center gap-3 font-display text-lg font-medium tracking-tight text-muted sm:text-2xl">
              <img src={profile.photo.hero} alt="" width={44} height={44} className="size-11 rounded-full object-cover object-top sm:hidden" />
              <span>{profile.name}, {profile.titleInline}</span>
            </motion.span>
            <motion.span
              {...rise(0.18)}
              className="display block text-[clamp(3.1rem,9vw,7.25rem)] font-[640] text-balance"
            >
              {profile.headline}
            </motion.span>
          </h1>

          <motion.p {...rise(0.32)} className="measure mt-8 text-lg text-muted sm:text-xl sm:leading-relaxed">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(0.44)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-signal px-6 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Read the research
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-text"
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <LinkedInIcon />
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <GitHubIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text">
                <Mail className="size-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, delay: 0.2 } })}
          className="hidden sm:block lg:col-span-5 lg:pt-10"
        >
          <div className="relative w-full max-w-[15rem] lg:ml-auto lg:mr-3 lg:max-w-[19rem]">
            <img
              src={profile.photo.hero}
              alt={`Portrait of ${profile.fullName}`}
              width={520}
              height={669}
              fetchPriority="high"
              className="relative z-10 aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 size-full rounded-2xl border border-signal/40" />
          </div>
        </motion.div>

        <div className="lg:col-span-12 lg:mt-6">
          <ConsensusStrip />
        </div>
      </div>
    </section>
  );
}
