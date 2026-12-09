import { useState, type FormEvent } from "react";
import { Check, Copy, Download } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Brand";

type Status = { kind: "idle" | "sending" | "sent" | "error"; text?: string };

const reasons = ["Master's or research supervision", "Job opportunity", "Research collaboration", "Something else"];

const field =
  "w-full rounded-xl border border-[var(--field)] bg-bg px-4 py-3 text-text placeholder:text-faint transition-colors focus:border-signal focus:outline-none aria-[invalid=true]:border-signal";

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam trap

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const reason = String(data.get("reason") || "");
    const message = String(data.get("message") || "").trim();

    // Mark the field in error and point it at the status message below the form.
    const flag = (field: string | null) =>
      ["name", "email", "message"].forEach((n) => {
        const el = form.elements.namedItem(n) as HTMLElement | null;
        if (n === field) {
          el?.setAttribute("aria-invalid", "true");
          el?.setAttribute("aria-describedby", "contact-status");
          el?.focus();
        } else {
          el?.removeAttribute("aria-invalid");
          el?.removeAttribute("aria-describedby");
        }
      });
    if (!name) {
      flag("name");
      setStatus({ kind: "error", text: "Please add your name." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      flag("email");
      setStatus({ kind: "error", text: "Please check your email address." });
      return;
    }
    if (message.length < 10) {
      flag("message");
      setStatus({ kind: "error", text: "Please add a short message (10 characters or more)." });
      return;
    }
    flag(null);

    // No form service configured: hand the message to the visitor's email app, and copy it
    // too, so nothing is lost on a device without one.
    if (!profile.web3formsKey) {
      const body = `${message}\n\n${name}\n${email}`;
      let copied = false;
      try {
        await navigator.clipboard.writeText(body);
        copied = true;
      } catch {
        /* clipboard unavailable */
      }
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${reason}: message from ${name}`)}&body=${encodeURIComponent(body)}`;
      setStatus({
        kind: "sent",
        text: copied
          ? `Your email app should open with the message. If it doesn't, the message is copied: paste it into an email to ${profile.email}.`
          : `Your email app should open with the message. If it doesn't, please email ${profile.email}.`,
      });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio: ${reason}`,
          from_name: name,
          name,
          email,
          reason,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Request failed");
      form.reset();
      setStatus({ kind: "sent", text: "Message sent. I'll reply to your email, usually within two days." });
    } catch {
      setStatus({
        kind: "error",
        text: `The message didn't send. Check your connection and try again, or email ${profile.email} directly.`,
      });
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="lazy-section border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="h2">
            Contact
          </h2>
          <p className="measure mt-6 text-muted">
            I'm looking for a research Master's from 2027 and entry-level roles in cybersecurity or GRC. Supervisors, recruiters and fellow
            researchers are all welcome; email is the quickest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-tight underline decoration-signal decoration-2 underline-offset-[0.18em] transition-colors hover:text-signal"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-text hover:text-text"
            >
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>

          <ul className="mt-6 space-y-1">
            <li>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-text">
                <LinkedInIcon /> LinkedIn<span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-text">
                <GitHubIcon /> github.com/Omer123tt<span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.cv} download className="inline-flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-text">
                <Download className="size-5" aria-hidden="true" /> Download CV (PDF)
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} aria-labelledby="draft-title" className="grid content-start gap-5 self-start lg:col-span-6 lg:col-start-7" noValidate>
          <div>
            <h3 id="draft-title" className="h3 text-xl">
              {profile.web3formsKey ? "Send a message" : "Draft an email"}
            </h3>
            {!profile.web3formsKey && <p className="mt-1 text-sm text-muted">Fill this in and your email app opens with the message ready to send.</p>}
          </div>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm text-muted">Your name (required)</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-muted">Your email (required)</span>
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
          </div>
          <label className="grid gap-2">
            <span className="text-sm text-muted">What is it about?</span>
            <select name="reason" className={field} defaultValue={reasons[0]}>
              {reasons.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="text-sm text-muted">Message (required)</span>
            <textarea name="message" required minLength={10} rows={6} className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="inline-flex min-h-11 items-center rounded-full bg-signal px-6 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 motion-reduce:transition-none"
            >
              {status.kind === "sending" ? "Sending…" : profile.web3formsKey ? "Send message" : "Open in my email app"}
            </button>
            <p
              id="contact-status"
              role="status"
              aria-live="polite"
              className={`text-sm ${status.kind === "error" ? "text-signal" : "text-muted"}`}
            >
              {status.text}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
