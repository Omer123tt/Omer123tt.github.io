import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router";
import { useTheme } from "./hooks/useTheme";
import { metaFor } from "./seo";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { BackToTop, ScrollProgress } from "./components/ScrollUI";

// The palette is only downloaded the first time someone opens it.
const CommandPalette = lazy(() => import("./components/CommandPalette"));
// The case studies carry 18 diagrams; keep them out of the home page bundle.
const IotIds = lazy(() => import("./pages/research/IotIds").then((m) => ({ default: m.IotIds })));
const DlIds = lazy(() => import("./pages/research/DlIds").then((m) => ({ default: m.DlIds })));
const Home = lazy(() => import("./pages/Home").then((m) => ({ default: m.Home })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));
const CvPage = lazy(() => import("./pages/CvPage").then((m) => ({ default: m.CvPage })));
const page = (el: React.ReactNode) => <Suspense fallback={<div className="min-h-screen" />}>{el}</Suspense>;

/* Where the reader was on each history entry, for Back and Forward. */
// Kept in sessionStorage too, so Back still works after a reload.
const STORE = "scroll-positions";
const positions = new Map<string, number>(
  (() => {
    try {
      return JSON.parse(sessionStorage.getItem(STORE) ?? "[]") as [string, number][];
    } catch {
      return [];
    }
  })(),
);
if (typeof window !== "undefined")
  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify([...positions].slice(-50)));
    } catch {
      /* storage unavailable */
    }
  });
// Entries the router did not create (first load, a hash typed in the address bar) all have
// the key "default": tell them apart by path and hash.
let firstRun = true;
const slot = (key: string, path: string, hash: string) => (key === "default" ? `default:${path}${hash}` : key);

/** Scroll to #section, to the saved position on Back/Forward, or to the top. Keep the title in sync.
 *  Sections below the fold are laid out lazily (content-visibility), lazy pages arrive late,
 *  and tailored links reorder the home page after load, so one scroll is not enough: the
 *  target is re-aligned each frame until it holds still, unless the reader scrolls first. */
function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const nav = useNavigationType();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const save = () => positions.set(slot(key, pathname, hash), window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key, pathname, hash]);

  // After moving to another page, start keyboard and screen-reader focus at the new content.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    document.title = metaFor(pathname).title;
    // A "default" entry with a hash is restored only when the browser itself reloaded or went
    // back to this page; a hash typed in the address bar or a fresh visit goes to its section.
    const navType = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
    const restorable = key !== "default" || !hash || (firstRun && (navType === "reload" || navType === "back_forward"));
    firstRun = false;
    const saved = nav === "POP" && restorable ? positions.get(slot(key, pathname, hash)) : undefined;
    const id = hash ? decodeURIComponent(hash.slice(1)) : "";
    if (!id && saved === undefined) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // Move keyboard and screen-reader focus to the section too, not only the scroll position.
    let focused = false;
    const focusTarget = () => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      focused = true;
    };
    let raf = 0;
    let still = 0;
    let lastY = -1;
    const start = performance.now();
    const stop = () => {
      cancelAnimationFrame(raf);
      for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.removeEventListener(ev, stop);
    };
    for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.addEventListener(ev, stop, { passive: true });
    const tick = () => {
      if (saved !== undefined) window.scrollTo({ top: saved, behavior: "instant" });
      else document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      if (!focused && id) focusTarget();
      // Not settled while the target cannot be reached yet (lazy page or section still loading).
      const reachable =
        saved !== undefined ? document.documentElement.scrollHeight - window.innerHeight >= saved - 1 : !!document.getElementById(id);
      still = reachable && Math.abs(window.scrollY - lastY) < 1 ? still + 1 : 0;
      lastY = window.scrollY;
      // Done once the position has held for 12 frames, or after 3 s at most.
      if (still < 12 && performance.now() - start < 3000) raf = requestAnimationFrame(tick);
      else stop();
    };
    tick();
    return stop;
  }, [pathname, hash, key, nav]);
  return null;
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const { pathname } = useLocation();
  const isCv = pathname.startsWith("/cv");

  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteLoaded(true);
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <RouteEffects />
      {!isCv && <ScrollProgress />}
      <Nav theme={theme} onToggleTheme={toggle} onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={page(<Home />)} />
          <Route path="/research/iot-ids" element={page(<IotIds />)} />
          <Route path="/research/dl-ids" element={page(<DlIds />)} />
          <Route path="/cv" element={page(<CvPage />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Routes>
      </main>
      <Footer />
      {!isCv && <BackToTop />}
      {paletteLoaded && (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToggleTheme={toggle} />
        </Suspense>
      )}
    </>
  );
}
