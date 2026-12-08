import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { skills } from "../data/profile";
import { Section } from "./Section";

/* Each skill can say where it was used. Hover, focus or tap a skill to see it. */
export function Skills() {
  const [active, setActive] = useState<{ group: string; name: string; usedIn?: string } | null>(null);
  const reduce = useReducedMotion();

  return (
    <Section
      id="skills"
      title="Skills and where I used them"
      lead="No percentage bars. Select a skill to see the project, job or course where I used it."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.name} className="bg-bg p-6 sm:p-8">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="h3 text-xl">{g.name}</h3>
              {g.note && <span className="text-sm text-faint">{g.note}</span>}
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const isOn = active?.group === g.name && active.name === s.name;
                return (
                  <li key={s.name}>
                    <button
                      type="button"
                      aria-pressed={isOn}
                      onMouseEnter={() => setActive({ group: g.name, ...s })}
                      onFocus={() => setActive({ group: g.name, ...s })}
                      onClick={() => setActive({ group: g.name, ...s })}
                      className={`rounded-full border px-3.5 py-1.5 text-[0.95rem] transition-colors ${
                        isOn
                          ? "border-signal bg-signal text-signal-ink"
                          : "border-line text-text hover:border-muted"
                      }`}
                    >
                      {s.name}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 min-h-[1.6rem] text-sm text-muted" aria-live="polite">
              <AnimatePresence mode="wait">
                {active?.group === g.name && (
                  <motion.p
                    key={active.name}
                    initial={reduce ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {active.usedIn ? (
                      <>
                        <span className="text-text">{active.name}</span>: {active.usedIn}
                      </>
                    ) : (
                      <>
                        <span className="text-text">{active.name}</span>: studied and practised
                      </>
                    )}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
