# Omer Kamal · Portfolio

Personal website of Omer Kamal Mohammed Abdalrhman, IoT security researcher.
Live at https://omer123tt.github.io

Built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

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

## Replace images and the CV

- Portraits: `images/omer-studio.jpg` (hero) and `images/profile.jpg` (About).
  Keep the same file names, or change the paths in `profile.photo`.
- Certificate scans: put them in `images/certificates/` and set `image: "images/certificates/name.jpg"` on the certificate.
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
