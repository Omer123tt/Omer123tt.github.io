import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-[1240px] content-center px-5 pt-16 sm:px-8">
      <p className="font-mono text-sm text-signal">404 · flow dropped</p>
      <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)] font-[640]">This page doesn't exist.</h1>
      <p className="measure mt-6 text-lg text-muted">
        The link may be old or mistyped. Press <kbd className="rounded border border-line px-1.5 font-mono text-sm">Ctrl K</kbd> to search
        the site, or go back to the start.
      </p>
      <Link to="/" className="mt-10 w-fit rounded-full bg-signal px-6 py-3 font-medium text-signal-ink">
        Back to the home page
      </Link>
    </section>
  );
}
