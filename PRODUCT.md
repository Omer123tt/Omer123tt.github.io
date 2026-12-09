# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: Master's supervisors and admissions readers.** They are judging whether Omer can do research: is the method sound, are the results reported honestly, is the work his. They read the case studies closely and check numbers.
- **Secondary: cybersecurity and GRC recruiters, mainly in the Gulf.** They scan quickly for role fit: security skills, GRC and ISO 27001 knowledge, certificates, experience, and a CV they can forward.
- When the two pull in different directions, the home page favours supervisors by default (research first). The `?for=research` and `?for=gulf` links tailor the page for each audience.

## Product Purpose

The personal portfolio of Omer Kamal, IoT security researcher. It shows two connected research works on lightweight intrusion detection for IoT, and the security and GRC skills around them, so the visitor can judge fit and get in touch.

Success: the visitor emails Omer. Reading a case study and downloading the CV support that goal.

## Positioning

First author of a Springer paper (in press) on lightweight IoT intrusion detection, followed by a B.Tech project that extends it to a harder dataset. The site shows the method and the honest limits, not just headline numbers.

## Operating Context

- Static site on GitHub Pages (omer123tt.github.io), React + Vite, pre-rendered per route.
- Routes: home `/`, case studies `/research/iot-ids/` and `/research/dl-ids/`, a printable one-page CV `/cv/`, and a 404 page.
- Visitors arrive from email, LinkedIn, applications and Google Scholar-style links; many read on phones.

## Capabilities and Constraints

- Light and dark themes, a search and jump palette (Ctrl K), a printable CV, and interactive research diagrams.
- The contact form has no form service configured: it opens the visitor's email app.
- Performance target: Lighthouse 90+. Responsive from 360px.

## Brand Commitments

- Voice: precise, calm, credible, technical, never salesy.
- Name: Omer Kamal. Existing brand: navy and signal amber, Bricolage Grotesque and IBM Plex (user-confirmed, binding).

## Evidence on Hand

- `content/paper-case-study.md` and `content/dl-case-study.md`: the source of truth for every research number, name, date and claim.
- `src/data/profile.ts`: profile, experience, skills, certificates and links.
- `cv/Omer_Kamal_CV.pdf`: the designed CV.
- Absent, and must not be invented: testimonials, client logos, extra stats, skills or achievements not in the sources above. The paper's and report's own text and figures must not be copied.

## Product Principles

1. Accuracy over impression: every number traces to the source files, and the limits are shown next to the results.
2. Show the method, not just the score.
3. Respect the reader's time: a recruiter gets fit in seconds, a supervisor gets depth on demand.
4. Plain, specific language; no hype.

## Accessibility & Inclusion

WCAG AA in both themes, full keyboard use, and reduced motion respected.
