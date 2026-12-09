import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setShow(window.scrollY > 900);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        // The button hides at the top, so move focus to the page start first.
        document.getElementById("main")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
      id="back-to-top"
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-line bg-surface text-text shadow-lg transition-[opacity,translate,border-color] duration-300 hover:border-text max-sm:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2.5 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
