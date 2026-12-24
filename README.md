# Portfolio — Nesma Mohamed Abdellatif

Personal portfolio, published with GitHub Pages:
**https://nesma-nassar.github.io/portfolio/**

## What is in this repository

- `index.html` — the published site. One self-contained file: CSS, JavaScript
  and fonts references are all inside it.
- `cv/` — the CV that the Download CV buttons serve. It is a placeholder until
  the real PDF replaces it; see `cv/README.md`.
- `site/` — the source the page is built from (React, TypeScript, Tailwind).

## Editing the text

Content lives in `site/data.ts`: profile and hero copy, about paragraphs,
skills, projects, activities, achievements, education, interests and contact
details. Layout and styling are in `site/App.tsx`, `site/index.css` and
`site/tailwind.config.js`.

## Rebuilding after an edit

```bash
cd site
npm install
npm run build
cp dist/index.html ../index.html
cp -r dist/cv/. ../cv/
```

Commit and push. Pages serves the new version within a minute or two.

## How deployment works

Settings → Pages is set to serve the `main` branch from the repository root, so
whatever is committed at the root is what visitors see. Nothing is built on
push; the built `index.html` is committed.

To build on every push instead, switch Settings → Pages → Source to
"GitHub Actions" and add a workflow that runs `npm ci && npm run build` in
`site/` and uploads `site/dist` as the Pages artifact.

## Placeholders

- `cv/` holds a stand-in CV. Replace it with the real PDF (same filename).
- The Achievements section lists four empty slots: bootcamp certificates,
  hackathon participation, workshops and training, academic achievements.
- The DNA Analysis project is marked Coming Soon with no repository link.
- No phone number, street address, GPA or graduation date appears anywhere, by
  design.
