import { useState, type FormEvent } from "react";
import { Check, Copy, Download, Send } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Brand";

type Status = { kind: "idle" | "sending" | "sent" | "error"; text?: string };

const reasons = ["Master's or research supervision", "Job opportunity", "Research collaboration", "Something else"];

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-text placeholder:text-faint transition-colors focus:border-signal focus:outline-none";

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

    // No form service configured: hand the message to the visitor's email app.
    if (!profile.web3formsKey) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${reason}: message from ${name}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "sent", text: "Your email app should open with the message ready to send." });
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
          <h2 id="contact-title" className="display text-[clamp(2.6rem,6vw,4.75rem)] font-[680]">
            Let's talk about securing small devices.
          </h2>
          <p className="measure mt-6 text-muted">
            Supervisors, recruiters and fellow researchers are all welcome. Email is the quickest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="link font-display text-xl font-medium tracking-tight sm:text-2xl">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-text"
            >
              {copied ? <Check className="size-4 text-signal" /> : <Copy className="size-4" />}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>

          <ul className="mt-8 space-y-3">
            <li>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-muted transition-colors hover:text-text">
                <LinkedInIcon /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-muted transition-colors hover:text-text">
                <GitHubIcon /> github.com/Omer123tt
              </a>
            </li>
            <li>
              <a href={profile.cv} download className="inline-flex items-center gap-3 text-muted transition-colors hover:text-text">
                <Download className="size-5" aria-hidden="true" /> Download CV (PDF)
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="grid gap-5 lg:col-span-6 lg:col-start-7" noValidate={false}>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm text-muted">Your name</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-muted">Your email</span>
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
            <span className="text-sm text-muted">Message</span>
            <textarea name="message" required minLength={10} rows={6} className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-3 font-medium text-signal-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {status.kind === "sending" ? "Sending…" : "Send message"}
            </button>
            <p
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
