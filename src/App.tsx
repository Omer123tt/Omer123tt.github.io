import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { useTheme } from "./hooks/useTheme";
import { metaFor } from "./seo";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { BackToTop, ScrollProgress } from "./components/ScrollUI";
import { Home } from "./pages/Home";
import { CvPage } from "./pages/CvPage";
import { NotFound } from "./pages/NotFound";

// The palette is only downloaded the first time someone opens it.
const CommandPalette = lazy(() => import("./components/CommandPalette"));
// The case studies carry 18 diagrams; keep them out of the home page bundle.
const IotIds = lazy(() => import("./pages/research/IotIds").then((m) => ({ default: m.IotIds })));
const DlIds = lazy(() => import("./pages/research/DlIds").then((m) => ({ default: m.DlIds })));
const page = (el: React.ReactNode) => <Suspense fallback={<div className="min-h-screen" />}>{el}</Suspense>;

/** Scroll to the top on a new page, or to #section when the link has one. Keep the title in sync. */
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = metaFor(pathname).title;
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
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
          <Route path="/" element={<Home />} />
          <Route path="/research/iot-ids" element={page(<IotIds />)} />
          <Route path="/research/dl-ids" element={page(<DlIds />)} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="*" element={<NotFound />} />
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
