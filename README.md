# Md Mhamud Hussen Sifat — Academic website

A static responsive portfolio. No build tools, external fonts, or backend required.

## Publish on GitHub Pages
1. Sign in to https://github.com and create a public repository named `YOUR_USERNAME.github.io` (replace YOUR_USERNAME with your actual GitHub username).
2. Extract the ZIP. Upload its contents, including the `assets` folder, directly into the repository root. `index.html` must be at the root, not inside another folder.
3. Commit the files to `main`. In Settings → Pages choose Deploy from a branch, then main and / (root); save.
4. Check the Pages settings for the deployed address (usually https://YOUR_USERNAME.github.io/).

Official instructions: https://docs.github.com/en/pages/quickstart

## Edit
- `index.html`: website text, professional profile links, publications and research sections.
- `style.css`: colour palette, typography and layout.
- `site.js`: theme, navigation and publication search/filter.
- `assets/CV_F.pdf`: supplied final CV; replace this PDF for future CV changes. Its internal Portfolio link still points to the existing Google Sites page; revise the original CV and export a new PDF after the new URL is confirmed.

The supplied CV is unchanged. The Google Scholar and email links match its annotations. LinkedIn and other scholarly profiles and selected publications are retained from the previous website package. Review the publication list and all external links before publishing. Illustrations are conceptual, not actual experimental data.

## Preview locally
Open index.html or run `python -m http.server 8000` from this directory and visit http://localhost:8000/.
