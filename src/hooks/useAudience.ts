import { useEffect, useState } from "react";
import type { Audience } from "../data/profile";

/** The reader a tailored link was made for (?for=research / ?for=gulf), set by index.html. */
export function useAudience(): Audience {
  const [a, setA] = useState<Audience>("default");
  useEffect(() => {
    const v = document.documentElement.getAttribute("data-audience");
    if (v === "research" || v === "gulf") setA(v);
  }, []);
  return a;
}
