import { publication as p } from "./data/profile";

/* "Omer Kamal Mohammed Abdalrhman" → family name "Abdalrhman", given "Omer Kamal Mohammed". */
const split = (name: string) => {
  const parts = name.split(" ");
  return { family: parts.at(-1)!, given: parts.slice(0, -1) };
};

export function bibtex() {
  const authors = p.authors.map((a) => {
    const { family, given } = split(a);
    return `${family}, ${given.join(" ")}`;
  });
  const fields: [string, string][] = [
    ["title", `{${p.title}}`],
    ["author", authors.join(" and ")],
    ["booktitle", p.venue.replace("²", "$^2$")],
    ["series", p.series],
    ["publisher", p.publisher],
    ["year", p.year],
  ];
  if (p.pages) fields.push(["pages", p.pages.replace("-", "--")]);
  if (p.doi) fields.push(["doi", p.doi]);
  else fields.push(["note", p.status]);
  const w = Math.max(...fields.map(([k]) => k.length));
  return `@inproceedings{${p.bibKey},\n${fields.map(([k, v]) => `  ${k.padEnd(w)} = {${v}}`).join(",\n")}\n}`;
}

/** APA-style reference line. */
export function citation() {
  const names = p.authors.map((a) => {
    const { family, given } = split(a);
    return `${family}, ${given.map((g) => `${g[0]}.`).join(" ")}`;
  });
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names.at(-1)}` : names[0];
  const tail = p.doi ? `https://doi.org/${p.doi}` : `${p.status}.`;
  return `${list} (${p.year}). ${p.title}. In ${p.venue}, ${p.series}${p.pages ? ` (pp. ${p.pages})` : ""}. ${p.publisher}. ${tail}`;
}
