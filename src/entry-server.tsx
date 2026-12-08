/* Build-time renderer: turns each route into static HTML (see scripts/prerender.mjs). */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router";
import App from "./App";

export { allPaths, metaFor, renderHead, caseStudies } from "./seo";
export { profile, publication } from "./data/profile";

const tree = (url: string) => (
  <StrictMode>
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  </StrictMode>
);

/** The first pass waits for the lazy case-study pages to load; the second writes
 *  the whole page inline, so it reads fully without JavaScript. */
export async function render(url: string) {
  await prerender(tree(url));
  return renderToString(tree(url));
}
