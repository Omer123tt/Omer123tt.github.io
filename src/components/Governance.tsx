import { ArrowRight } from "lucide-react";
import { governance } from "../data/profile";
import { Section } from "./Section";

/* Detection → governance: how the technical work maps onto ISO 27001 and NIST CSF. */
export function Governance() {
  return (
    <Section
      id="governance"
      title="From detecting attacks to managing risk"
      lead={
        <>
          Detection is one control inside a larger system. I'm studying GRC and ISO 27001 so I can connect the two: this is how my
          work so far maps onto <span className="text-text">ISO/IEC 27001:2022 Annex A</span> and{" "}
          <span className="text-text">NIST CSF 2.0</span>.
        </>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-line">
        <div className="hidden grid-cols-12 gap-6 border-b border-line bg-surface px-6 py-3 text-sm text-faint md:grid">
          <span className="col-span-5">What I've done</span>
          <span className="col-span-4">ISO/IEC 27001:2022 control</span>
          <span className="col-span-3">NIST CSF 2.0</span>
        </div>
        <ul>
          {governance.map((g) => (
            <li
              key={g.work}
              className="grid gap-3 border-b border-line px-5 py-6 last:border-b-0 sm:px-6 md:grid-cols-12 md:items-center md:gap-6"
            >
              <div className="md:col-span-5">
                <p className="h3 text-lg">{g.work}</p>
                <p className="mt-0.5 text-sm text-muted">{g.source}</p>
              </div>
              <div className="flex items-start gap-3 md:col-span-4">
                <ArrowRight className="mt-1 size-4 shrink-0 text-signal md:hidden" aria-hidden="true" />
                <ul className="space-y-1">
                  {g.iso.map((c) => {
                    const [num, ...rest] = c.split(" ");
                    return (
                      <li key={c}>
                        <span className="font-mono text-sm text-signal">A.{num}</span> <span>{rest.join(" ")}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="pl-7 text-muted md:col-span-3 md:pl-0">
                <span className="font-mono text-sm text-text">{g.nist.split(" ")[0]}</span> {g.nist.split(" ").slice(1).join(" ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 text-sm text-faint">
        A study mapping to show how the pieces connect, not a certification. I'm currently learning GRC fundamentals and ISO 27001.
      </p>
    </Section>
  );
}
