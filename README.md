# Omer Kamal · Portfolio

Personal website of Omer Kamal Mohammed Abdalrhman, IoT security researcher.
Live at https://omer123tt.github.io

Built with React, TypeScript, Vite, Tailwind CSS v4, React Router and Lucide icons. Pages are pre-rendered at build time.

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install      # first time only
npm run dev      # opens a local preview at http://localhost:5173
npm run build    # type-checks and builds the site into dist/
npm run preview  # serves the built site to check it
```

## Edit your information

Almost everything lives in **`src/data/profile.ts`**:

| What | Where in `profile.ts` |
| --- | --- |
| Name, title, intro, email, social links | `profile` |
| About text, philosophy line, quick facts | `about` |
| Skills (and where you used each one) | `skills` |
| Experience, education, volunteering | `timeline` (newest first) |
| Projects (add `repo` / `live` links when you have them) | `projects` |
| Certificates (add `image` or `url` to show a preview/verify link) | `certificates` |
| Achievements and "How I can help" | `achievements`, `services` |

### Things only you can fill in (all in `profile.ts`)

| What | Where | What happens |
| --- | --- | --- |
| Paper abstract, pages, DOI | `publication.abstract`, `.pages`, `.doi` | Shown on the paper page; the DOI adds a "Read on Springer" button and goes into the BibTeX |

## Pages

- `/` — home. The hero shows a **simulation** of a lightweight IDS (synthetic traffic, clearly labelled).
- `/research/iot-ids/` — the Springer paper, step by step, with a custom diagram for every step
  and the publication block (Copy BibTeX).
- `/research/dl-ids/` — the B.Tech deep learning project, built the same way.

The text and every number on these two pages come from `content/paper-case-study.md` and
`content/dl-case-study.md`; the numbers live in `src/data/studies.ts` and the diagrams in
`src/diagrams/`. To change a number, change it in the content file and in `studies.ts`.
- `/cv/` — a one-page CV built from `profile.ts`, with a QR code. "Print or save as PDF" gives a clean A4 page.

## Tailored links

Send a link made for the reader:

- `https://omer123tt.github.io/?for=research` — admissions committees: leads with the research.
- `https://omer123tt.github.io/?for=gulf` — employers: leads with GRC and security skills.

The status line, the main button and the order of sections change. Edit them in `audiences` in `profile.ts`.

## Shortcuts

Press **Ctrl+K** (⌘K on a Mac) to search the site. Type **>** in the search box for a small terminal (`help`).

## Build

`npm run build` type-checks, builds, then runs `scripts/prerender.mjs`, which writes a ready-made HTML file
for every page (fast first paint, readable by Google and Scholar), the link-preview images in `dist/og/`,
a `404.html` and a `sitemap.xml`. New case studies get all of this automatically.

## Replace images and the CV

- Portraits: `images/omer-avatar.webp` (hero, 96 px), `images/profile.webp` (About) and `images/omer-studio.jpg` (link previews and structured data). The WebP files are made from the JPEGs; remake them if you change a photo.
  Keep the same file names, or change the paths in `profile.photo`.
- Certificate scans: put them in `images/certificates/` and set `image: "/images/certificates/name.jpg"` on the certificate.
- CV: replace `cv/Omer_Kamal_CV.pdf` (same name).

## Contact form

Until a key is added, the form opens the visitor's email app with the message filled in.
To receive messages directly: create a free access key at https://web3forms.com with omekmhd@gmail.com,
then paste it into `web3formsKey` in `src/data/profile.ts`.

## Publish

**GitHub Pages (this repo).** One-time: on GitHub open *Settings → Pages* and set *Source* to **GitHub Actions**.
After that, every push to `main` builds and publishes the site automatically:

```bash
git add .
git commit -m "Update site"
git push
```

Progress shows in the *Actions* tab; the site updates a minute or two after it turns green.

**Vercel (alternative).** Import the repo at https://vercel.com/new. Vercel detects Vite; keep the defaults
(build `npm run build`, output `dist`) and deploy.
