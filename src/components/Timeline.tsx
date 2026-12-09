import { timeline } from "../data/profile";
import { Section } from "./Section";

export function Timeline() {
  return (
    <Section
      id="experience"
      title="Experience and education"
      lead="Research, work, study and volunteering, newest first."
    >
      <ol className="relative border-l border-line md:ml-[11rem]">
        {timeline.map((t) => (
          <li
            key={t.title}
            className="relative pb-14 pl-7 last:pb-0 md:pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-muted ring-4 ring-bg"
            />
            <p className="text-sm text-muted md:absolute md:-left-[11rem] md:top-0.5 md:w-[9.5rem] md:text-right">
              {t.date}
              <span className="text-faint max-md:before:content-['_·_'] md:block">{t.kind}</span>
            </p>
            <h3 className="h3 mt-1 text-xl sm:text-2xl">{t.title}</h3>
            <p className="mt-1 text-muted">{t.place}</p>
            <p className="measure mt-4">{t.text}</p>
            {t.points && (
              <ul className="measure mt-3 space-y-1.5 text-muted">
                {t.points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-faint">
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
