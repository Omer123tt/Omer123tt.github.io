/* Page titles, descriptions, link previews (Open Graph) and structured data.
   Used at build time to write each page's <head>, and in the browser to
   update the title when moving between pages. */
import { about, profile, projects, publication } from "./data/profile";

export type PageMeta = {
  path: string;
  /** Pages that are not real URLs (the 404) get no canonical or og:url. */
  noCanonical?: boolean;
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
  knowsLanguage: (about.facts.find((f) => f.label === "Languages")?.value ?? "").split(", ").map((l) => l.replace(/ \(.*\)$/, "")),
  sameAs: [profile.socials.linkedin, profile.socials.github],
};

function citationTags() {
  const t = [
    `<meta name="citation_title" content="${esc(publication.title)}" />`,
    ...publication.authors.map((a) => `<meta name="citation_author" content="${esc(a)}" />`),
    `<meta name="citation_conference_title" content="${esc(publication.venue)}" />`,
    `<meta name="citation_publisher" content="${esc(publication.publisher)}" />`,
  ];
  // Dates and DOI only once the paper is out; until then it is in press.
  if (publication.doi) t.push(`<meta name="citation_publication_date" content="${publication.year}" />`, `<meta name="citation_doi" content="${esc(publication.doi)}" />`);
  return t.join("\n    ");
}

/* Search results cut titles at about 60 characters and descriptions at about 155. */
const studySeo: Record<string, { title: string; description: string }> = {
  "iot-ids": {
    title: "Lightweight IoT Intrusion Detection Paper",
    description: "Case study: Logistic Regression on 10 Bot-IoT features chosen by RF, ACO and GWO consensus. 99.89% accuracy, 93.45% macro F1, 0.087 ms per 1,000 flows.",
  },
  "dl-ids": {
    title: "Lightweight Deep Learning IDS on CICIoT2023",
    description: "Case study: five selectors vote 39 features down to 15; a compact 1D-CNN classifies 34 IoT traffic classes. 90.72% accuracy, 41.44% macro F1.",
  },
};

export function metaFor(rawPath: string): PageMeta {
  const path = rawPath.endsWith("/") ? rawPath : `${rawPath}/`;
  const cs = caseStudies.find((p) => path === `/research/${p.slug}/`);
  if (cs) {
    const isPaper = cs.id === publication.projectId;
    return {
      path,
      title: `${studySeo[cs.slug!]?.title ?? cs.title} · ${profile.name}`,
      description: studySeo[cs.slug!]?.description ?? cs.summary,
      og: `${cs.slug}.png`,
      type: "article",
      jsonLd: isPaper
        ? {
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            headline: publication.title,
            url: `${profile.siteUrl}${path}`,
            image: `${profile.siteUrl}/og/${cs.slug}.png`,
            author: publication.authors.map((name, i) =>
              i === 0 ? { "@type": "Person", name, url: `${profile.siteUrl}/`, sameAs: [profile.socials.linkedin, profile.socials.github] } : { "@type": "Person", name },
            ),
            ...(publication.doi ? { datePublished: publication.year } : { creativeWorkStatus: publication.status }),
            publisher: { "@type": "Organization", name: publication.publisher },
            isPartOf: { "@type": "Book", name: `${publication.series} (${publication.venue})`, publisher: publication.publisher },
            ...(publication.doi ? { sameAs: `https://doi.org/${publication.doi}` } : {}),
          }
        : {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: cs.title,
            description: cs.summary,
            url: `${profile.siteUrl}${path}`,
            image: `${profile.siteUrl}/og/${cs.slug}.png`,
            author: [
              { "@type": "Person", name: profile.name, url: `${profile.siteUrl}/` },
              { "@type": "Person", name: "Abubakar Yusuf" },
            ],
            contributor: { "@type": "Person", name: "Dr. Raj Vikram", description: "Supervisor" },
          },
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
        "Omer Kamal builds lightweight IoT intrusion detection. First-author Springer paper (in press): 99.89% accuracy and 93.45% macro F1 with only 10 features.",
      og: "home.png",
      type: "profile",
      jsonLd: person,
    };
  }
  return {
    path,
    noCanonical: true,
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
    m.noCanonical ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${m.type ?? "website"}" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.noCanonical ? "" : `<meta property="og:url" content="${url}" />`,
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
