---
name: Omer Kamal — IoT security research portfolio
description: A lab notebook for lightweight IoT intrusion detection, in navy and signal amber.
colors:
  navy-night: "#0c1626"
  navy-surface: "#122036"
  navy-raised: "#182a45"
  navy-rule: "#24385a"
  navy-cell: "#1d3152"
  paper-text: "#e8edf4"
  slate-muted: "#93a3bb"
  slate-faint: "#8194b0"
  field-edge: "#64789a"
  signal-amber: "#f0b43c"
  signal-ink: "#1a1204"
  light-bg: "#f2f4f7"
  light-surface: "#ffffff"
  light-raised: "#e8ecf2"
  light-rule: "#d3dae5"
  light-text: "#0c1626"
  light-muted: "#4c5a72"
  light-faint: "#59657a"
  light-signal: "#8a5700"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 6.9rem)"
    fontWeight: 640
    lineHeight: 0.98
    letterSpacing: "-0.028em"
    fontVariation: '"wdth" 94'
  headline:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "IBM Plex Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  section-mobile: "80px"
  section: "112px"
  container: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-text}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
    height: "44px"
  input:
    backgroundColor: "{colors.navy-night}"
    textColor: "{colors.paper-text}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  panel:
    backgroundColor: "{colors.navy-night}"
    rounded: "{rounded.xl}"
    padding: "16px"
---

# Design System: Omer Kamal — IoT security research portfolio

## Overview

**Creative North Star: "The Lab Notebook"**

The site reads like a careful researcher's notebook: the method is on the page, every number sits next to the condition it was measured under, and the limits are written down beside the results. Calm, exact and technical. The navy field is quiet so that the one accent, signal amber, can mean something: a selected feature, a flagged flow, the result that matters.

Density is moderate: generous section spacing on the home page, tighter working density inside the research diagrams, where the figures behave like annotated working plots rather than illustrations. Type does most of the structural work. A condensed grotesque (Bricolage) carries headings; IBM Plex Sans carries reading; IBM Plex Mono is reserved for data, code and measured values.

Surfaces should be flat and ruled. Hairline rules and tonal steps (night → surface → raised) separate content; cards and shadows are the exception, kept for things that are genuinely objects (the live IDS demo, a modal). This is a confirmed direction; the incumbent build still has more cards and shadows than this rule allows.

**Key Characteristics:**
- Navy field, one amber accent with meaning, both themes at WCAG AA.
- Condensed display grotesque over a technical sans; mono only for data.
- Flat and ruled: hairlines and tonal layers before cards and shadows.
- Diagrams are working figures: real data, labelled, keyboard-reachable.
- Motion is rare and functional; all of it stops under reduced motion.

## Colors

A cold navy night with a single warm signal, inverted to cool paper and dark amber in the light theme.

### Primary
- **Signal Amber** (dark theme) / **Burnt Signal** (light theme): the one accent. Used for the primary action, selection and "kept/flagged" states in diagrams, focus rings, and text selection. In the light theme it darkens so text meets AA on paper.

### Neutral
- **Navy Night**: page background (dark theme).
- **Navy Surface** / **Navy Raised**: tonal steps for alternate sections, panels and hover/selected rows.
- **Navy Rule**: hairline borders and dividers.
- **Navy Cell**: unlit cells in data grids.
- **Paper Text**, **Slate Muted**, **Slate Faint**: three text levels: content, supporting copy, metadata.
- **Field Edge**: form-field outlines, kept at 3:1 against background and surface.
- Light theme mirrors each role: Cool Paper background, white surface, pale raised, light rule, navy text, slate muted and faint.

### Named Rules
**The Signal Means Something Rule.** Amber marks state or the single primary action: selected, kept, flagged, focused, "do this". It never decorates a word or a background for emphasis alone.

**The Two-Theme Rule.** Every colour pairing is checked in both themes. A new colour token needs a light and a dark value or it does not ship.

## Typography

**Display Font:** Bricolage Grotesque Variable (with Segoe UI, sans-serif), width axis at 94.
**Body Font:** IBM Plex Sans (with Segoe UI, system-ui).
**Label/Mono Font:** IBM Plex Mono (with ui-monospace).

**Character:** a slightly condensed, warm grotesque for voice, paired with an engineering sans for reading. Mono is the lab's instrument readout.

### Hierarchy
- **Display** (640, clamp(3rem → 6.9rem), 0.98): the home headline only; case-study titles use a smaller step (clamp(2.1rem → 4.3rem)).
- **Headline** (650, clamp(2rem → 3.25rem), 1.02): section titles.
- **Title** (600, ~1.5rem, 1.2): sub-sections, case-study step titles, panel titles.
- **Body** (400, 1.0625rem, 1.65): reading text, capped at 64ch.
- **Label** (400–500, 0.75–0.875rem): metadata, captions, diagram labels. Mono only when the label is data.

### Named Rules
**The Mono Is Data Rule.** IBM Plex Mono is for values, code, feature names and measurements. Never for decoration, eyebrows or headings.

## Layout

A 1240px container with 20px gutters on phones and 32px from 640px. Home sections use a 12-column split: the title in columns 1–5, the lead in 7–12, content below. Sections are separated by a hairline rule and 80px (phone) to 112px (desktop) of vertical space. Case studies use a single reading column with a sticky contents list on wide screens and a compact workflow strip under the nav while reading. Everything works from 360px; tap targets are 44px.

## Elevation & Depth

Depth comes from tonal layering, not shadow: night, surface, raised. The incumbent build uses two large soft shadows (the hero demo panel and the command palette); everything else is flat. Under the confirmed direction, shadows belong only to things that float above the page (dialogs, the palette).

### Named Rules
**The Flat-And-Ruled Rule.** If it does not float above the page, it gets no shadow. Separate with a hairline rule or a tonal step before reaching for a bordered card.

## Shapes

Pills (fully rounded) for buttons, chips and stage markers; 12px corners for inline panels and form fields; 16px for the few large containers. Hairline 1px borders throughout. A dashed rule ("packet trace") is the site's one decorative motif.

## Components

### Buttons
- **Shape:** pill (9999px), at least 44px tall.
- **Primary:** Signal Amber fill with Signal Ink text, 12px × 28px padding. One per view.
- **Hover / Focus:** a 2px lift on hover (no lift under reduced motion); a 2px amber focus ring at 3px offset.
- **Secondary:** transparent with a hairline border; border turns to text colour on hover.

### Chips
- **Style:** pill, hairline border, xs text; used for workflow stages and tags.
- **State:** the active stage has an amber border and text.

### Cards / Containers
- **Corner Style:** 12px (16px for large panels).
- **Background:** Navy Night or Navy Surface, a step off the section behind it.
- **Shadow Strategy:** none, except floating panels (see Elevation).
- **Border:** 1px Navy Rule.
- **Internal Padding:** 16px (phones 12px), 20–28px for large panels.

### Inputs / Fields
- **Style:** 1px Field Edge outline, page-background fill, 12px corners, 12px × 16px padding.
- **Focus:** the outline turns Signal Amber.
- **Error:** outline turns Signal Amber, `aria-invalid`, and the message is announced in a status line under the form.

### Navigation
- Fixed 64px bar, brand on the left, section links in Plex Sans 0.95rem, search (Ctrl K), theme toggle and a secondary CV button on the right. The active section is underlined. On phones it collapses to a full-screen menu with 60px rows.

### Research diagrams (signature)
Interactive working figures (consensus vote, Borda vote, metric panels, rebalancing bars). Data comes from the case-study sources and must stay exact. Lit cells are amber, unlit are Navy Cell, dropped items are hollow. Every diagram has a text alternative and keyboard-operable controls.

## Do's and Don'ts

### Do:
- **Do** keep amber to state and the single primary action (The Signal Means Something Rule).
- **Do** separate content with hairline rules and tonal steps before adding a card.
- **Do** use Plex Mono only for data, code and measurements.
- **Do** check every colour pair at AA in both themes.
- **Do** keep body text at 64ch and tap targets at 44px.

### Don't:
- **Don't** add shadows to anything that does not float above the page.
- **Don't** use mono, uppercase tracking or numbered markers as decoration.
- **Don't** add gradients, glows or glass effects; the dashed "packet trace" is the only decorative motif.
- **Don't** animate on scroll for its own sake; reduced motion must stop all movement.
