import { about, profile } from "../data/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
          <img
            src={profile.photo.about}
            srcSet={`${profile.photo.about.replace(".webp", "-280.webp")} 280w, ${profile.photo.about} 520w`}
            sizes="17rem"
            alt={`${profile.fullName}`}
            width={520}
            height={669}
            loading="lazy"
            className="about-photo aspect-[4/5] w-full max-w-[17rem] rounded-2xl object-cover object-top"
          />
          <p className="mt-4 text-sm text-faint">{profile.location}</p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="measure space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.label} className="border-b border-line py-4">
                <dt className="text-sm text-faint">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
