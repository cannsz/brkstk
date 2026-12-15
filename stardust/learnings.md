
## 2026-12-15 — birkenstock.com/de (replica, one page)
- A root `index` coverage row inherits `/index` as its path; EDS serves that document at `/` and `/index` 404s on aem.live, so done-check flags it — set the row's path to `/` (and its sourceUrl) when the root is an alias of a captured page.
- A captured folder-index page (`de/index.html`) delivered as a leaf (`/de`) is probed by verify at `/de/`; a `/de/ → /de` redirects-sheet row fixes both the probe and the source's trailing-slash URL.
- gate-all `--skip-existing` after the cluster unit reuses the preview-host capture; the C-final table needs `--eds-host <live host> --recapture-eds` to gate the live host.
- Nav/footer documents carried root-relative hrefs to uncaptured pages (349); localize-links leaves them, so a one-page scope needs an explicit repoint to the source origin.
