# CV placeholder

`Nesma-Mohamed-Abdellatif-CV.pdf` in this folder is a placeholder, not the real
CV. Both Download CV buttons on the site point at this path.

To replace it:

1. Put the real PDF in `site/public/cv/` using the same filename.
2. Rebuild: `cd site && npm install && npm run build`.
3. Copy it over this folder: `cp site/dist/cv/. cv/`.
4. Commit and push.

Replacing the file here directly also works and takes effect immediately, but
the next rebuild will overwrite it, so keep `site/public/cv/` in step.
