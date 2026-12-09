import { useEffect, useRef, useState } from "react";
import { setPageInert } from "../lib/inert";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { nav, profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import type { Theme } from "../hooks/useTheme";

const ids = nav.map((n) => n.id);
const noIds: string[] = [];

type Props = { theme: Theme; onToggleTheme: () => void; onOpenPalette: () => void };

export function Nav({ theme, onToggleTheme, onOpenPalette }: Props) {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const activeSection = useActiveSection(onHome ? ids : noIds);
  const active = onHome ? activeSection : "";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    // The menu covers the page: keep Tab inside the header while it is open.
    setPageInert(true, ["body > #root > header"]);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      setPageInert(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        onClick={(e) => {
          // Move focus without adding #main to the address and history.
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-signal focus:px-3 focus:py-1.5 focus:text-signal-ink"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <Link
                to={`/#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors hover:text-text ${
                  active === n.id ? "text-text" : "text-muted"
                }`}
              >
                {n.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-signal transition-transform duration-300 ${
                    active === n.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Search and jump, Ctrl K"
            aria-keyshortcuts="Control+K Meta+K"
            className="group inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-muted transition-colors hover:bg-raised hover:text-text"
          >
            <Search className="size-[18px]" aria-hidden="true" />
            <kbd className="hidden items-center gap-0.5 rounded-md border border-line px-1.5 py-0.5 font-mono text-xs text-faint group-hover:text-muted xl:inline-flex">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-text"
          >
            <ThemeIcon className="size-[18px]" />
          </button>
          {!pathname.startsWith("/cv") && (
            <a
              href={profile.cv}
              download
              className="ml-2 hidden rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-text sm:inline-block"
            >
              Download CV
            </a>
          )}
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full text-text transition-colors hover:bg-raised lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
          <div
            id="mobile-menu"
            className="fade-up h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6 lg:hidden"
          >
            <ul className="space-y-1">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link
                    to={`/#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-display text-3xl font-semibold tracking-tight ${
                      active === n.id ? "text-signal" : "text-text"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-6 text-muted">
              <a className="link flex min-h-11 items-center" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <Link className="link flex min-h-11 items-center" to="/cv/" onClick={() => setOpen(false)}>
                One-page CV
              </Link>
              <a className="link flex min-h-11 items-center" href={profile.cv} download>
                Download CV (PDF)
              </a>
            </div>
          </div>
      )}
    </header>
  );
}
