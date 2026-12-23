# Jisung Yoo · Applied research in 3D vision

[Portfolio](https://jisung3d.github.io/) · [Resume](assets/Jisung_Yoo_Resume_2026.pdf) · [Research CV](assets/Jisung_Yoo_CV_2026.pdf)

GitHub Pages serves this directory from `main`. The site uses static HTML and CSS with no frontend build step. The Flyover demo uses JavaScript.

## Editing the site

- Update the profile, projects, research, experience, publications and patents in `index.html`. Keep the existing section IDs and PDF paths stable for shared links.
- `assets/camera-paths.svg` is a schematic of a street-level capture path and a virtual aerial path. The share image is `assets/social-preview.png` at 1200 × 630, with its editable SVG alongside it. Keep the two diagrams in sync.
- The project disclosures contain official NAVER LABS videos and direct links to the original articles. The ten live examples point to NAVER Map. Paper illustrations come from the original portfolio and link to the corresponding papers.
- For local review, run `python3 -m http.server 8000` at the repository root and open [the preview](http://localhost:8000/). Check the narrow and desktop layouts, links and disclosures. Embedded videos require network access and a valid HTTP referrer.

## Tech Notes

Keep one featured article in `#tech-notes` on the homepage. Each new note gets a single dated row in `.note-archive ul`, newest first, with English and Korean links. Include the featured note in that list. The browser hides the disclosure until a second row exists and collapses the list by default.

To change the featured note, replace the content of the existing `.note-entry`, including its thumbnail, title and links. Keep existing note URLs stable. The English Flyover article lives at `/flyover/` and the Korean edition at `/flyover/ko/`. Both use the same stylesheet, demo script and images.

## Editing the documents

The PDFs are checked in. Edit the content and layout in [the Python source](tools/build_documents.py) on macOS with Helvetica Neue, Avenir Next and Menlo installed. Use a local virtual environment outside the repository.

```sh
python3 -m venv ../jisung-docs-env
../jisung-docs-env/bin/python -m pip install reportlab==4.4.10
../jisung-docs-env/bin/python tools/build_documents.py assets
```

Review the one-page resume and every page of the CV before committing. Verify that the employment titles, academic dates, publications and patent records agree with the site. Keep the NAVER LABS role consistent in the resume heading, appointments list, CV overview, website metadata and social preview.
