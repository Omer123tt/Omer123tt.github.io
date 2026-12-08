import { setPageInert } from "../lib/inert";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as RKE } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Award, CornerDownLeft, FileText, Hash, Search, Terminal, Zap } from "lucide-react";
import { about, certificates, nav, profile, projects, publication, skills, timeline } from "../data/profile";

/* Ctrl+K: search and jump anywhere. Type ">" for a small terminal with real facts. */

type Item = { id: string; group: string; label: string; hint?: string; keywords?: string; icon: typeof Hash; run: () => void };
type Line = { kind: "in" | "out" | "err"; text: string };

const PROMPT = "omer@portfolio:~$";

/** Consecutive results of the same group, each with its index in the flat list. */
function groupsOf<T extends { group: string }>(list: T[]) {
  const out: { name: string; items: [T, number][] }[] = [];
  list.forEach((r, i) => {
    const last = out.at(-1);
    if (last?.name === r.group) last.items.push([r, i]);
    else out.push({ name: r.group, items: [[r, i]] });
  });
  return out;
}

export default function CommandPalette({ open, onClose, onToggleTheme }: { open: boolean; onClose: () => void; onToggleTheme: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [term, setTerm] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const restore = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);

  const go = (to: string) => {
    onClose();
    navigate(to);
  };

  const items: Item[] = useMemo(() => {
    const caseStudies = projects.filter((p) => p.featured && p.slug);
    return [
      ...caseStudies.map((p) => ({
        id: `cs-${p.id}`,
        group: "Research",
        label: p.title,
        hint: "Case study",
        keywords: `${p.kind} ${p.stack.join(" ")} ${p.id === publication.projectId ? "paper springer publication research" : "project thesis research"}`,
        icon: FileText,
        run: () => go(`/research/${p.slug}/`),
      })),
      { id: "pub", group: "Research", label: "Publication and BibTeX", hint: publication.venue, keywords: "paper springer cite citation lnns", icon: FileText, run: () => go(`/research/${caseStudies[0].slug}/#publication`) },
      ...projects.filter((p) => !p.featured).map((p) => ({ id: `p-${p.id}`, group: "Research", label: p.title, hint: p.kind, keywords: `project ${p.stack.join(" ")}`, icon: Hash, run: () => go("/#projects") })),
      { id: "home", group: "Pages", label: "Home", icon: Hash, run: () => go("/") },
      { id: "cv", group: "Pages", label: "One-page CV", hint: "Printable, with QR code", keywords: "resume print pdf qr", icon: FileText, run: () => go("/cv/") },
      ...nav.map((n) => ({ id: `s-${n.id}`, group: "Sections", label: n.label, keywords: n.id === "governance" ? "iso 27001 nist governance risk compliance" : n.id, icon: Hash, run: () => go(`/#${n.id}`) })),
      ...certificates.map((c) => ({ id: `c-${c.title}`, group: "Certificates", label: c.title, hint: c.issuer, keywords: `certificate ${c.group} ${c.date}`, icon: Award, run: () => go("/#certificates") })),
      {
        id: "copy",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: Zap,
        run: () => {
          // Confirm in a short-lived live region, since the palette closes straight away.
          const say = (text: string) => {
            const el = document.createElement("div");
            el.setAttribute("role", "status");
            el.className = "sr-only";
            document.body.append(el);
            window.setTimeout(() => (el.textContent = text), 100);
            window.setTimeout(() => el.remove(), 4000);
          };
          Promise.resolve(navigator.clipboard?.writeText(profile.email))
            .then(() => say("Email address copied"))
            .catch(() => say(`Could not copy. The email address is ${profile.email}`));
          onClose();
        },
      },
      {
        id: "dl",
        group: "Actions",
        label: "Download CV (PDF)",
        icon: Zap,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.cv;
          a.download = "";
          a.click();
          onClose();
        },
      },
      { id: "li", group: "Actions", label: "Open LinkedIn", icon: Zap, run: () => (window.open(profile.socials.linkedin, "_blank", "noopener"), onClose()) },
      { id: "gh", group: "Actions", label: "Open GitHub", icon: Zap, run: () => (window.open(profile.socials.github, "_blank", "noopener"), onClose()) },
      { id: "theme", group: "Actions", label: "Switch light / dark theme", icon: Zap, run: () => (onToggleTheme(), onClose()) },
      { id: "term", group: "Actions", label: "Open the terminal", hint: "or type >", icon: Terminal, run: () => startTerminal() },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items.filter((i) => i.group !== "Certificates");
    const words = s.split(/\s+/);
    return items.filter((i) => words.every((w) => `${i.label} ${i.hint ?? ""} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(w)));
  }, [q, items]);

  function startTerminal() {
    setTerm(true);
    // The Terminal button disappears in terminal mode: keep focus in the dialog.
    requestAnimationFrame(() => input.current?.focus());
    setQ("");
    if (!lines.length) setLines([{ kind: "out", text: 'Welcome. Type "help" to see the commands.' }]);
  }

  // Open / close: lock scroll, focus the input, give focus back afterwards.
  useEffect(() => {
    if (!open) return;
    restore.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    setPageInert(true);
    setQ("");
    setSel(0);
    setTerm(false);
    requestAnimationFrame(() => input.current?.focus());
    return () => {
      document.body.style.overflow = "";
      setPageInert(false);
      restore.current?.focus?.();
    };
  }, [open]);

  // If focus ever ends up outside the dialog, Escape still closes and Tab comes back in.
  useEffect(() => {
    if (!open) return;
    const onDocKey = (e: KeyboardEvent) => {
      if (dialog.current?.contains(document.activeElement)) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "Tab") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    document.addEventListener("keydown", onDocKey);
    return () => document.removeEventListener("keydown", onDocKey);
  }, [open, onClose]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);
  useEffect(() => {
    if (term) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [lines, term]);

  function exec(raw: string) {
    const cmd = raw.trim();
    const [name, ...args] = cmd.split(/\s+/);
    const out = (...t: string[]): Line[] => t.map((text) => ({ kind: "out" as const, text }));
    const edu = timeline.find((t) => t.kind === "Education")!;
    const research = projects.filter((p) => p.featured);
    let res: Line[] = [];
    switch (name.toLowerCase()) {
      case "":
        break;
      case "help":
        res = out(
          "whoami      who I am",
          "research    my two research projects",
          "paper       the Springer paper",
          "education   degree and grades",
          "experience  research and work",
          "skills      what I work with",
          "certs       certificates",
          "languages   languages I speak",
          "contact     how to reach me",
          "cv          open the one-page CV",
          "open <id>   jump to a section: " + nav.map((n) => n.id).join(", "),
          "theme       switch light / dark",
          "clear       clear the screen",
          "exit        back to search",
        );
        break;
      case "whoami":
        res = out(`${profile.fullName}`, `${profile.title}. ${profile.location}.`, about.philosophy);
        break;
      case "research":
        res = research.flatMap((p) => out(`* ${p.title} (${p.year})`, `  ${p.result ?? ""}`));
        break;
      case "paper":
        res = out(publication.title, `${publication.publisher} ${publication.series}, ${publication.venue}. ${publication.doi ? `doi:${publication.doi}` : publication.status}.`, `First author, with ${publication.authors.slice(1).join(", ")}.`, research[0]?.result ?? "");
        break;
      case "education":
        res = out(edu.title, edu.place + ", " + edu.date, edu.text, ...(edu.points ?? []).map((x) => "- " + x));
        break;
      case "experience":
        res = timeline.filter((t) => t.kind === "Work" || t.kind === "Research").flatMap((t) => out(`* ${t.title}`, `  ${t.place} · ${t.date}`));
        break;
      case "skills":
        res = skills.flatMap((g) => out(`${g.name}${g.note ? ` (${g.note.toLowerCase()})` : ""}: ${g.items.map((i) => i.name).join(", ")}`));
        break;
      case "certs":
        res = out(`${certificates.filter((c) => c.group === "Security").length} security certificates (plus ${certificates.filter((c) => c.group !== "Security").length} training programmes):`, ...certificates.filter((c) => c.group === "Security").map((c) => `- ${c.title}, ${c.issuer} (${c.date})`));
        break;
      case "languages":
        res = out(about.facts.find((f) => f.label === "Languages")?.value ?? "");
        break;
      case "contact":
        res = out(`email     ${profile.email}`, `linkedin  ${profile.socials.linkedin}`, `github    ${profile.socials.github}`);
        break;
      case "cv":
        go("/cv/");
        return;
      case "open": {
        const id = args[0]?.toLowerCase();
        if (id && nav.some((n) => n.id === id)) return go(`/#${id}`);
        res = [{ kind: "err", text: `open: unknown section "${args[0] ?? ""}". Try: ${nav.map((n) => n.id).join(", ")}` }];
        break;
      }
      case "theme":
        onToggleTheme();
        res = out("Theme switched.");
        break;
      case "ls":
        res = out(nav.map((n) => n.id + "/").join("  ") + "  cv.pdf");
        break;
      case "sudo":
        res = [{ kind: "err", text: "Permission denied. Nice try: a very lightweight IDS would have logged that." }];
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        setTerm(false);
        return;
      default:
        res = [{ kind: "err", text: `command not found: ${name}. Type "help".` }];
    }
    setLines((l) => [...l, { kind: "in", text: cmd }, ...res]);
  }

  /* On the whole dialog: Escape works from any control, and Tab stays inside. */
  function onDialogKey(e: RKE<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      if (term) setTerm(false);
      else onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const f = [...e.currentTarget.querySelectorAll<HTMLElement>('input, button, a[href], [tabindex]:not([tabindex="-1"])')];
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function onKey(e: RKE<HTMLInputElement>) {
    if (term) {
      if (e.key === "Enter") {
        exec(q);
        if (q.trim()) setHistory((h) => [q, ...h].slice(0, 30));
        setHIdx(-1);
        setQ("");
      } else if (e.key === "ArrowUp" && history.length) {
        e.preventDefault();
        const n = Math.min(hIdx + 1, history.length - 1);
        setHIdx(n);
        setQ(history[n]);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const n = hIdx - 1;
        setHIdx(Math.max(n, -1));
        setQ(n >= 0 ? history[n] : "");
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[sel]?.run();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-3 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={term ? "Terminal" : "Search the site"}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onDialogKey}
        className="w-full max-w-[38rem] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          {term ? (
            <span className="shrink-0 font-mono text-sm text-signal">{PROMPT}</span>
          ) : (
            <Search className="size-5 shrink-0 text-faint" aria-hidden="true" />
          )}
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              const v = e.target.value;
              if (!term && v === ">") return startTerminal();
              setQ(v);
            }}
            onKeyDown={onKey}
            placeholder={term ? "" : "Search research, sections, certificates… or type > for a terminal"}
            aria-label={term ? "Terminal command" : "Search"}
            role={term ? undefined : "combobox"}
            aria-expanded={term ? undefined : results.length > 0}
            aria-controls={term || !results.length ? undefined : "palette-list"}
            aria-autocomplete={term ? undefined : "list"}
            aria-activedescendant={term || !results[sel] ? undefined : `pi-${results[sel].id}`}
            autoComplete="off"
            spellCheck={false}
            className={`h-14 w-full bg-transparent text-text placeholder:text-faint focus:outline-none ${term ? "font-mono text-sm" : ""}`}
          />
          <kbd className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[0.7rem] text-faint">Esc</kbd>
        </div>

        <div ref={listRef} tabIndex={-1} className="max-h-[min(26rem,60vh)] overflow-y-auto">
          {term ? (
            <div className="space-y-0.5 p-4 font-mono text-[0.8rem] leading-relaxed" aria-live="polite">
              {lines.map((l, i) => (
                <p key={i} className={`whitespace-pre-wrap break-words ${l.kind === "in" ? "mt-2 text-text" : l.kind === "err" ? "text-signal" : "text-muted"}`}>
                  {l.kind === "in" && <span className="text-signal">{PROMPT} </span>}
                  {l.text}
                </p>
              ))}
            </div>
          ) : results.length ? (
            <div id="palette-list" role="listbox" aria-label="Results" className="p-2">
              {groupsOf(results).map((g) => (
                <div key={g.name} role="group" aria-labelledby={`pg-${g.name.replace(/\W+/g, "-")}`}>
                  <p id={`pg-${g.name.replace(/\W+/g, "-")}`} aria-hidden="true" className="px-3 pb-1 pt-3 text-xs font-medium uppercase tracking-wider text-faint">
                    {g.name}
                  </p>
              {g.items.map(([r, i]) => {
                const Icon = r.icon;
                return (
                    <div
                      key={r.id}
                      id={`pi-${r.id}`}
                      data-i={i}
                      role="option"
                      aria-selected={i === sel}
                      onMouseMove={() => setSel(i)}
                      onClick={() => r.run()}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 ${i === sel ? "border-signal bg-raised text-text" : "border-transparent text-muted"}`}
                    >
                      <Icon className={`size-4 shrink-0 ${i === sel ? "text-signal" : "text-faint"}`} aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{r.label}</span>
                      {r.hint && <span className="hidden shrink-0 truncate text-sm text-faint sm:block sm:max-w-[12rem]">{r.hint}</span>}
                      {i === sel && <CornerDownLeft className="size-4 shrink-0 text-faint" aria-hidden="true" />}
                    </div>
                );
              })}
                </div>
              ))}
            </div>
          ) : (
            <p className="px-5 py-10 text-center text-muted">
              Nothing matches "{q}". <ArrowRight className="inline size-4" aria-hidden="true" /> Try "paper", "ISO" or "cv".
            </p>
          )}
        </div>

        <p role="status" className="sr-only">
          {term ? "" : results.length ? `${results.length} results` : "Nothing matches"}
        </p>
        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-xs text-faint">
          <span>{term ? "↑ ↓ history · Enter run · Esc back" : "↑ ↓ move · Enter open · Esc close"}</span>
          {!term && (
            <button type="button" onClick={startTerminal} className="inline-flex items-center gap-1.5 hover:text-text">
              <Terminal className="size-3.5" aria-hidden="true" /> Terminal
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
