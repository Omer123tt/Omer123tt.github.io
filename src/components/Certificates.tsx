import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { setPageInert } from "../lib/inert";
import { Award, ChevronDown, ExternalLink, X } from "lucide-react";
import { achievements, certificates, type Certificate } from "../data/profile";
import { Section } from "./Section";

const groups = ["Security", "Training"] as const;
const labels: Record<(typeof groups)[number], string> = {
  Security: "Security & cloud",
  Training: "Governance & development",
};

function Lightbox({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    // The close button is the only control: keep Tab on it, and give focus back on close.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setPageInert(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setPageInert(false);
      opener?.focus();
    };
  }, [onClose]);
  // Rendered on <body>: inside the lazily laid-out section, "fixed" would be relative to the section.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      className="fade-in fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="relative max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute -top-12 right-0 grid size-11 place-items-center rounded-full bg-surface text-text"
        >
          <X className="size-5" />
        </button>
        <img src={cert.image} alt={`${cert.title}, ${cert.issuer}`} className="max-h-[80vh] rounded-lg" />
      </div>
    </div>,
    document.body,
  );
}

function Row({ c, onPreview }: { c: Certificate; onPreview: (c: Certificate) => void }) {
  const [open, setOpen] = useState(false);
  const expandable = !!(c.note || c.credentialId || c.image || c.url);
  const panelId = `cert-${c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const head = (
    <>
      <span className="min-w-0">
        <span className="block font-medium">{c.title}</span>
        <span className="block text-sm text-muted">{c.issuer}</span>
      </span>
      <span className="flex shrink-0 items-center gap-3 text-sm text-faint">
        {c.date}
        {expandable && <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />}
      </span>
    </>
  );
  return (
    <li className="border-b border-line">
      {expandable ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 py-4 text-left transition-colors hover:text-signal"
        >
          {head}
        </button>
      ) : (
        <div className="flex items-start justify-between gap-6 py-4">{head}</div>
      )}
      {expandable && (
        <div id={panelId} className="collapse" data-open={open} inert={!open}>
          <div>
            <div className="space-y-2 pb-5 text-sm text-muted">
              {c.note && <p>{c.note}</p>}
              {c.credentialId && <p>Credential ID: {c.credentialId}</p>}
              <div className="flex gap-5">
                {c.image && (
                  <button type="button" className="link text-text" onClick={() => onPreview(c)}>
                    View certificate
                  </button>
                )}
                {c.url && (
                  <a className="link inline-flex items-center gap-1 text-text" href={c.url} target="_blank" rel="noreferrer">
                    Verify <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

export function Certificates() {
  const [preview, setPreview] = useState<Certificate | null>(null);
  return (
    <Section
      id="certificates"
      title="Certificates and achievements"
      lead="Certificates in security and cloud, plus international training in governance and development."
    >
      <ul className="mb-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {achievements.map((a) => (
          <li key={a.title} className="bg-surface p-6 sm:p-7">
            <Award className="mb-4 size-5 text-signal" aria-hidden="true" />
            <h3 className="h3 text-lg">{a.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{a.text}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {groups.map((g) => {
          const list = certificates.filter((c) => c.group === g);
          return (
            <div key={g}>
              <h3 className="h3 mb-3 flex items-baseline justify-between text-xl">
                {labels[g]}
                <span className="text-sm font-normal text-faint">
                  <span aria-hidden="true">{list.length}</span>
                  <span className="sr-only"> ({list.length} entries)</span>
                </span>
              </h3>
              <ul className="border-t border-line">
                {list.map((c) => (
                  <Row key={c.title} c={c} onPreview={setPreview} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {preview && <Lightbox cert={preview} onClose={() => setPreview(null)} />}
    </Section>
  );
}
