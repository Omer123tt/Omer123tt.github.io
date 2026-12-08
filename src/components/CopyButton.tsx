import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text, label, done = "Copied", className = "" }: { text: string; label: ReactNode; done?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the text is visible on the page to copy by hand */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-signal ${className}`}
    >
      {copied ? <Check className="size-4 text-signal" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
