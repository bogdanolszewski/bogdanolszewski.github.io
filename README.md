# Bogdan Olszewski — Azure Data & BI Portfolio

Static, dependency-free portfolio site. No build step or third-party JavaScript is required.

## Run locally

From this folder, run:

```powershell
py -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765>.

If Python's launcher is unavailable, use any static file server that serves this directory.

## Project structure

- `index.html`, `styles.css`, and `script.js` contain the site.
- `music/` is the music section (currently an under-construction page). Add subpages as `music/<name>/index.html`; they share `styles.css` and `script.js`.
- `assets/images/` contains the profile photo and Deneb example image.
- `assets/illustrations/` contains the portfolio's SVG artwork.
- `assets/logos/` contains displayed technology logos; `assets/logos/source/` preserves unused original logo files.
- `assets/icons/` contains the site favicon.
- `reference/` contains the résumé PDF and its text extraction for private reference.
- `resume/` contains private, job-tailored résumé versions (HTML source and PDF). It is git-ignored; résumés are shared directly, not published on the site.

## Publishing

The site is published with GitHub Pages from the `main` branch of `bogdanolszewski/bogdanolszewski.github.io` at <https://bogdanolszewski.github.io/>. `.gitignore` excludes `reference/` and `resume/`. To export a résumé PDF, print its HTML source to PDF from Edge (headers and footers off).

## Before publishing

- Confirm the résumé-based career details, certification status, and public contact details are current.
- Replace generalized experience examples with approved public case studies and verifiable outcomes when available.
- Exclude the entire `reference/` folder from public deployments unless you intend to publish the résumé files. A subfolder is organizational only, not a privacy boundary.
