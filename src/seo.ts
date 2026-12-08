/* Page titles, descriptions, link previews (Open Graph) and structured data.
   Used at build time to write each page's <head>, and in the browser to
   update the title when moving between pages. */
import { about, profile, projects, publication } from "./data/profile";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  og: string; // file name in /og/
  type?: "website" | "profile" | "article";
  jsonLd?: object;
  extraHead?: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const caseStudies = projects.filter((p) => p.featured && p.slug);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.title,
  url: `${profile.siteUrl}/`,
  image: `${profile.siteUrl}${profile.photo.hero}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "C.V. Raman Global University" },
  knowsAbout: ["Intrusion detection", "IoT security", "Machine learning for security", "GRC", "ISO 27001"],
  knowsLanguage: about.facts.find((f) => f.label === "Languages")?.value,
  sameAs: [profile.socials.linkedin, profile.socials.github],
};

function citationTags() {
  const t = [
    `<meta name="citation_title" content="${esc(publication.title)}" />`,
    ...publication.authors.map((a) => `<meta name="citation_author" content="${esc(a)}" />`),
    `<meta name="citation_publication_date" content="${publication.year}" />`,
    `<meta name="citation_conference_title" content="${esc(publication.venue)}" />`,
    `<meta name="citation_publisher" content="${esc(publication.publisher)}" />`,
  ];
  if (publication.doi) t.push(`<meta name="citation_doi" content="${esc(publication.doi)}" />`);
  return t.join("\n    ");
}

export function metaFor(rawPath: string): PageMeta {
  const path = rawPath.endsWith("/") ? rawPath : `${rawPath}/`;
  const cs = caseStudies.find((p) => path === `/research/${p.slug}/`);
  if (cs) {
    const isPaper = cs.id === publication.projectId;
    return {
      path,
      title: `${cs.title} · ${profile.name}`,
      description: `${cs.summary} ${cs.result ?? ""}`.trim(),
      og: `${cs.slug}.png`,
      type: "article",
      jsonLd: isPaper
        ? {
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            headline: publication.title,
            author: publication.authors.map((name) => ({ "@type": "Person", name })),
            datePublished: publication.year,
            publisher: { "@type": "Organization", name: publication.publisher },
            isPartOf: `${publication.series} (${publication.venue})`,
            ...(publication.doi ? { sameAs: `https://doi.org/${publication.doi}` } : {}),
          }
        : undefined,
      extraHead: isPaper ? citationTags() : undefined,
    };
  }
  if (path === "/cv/") {
    return {
      path,
      title: `CV · ${profile.fullName}`,
      description: `One-page CV of ${profile.fullName}, ${profile.titleInline}. ${profile.subtitle}.`,
      og: "cv.png",
    };
  }
  if (path === "/") {
    return {
      path,
      title: `${profile.name} · ${profile.title}`,
      description:
        "Omer Kamal builds lightweight intrusion detection for IoT networks. First-author Springer paper: 99.89% detection on UNSW Bot-IoT with 10 features. Open to a research Master's and cybersecurity roles.",
      og: "home.png",
      type: "profile",
      jsonLd: person,
    };
  }
  return {
    path,
    title: `Page not found · ${profile.name}`,
    description: "This page doesn't exist.",
    og: "home.png",
  };
}

export const allPaths = ["/", ...caseStudies.map((p) => `/research/${p.slug}/`), "/cv/"];

export function renderHead(m: PageMeta) {
  const url = `${profile.siteUrl}${m.path}`;
  const img = `${profile.siteUrl}/og/${m.og}`;
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${m.type ?? "website"}" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    m.jsonLd ? `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, "\\u003c")}</script>` : "",
    m.extraHead ?? "",
  ]
    .filter(Boolean)
    .join("\n    ");
}
