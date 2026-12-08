import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="relative max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-surface text-text"
        >
          <X className="size-5" />
        </button>
        <img src={cert.image} alt={`${cert.title}, ${cert.issuer}`} className="max-h-[80vh] rounded-lg" />
      </div>
    </motion.div>
  );
}

function Row({ c, onPreview }: { c: Certificate; onPreview: (c: Certificate) => void }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const expandable = !!(c.note || c.credentialId || c.image || c.url);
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
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-start justify-between gap-6 py-4 text-left transition-colors hover:text-signal"
        >
          {head}
        </button>
      ) : (
        <div className="flex items-start justify-between gap-6 py-4">{head}</div>
      )}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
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
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Certificates() {
  const [preview, setPreview] = useState<Certificate | null>(null);
  return (
    <Section
      id="certificates"
      title="Certificates and achievements"
      lead="Industry certificates in security and cloud, plus international training in governance and development."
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
                <span className="text-sm font-normal text-faint">{list.length}</span>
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

      <AnimatePresence>{preview && <Lightbox cert={preview} onClose={() => setPreview(null)} />}</AnimatePresence>
    </Section>
  );
}
