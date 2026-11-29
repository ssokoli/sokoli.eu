> **November 2026 redesign.** The site uses a dark, streaming-style theme: `assets/css/style.css`, tile includes in `_includes/*-tile.html`, and a running timecode in `assets/js/site.js`. Data in `_data/` and images in `assets/visuals/` are copied from the content collection `ssokoli/sokoli.eu-content`, which is the master copy. Notes below about `show_subtitles` and `motion.js` describe the previous design and no longer apply.

# sokoli.eu

Personal research and professional website, built with **Jekyll** and **GitHub Pages**.

## Editing the site

- Pages such as `index.md`, `about.md`, `research.md` and `teaching.md` are Markdown.
- The top menu is in `_data/navigation.yml`.
- Publication, project, filmography and talk listings are in `_data/*.yml`.
- Journal posts are in `_posts/`. Use `featured: true` in a post's front matter to feature it on the Writing page.
- Short observations are imported into `_data/notes.json` and displayed on separate annual pages under `/notes/YYYY/`.
- The homepage boxes are controlled by `assets/css/style.css`.
- Optional black subtitle-style statements are stored as `sub:` in page front matter. To **show** them, change `show_subtitles: false` to `true` in `_config.yml`. They are **off by default**.
- Journal and annual Notes page filters are enhanced by `assets/js/archive.js` and do not need a server.
- Motion features (`assets/js/motion.js`, styles at the end of `assets/css/style.css`): a red progress bar at the top of every page and a timecode that counts up from the page's `cue` as you scroll (the end of the page = the cue plus an estimated reading time). A "Motion" button in the footer turns motion off; it is off by default for visitors whose system asks for reduced motion. Without JavaScript, pages are unchanged.
- The About page timeline is a subtitle file: edit `_data/career.yml` (one second = one year from 1995). The same data generates the downloadable `/career.srt`.
- Machine-readable information for search engines and AI tools, not visible on the pages:
  - `_includes/structured-data.html` adds schema.org JSON-LD (Person on every page, ProfilePage on the homepage and About page, publications on the Research page from `_data/publications.yml`). The role, affiliations and profile links are written into that file: update them there when they change on the About or Contact page.
  - `llms.txt` generates `/llms.txt`, a plain-text guide to the site. Page descriptions come from each page's `dek` and publications from `_data/publications.yml`; the summary paragraph is written in the file.

Any commit to `main` triggers a GitHub Pages rebuild automatically if Pages is configured.

## Local preview

If Jekyll is installed:

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

This site does not require paid hosting or a database.

## Portrait and talk videos

The homepage and About page share the optimised portrait `assets/portrait-stavroula.avif`. The source was provided by the site owner; the deployed image is 420 × 420 pixels and uses AVIF compression.

The Talks page shows the entries of `_data/talks.yml` and `_data/presentations.yml` in one list, newest first by `start:` (the first day of the event). Entries with `invited: true` get the red "Invited" label. Presentations with `coauthored: true` are listed at the end, under "Co-authored presentations"; the presentations with Zabalbeascoa stay in the main list. `_data/recordings.yml` adds a "More recordings" section below. The old `/presentations/` pages redirect to `/talks/`. To add another **confirmed** recording, add its YouTube video ID to the appropriate YAML item. Do not present conference videos featuring other speakers as the site owner's talks.

Each talk tile shows one picture, chosen in this order: `photo:` (a photo of the event), then `slide:` (the first slide of the presentation), then the YouTube thumbnail of `video:`. Without any of these, the tile shows the city.

Event photos on third-party sites are linked, not copied. Download and republish them only after confirming reuse permission.

## Languages

The site is in English (at `/`) and in Greek, Spanish, Catalan, German and Italian (at `/el/`, `/es/`, `/ca/`, `/de/`, `/it/`).

- All page texts, menu words and labels are in `_data/i18n/<language>.yml`. Edit the text there and commit; the page changes.
- The page bodies shared by all languages are in `_includes/pages/`.
- The small page files (`about.html`, `el/about.html`, …) are written by `python3 scripts/make_language_pages.py`. Run it only after changing a menu word or the first sentence of a page text (it is used as the search description).
- Journal posts, notes, publication and talk titles stay in the language they were written in.
