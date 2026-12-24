# Portfolio source

Source for the site published at https://nesma-nassar.github.io/portfolio/

React + TypeScript + Tailwind, bundled to one self-contained HTML file by
`vite-plugin-singlefile`, so the published site is a single `index.html` plus
the CV folder.

## Files

| File | What is in it |
| --- | --- |
| `data.ts` | All the text: profile, hero, about, skills, projects, activities, achievements, education, interests, contact. Edit this to change content. |
| `App.tsx` | The page itself: navigation, sections, project cards, contact form, icons. |
| `index.css` | Base styles, fonts, the small scroll-reveal animation. |
| `tailwind.config.js` | Colours (navy, cream, sand, line, ink, muted, mist), fonts, sizes. |
| `index.html` | Page head: title, description, Open Graph tags, Google Fonts. |
| `public/cv/` | The CV that the Download buttons serve. |

## Build

```bash
npm install
npm run build
```

Output: `dist/index.html` (everything inlined) and `dist/cv/`.

## Publish

GitHub Pages serves the `main` branch root, so the built file is committed
there:

```bash
cp dist/index.html ../index.html
cp -r dist/cv/. ../cv/
```

Commit and push, and Pages updates within a minute or two.

## Replacing the CV

`public/cv/Nesma-Mohamed-Abdellatif-CV.pdf` is a placeholder. Drop the real PDF
in with the same filename, rebuild, and copy `dist/cv/` over the repository's
`cv/` folder. Both Download CV buttons point at that path.

## Adding a project

Add an object to the `projects` array in `data.ts`. Fields: `id`, `index`,
`title`, `tagline`, `description`, optional `detail`, `stack`, `status`,
`links`, `monogram`, and optionally `featured` or `comingSoon`. A project
without a repository can pass `href: null` and a `note`, which renders as a
muted label instead of a link.
