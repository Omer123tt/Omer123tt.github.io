import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

/* The inline script in index.html sets the theme class before first paint.
   This hook starts as "dark" (what the pre-rendered HTML assumes) and reads
   the real value after hydration, so server and browser markup match. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.classList.contains("light") ? "dark" : "light";
    document.documentElement.classList.toggle("light", next === "light");
    // Both theme-color tags (one per OS scheme) follow the theme picked here.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", next === "light" ? "#F2F4F7" : "#0C1626"));
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still works for this visit */
    }
    setTheme(next);
  }, []);

  return { theme, toggle };
}
