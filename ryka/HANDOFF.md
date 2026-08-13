# Handoff notes

This is a working React + Vite portfolio matching the brief in `prompt.md`. It runs and
builds cleanly, but all project specifics, contact links, and screenshots are
placeholders — I don't have your real details, so I didn't invent any (no fabricated
metrics, awards, or press claims). Here's exactly what to replace before this goes live.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## 1. Contact info — `src/data/profile.js`

One file, four fields: `name`, `email`, `linkedin`, `github`, `location`. Used everywhere
(nav, footer, final CTA) — edit once.

## 2. Case studies — `src/data/projects.js`

Kalao, CT, and Meconium each have every bracketed `[Add ...]` field that needs real
content: hackathon name/year, your role, team, tools, the actual problem/who/why,
decisions and rationale, iteration steps, and outcome. This is the highest-value file to
fill in — it drives both the homepage cards and the full case study pages at
`/work/kalao`, `/work/ct`, `/work/meconium`.

- `media` block on Kalao (GMA News): confirm this actually happened, add the real
  outlet description and article/video URL, or delete the block (and it'll
  automatically disappear from the "Built beyond the classroom" section).
- `understanding.note` on each project: I wrote an honest placeholder explaining that
  formal research wasn't done in a hackathon window. Replace only if that's inaccurate,
  or if you did have real research/personas/insights to show.
- If you have a 4th strong case study (e.g. your thesis), duplicate one project object
  and add a matching route — no code changes needed beyond the data array.

## 3. Presentations — `src/data/presentations.js`

Titles, context, goals, and deck links for the "Ideas I've Communicated" section.

## 4. Credentials — `src/data/credentials.js`

Real years, awards, certifications — remove any row that doesn't apply rather than
leaving it blank.

## 5. Images

Every visual in the site (project screens, code editor, presentation slides) is an
abstract CSS/SVG stand-in on purpose — no stock photos, no fabricated screenshots. Once
you have real Figma exports, prototype captures, or presentation slides:

- Swap `<AppScreen variant="..." />` in `ProjectCard.jsx` / `CaseStudy.jsx` for real
  `<img>` elements (or keep `AppScreen` as a fallback where you don't have art yet).
- `MediaPlaceholder.jsx` is a ready-made dashed-border slot if you want to stage image
  drops before final assets arrive.

## 6. Copy you should sanity-check

- `SectionAbout.jsx` — the "About" blurb is a generic builder statement; make it sound
  like you.
- `Footer.jsx` — "Manila, PH" pulled from `profile.location`; update if wrong.
- Samsung-related copy in `SectionEngineer.jsx` sticks to generic, non-confidential
  language per the brief — review it against what you're actually allowed to say
  publicly about your role.

## 7. Not yet done — needs your input first

- A `favicon.svg` monogram exists but is a rough placeholder; swap once you have real
  branding.
- No analytics/SEO meta beyond the basics in `index.html` — add Open Graph tags once you
  have a hero image to share.
- I could not visually test this in a browser this session (no browser tool available) —
  `npm run build` succeeds and the dev server serves all routes correctly, but you should
  click through it yourself before treating it as final, especially the mobile nav and
  scroll-reveal animations.
