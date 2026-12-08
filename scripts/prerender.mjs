/* After `vite build`, write a ready-made HTML file for every page (fast first
   paint, readable by Google, Scholar and link previews), generate the Open Graph
   images, a 404 page and a sitemap. Run by `npm run build`. */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssr = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);
const { render, allPaths, metaFor, renderHead, caseStudies, profile } = ssr;

const template = readFileSync(resolve(dist, "index.html"), "utf8");

/* Preloads: the two fonts used above the fold, and each page's lazy chunks, so the
   browser fetches them with the main script instead of after it. */
const assets = readdirSync(resolve(dist, "assets"));
const fontFile = (prefix) => assets.find((f) => f.startsWith(prefix) && f.endsWith(".woff2"));
const fontPreloads = ["bricolage-grotesque-latin-wdth-normal-", "ibm-plex-sans-latin-400-normal-", "ibm-plex-sans-latin-500-normal-", "ibm-plex-sans-latin-600-normal-"]
  .map(fontFile)
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);
const manifestFile = resolve(dist, ".vite/manifest.json");
const manifest = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : {};
const routeSource = { "/": "src/pages/Home.tsx", "/404/": "src/pages/NotFound.tsx", "/research/iot-ids/": "src/pages/research/IotIds.tsx", "/research/dl-ids/": "src/pages/research/DlIds.tsx", "/cv/": "src/pages/CvPage.tsx" };
function chunksFor(key, seen = new Set()) {
  const c = manifest[key];
  if (!c || seen.has(key) || c.isEntry) return [];
  seen.add(key);
  return [c.file, ...(c.imports ?? []).flatMap((k) => chunksFor(k, seen))];
}
const preloads = (path) =>
  [...fontPreloads, ...[...new Set(chunksFor(routeSource[path]))].map((f) => `<link rel="modulepreload" href="/${f}" />`)].join("\n    ");

const page = async (path, extraHead = "") => {
  const html = await render(path);
  return template
    .replace(/<!--head-start-->[\s\S]*?<!--head-end-->/, `${renderHead(metaFor(path))}\n    ${preloads(path)}${extraHead}`)
    .replace("<!--app-html-->", () => html);
};

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

for (const path of allPaths) write(resolve(dist, `.${path}index.html`), await page(path));
write(resolve(dist, "404.html"), await page("/404/", '\n    <meta name="robots" content="noindex" />'));

write(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths
    .map((p) => `  <url><loc>${profile.siteUrl}${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
// The manifest was only needed above; do not publish it.
rmSync(resolve(dist, ".vite"), { recursive: true, force: true });
write(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${profile.siteUrl}/sitemap.xml\n`);

/* ---------- Open Graph images (1200 × 630) ---------- */
const font = (pkg, file) => readFileSync(resolve(root, "node_modules/@fontsource", pkg, "files", file));
const fonts = [
  { name: "Bricolage", data: font("bricolage-grotesque", "bricolage-grotesque-latin-600-normal.woff"), weight: 600 },
  { name: "Plex", data: font("ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"), weight: 400 },
  { name: "Plex", data: font("ibm-plex-sans", "ibm-plex-sans-latin-500-normal.woff"), weight: 500 },
  { name: "Mono", data: font("ibm-plex-mono", "ibm-plex-mono-latin-400-normal.woff"), weight: 400 },
];
const C = { bg: "#0c1626", surface: "#122036", line: "#24385a", text: "#e8edf4", muted: "#93a3bb", faint: "#5d7090", signal: "#f0b43c" };
const h = (type, style, ...children) => ({ type, props: { style: { display: "flex", ...style }, children: children.flat() } });
const photo = `data:image/jpeg;base64,${readFileSync(resolve(root, `.${profile.photo.hero}`)).toString("base64")}`;

// The site's motif: 10 lit feature bars among dim ones.
const bars = () =>
  h(
    "div",
    { alignItems: "flex-end", gap: 6, height: 44 },
    [8, 14, 22, 30, 18, 10, 26, 34, 12, 20, 28, 16, 38, 24, 9, 30, 14, 22, 36, 11].map((v, i) =>
      h("div", { width: 9, height: v + 6, borderRadius: 2, background: [1, 3, 6, 7, 10, 12, 15, 16, 18, 19].includes(i) ? C.signal : C.line }),
    ),
  );

function frame({ eyebrow, title, titleSize = 64, sub, right, stats }) {
  return h(
    "div",
    { width: 1200, height: 630, background: C.bg, fontFamily: "Plex", color: C.text },
    h(
    "div",
    { width: 1056, height: 502, margin: "64px 72px", flexDirection: "column", justifyContent: "space-between" },
    h(
      "div",
      { alignItems: "center", justifyContent: "space-between" },
      h("div", { alignItems: "center", gap: 14, fontFamily: "Mono", fontSize: 22, color: C.muted }, h("div", { width: 12, height: 12, borderRadius: 6, background: C.signal }), "omer123tt.github.io"),
      h("div", { fontFamily: "Mono", fontSize: 20, color: C.faint }, eyebrow ?? ""),
    ),
    h(
      "div",
      { alignItems: "center", justifyContent: "space-between", gap: 48 },
      h(
        "div",
        { flexDirection: "column", flex: 1 },
        h("div", { fontFamily: "Bricolage", fontWeight: 600, fontSize: titleSize, lineHeight: 1.02, letterSpacing: -1.5, flexWrap: "wrap" }, title),
        sub ? h("div", { marginTop: 24, fontSize: 28, color: C.muted, lineHeight: 1.35 }, sub) : [],
        stats
          ? h(
              "div",
              { marginTop: 34, gap: 48 },
              stats.map((s) =>
                h("div", { flexDirection: "column" }, h("div", { fontFamily: "Bricolage", fontWeight: 600, fontSize: 52, color: C.signal }, s.value), h("div", { fontSize: 20, color: C.muted }, s.label)),
              ),
            )
          : [],
      ),
      right ?? [],
    ),
    h("div", { alignItems: "flex-end", justifyContent: "space-between" }, h("div", { fontSize: 24, color: C.muted }, `${profile.name} · ${profile.title}`), bars()),
    ),
  );
}

const words = profile.headline.split(" ");
const last = words.pop();
const cards = {
  "home.png": frame({
    title: h(
      "div",
      { flexDirection: "column" },
      h("div", {}, words.slice(0, Math.ceil(words.length / 2)).join(" ")),
      h("div", {}, h("span", {}, `${words.slice(Math.ceil(words.length / 2)).join(" ")} `), h("span", { color: C.signal }, last)),
    ),
    titleSize: 84,
    sub: "Lightweight intrusion detection for IoT. First-author Springer paper (in press): 99.89% accuracy, 93.45% macro F1, only 10 features.",
    right: { type: "img", props: { src: photo, width: 230, height: 230, style: { borderRadius: 115, border: `4px solid ${C.line}`, objectFit: "cover", objectPosition: "top" } } },
  }),
  "cv.png": frame({ eyebrow: "One-page CV", title: profile.fullName, titleSize: 68, sub: `${profile.title}. ${profile.subtitle}.` }),
};
for (const p of caseStudies) {
  cards[`${p.slug}.png`] = frame({ eyebrow: `Case study · ${p.year}`, title: p.title, titleSize: p.title.length > 70 ? 50 : 60, stats: p.stats?.map((x) => ({ ...x, value: x.value.replace("→", "to") })) });
}

for (const [file, node] of Object.entries(cards)) {
  const svg = await satori(node, { width: 1200, height: 630, fonts });
  write(resolve(dist, "og", file), new Resvg(svg).render().asPng());
}

rmSync(resolve(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Pre-rendered ${allPaths.length} pages + 404, wrote ${Object.keys(cards).length} OG images, sitemap.xml and robots.txt.`);
