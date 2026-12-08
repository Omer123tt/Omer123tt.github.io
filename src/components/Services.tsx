import { services } from "../data/profile";
import { Section } from "./Section";

export function Services() {
  return (
    <Section
      id="services"
      title="How I can help"
      lead="I'm looking for a research Master's from 2027 and entry-level roles in cybersecurity or GRC. These are the areas where I can contribute now."
    >
      <ul className="grid gap-x-12 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.title} className="border-t border-line py-7">
            <h3 className="h3 text-xl">{s.title}</h3>
            <p className="measure mt-2 text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
