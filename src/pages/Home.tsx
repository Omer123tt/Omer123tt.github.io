import { Suspense, type ReactNode } from "react";
import { audiences } from "../data/profile";
import { useAudience } from "../hooks/useAudience";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Skills } from "../components/Skills";
import { Projects } from "../components/Projects";
import { Governance } from "../components/Governance";
import { Timeline } from "../components/Timeline";
import { Certificates } from "../components/Certificates";
import { Services } from "../components/Services";
import { Contact } from "../components/Contact";

const sections: Record<string, () => ReactNode> = {
  about: () => <About />,
  projects: () => <Projects />,
  skills: () => <Skills />,
  governance: () => <Governance />,
  experience: () => <Timeline />,
  certificates: () => <Certificates />,
  services: () => <Services />,
};

export function Home() {
  const audience = useAudience();
  return (
    <>
      <Hero />
      {/* Each section is its own Suspense boundary, so React attaches to the
          pre-rendered HTML in small steps instead of one long blocking task. */}
      {audiences[audience].order.map((id) => (
        <Suspense key={id} fallback={null}>
          {sections[id]()}
        </Suspense>
      ))}
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
    </>
  );
}
