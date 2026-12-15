# stardust journal — birkenstock.com/de (replica, hands-off)

## Extract (Phase 1, bounded entry)

- Flow: replica — the design is kept (hands-off; no switch requested).
- `crawl.mjs --url https://www.birkenstock.com/de --max 1 --dynamics`, technique chrome (headless), no bot wall.
- First capture showed the Usercentrics consent banner stitched mid-page; recaptured with `--wait slow --consent-overlays` → clean (visionCheck: recaptured). A newsletter flyout ("Erhalte €10 Rabatt…") overlays the top-right on load: a modal, dismissed at gate time.
- Provenance: 1/1 live (playwright, HTTP 200, waitMode slow).
- Dynamics reach: 3 same-site data endpoints, hydrated page, no search form on the page.
- Capture gaps: 248 first-level targets uncaptured — by design (run scope is this one page).
- Style census at 1440 and 360 → `stardust/current/_computed-styles.json`.
- Bounded entry: no page typing, module detection or descriptive synthesis; page type `home` set by hand for the single archetype.

## Preserve direction (Phase 2, bounded-single)

- Bounded branch: no `current/design/` to promote; `design/` is synthesized after the Phase 3 CSS lift (provenance `bounded-single`). `stardust/direction.md` written (preserve mode).
- Inconsistency register: 1 entry, R-01 proprietary Birkentype face (deferred, licensing hand-off, no visual delta) — a pure replica.
- No `--target-breakpoints`: source breakpoints kept.
- Dynamics: detector → 20 findings; `dynamics-plan.mjs --martech` → contract. Usercentrics CMP added to the project `vendors.json` copy (loader.js, data-settings-id) and the captured settings id filled; GTM route + CMP disabled. Curated `stardust/dynamic-features.md` (19 rows, every row with a disposition; none decided-out) + plan.

## Recreate (Phase 3, archetype de / home)

- Bounded entry: `cap-probe --write-sizing` (container 1920px module cap, probe 2560), `source-spec capture` at 1440 + 360, chrome inventory per width.
- Assets harvested from the page's own responses (`stardust/replica/tools/harvest.mjs`), lazy rail images fetched; fonts self-hosted as served: Geist 400 (Light file)/500/600, Birkentype 700 (R-01 licence hand-off).
- Prototype `stardust/prototypes/de-proposed.html` rendered by `stardust/replica/tools/render-de.mjs` from the content model `stardust/replica/de-content.json` (verbatim strings from the captured DOM) + canon CSS `de-proposed.css` (measured values) + `de-proposed.js`.
- Content the page carries but does not show at rest (mega-menu flyouts, drawer, newsletter drawers and form steps, swatch price/badge variants, cookie notice) re-emitted cleanly (`tools/clean.mjs`: semantic tags + content attributes, source classes dropped).
- `source-spec compare`: 1440 exit 0; 360 one residual (hero-1 heading box 328 vs 322 px wide, text identical on one line).
- Bounded design/ synthesized (provenance bounded-single): `design-tokens from-css` → design/tokens, front matter, DESIGN.md/PRODUCT.md prose, context.json (page type home); `design-validate` exit 0.

## Source-fidelity gate (Phase 4)

- 1440: iter1 full (pixel 1.79% / content 415 🔴) → iter2 pixel PASS 0.30% aligned → iter3 full: aligned 0.23%, 4 × 1px steps (4px ≤ 8), Δh −2, content-diff 0/0, visual-diff 0, chrome-parity quiet, clipped 0; header crop 99.65%, footer 99.13%.
- 360: iter1 full (content 3 🔴, offsets 16px) → iter2 offsets 15px → iter3 full: aligned 0.43%, 3 × 1px steps, Δh −1, content-diff 0/0, chrome-parity quiet, clipped 0; header crop 99.46%, footer 98.68%.
- Sub-pixel offset steps were located between rounds with a local diagnostic against the frozen baseline (no live hit).
- iter3 exited 2 only because the header contract was not yet recorded → recorded (`stardust/chrome/header-contract.json`); both widths at the 3-round cap → `rounds.mjs decide accept-residual`.
- cap-probe --against: PASS at 2560 after capping sections at 1920px.
- Motion: observed on live (`motion/de.json`), implemented CTA/tile/menu hovers, flyout, back-to-top, promo rotation; header scroll classes dead (no visual morph). Pixel re-check after motion: 1440 0.24% / 4px, 360 0.47% / 3px.
- Approved hands-off.

## A-inventory — one archetype page plus the root index row (2026-12-15)

- `migrate.mjs render de --canon-css stardust/prototypes/de-proposed.css` (the replica canon lives in the prototype CSS; no stardust/canon/) → `stardust/migrated/de/index.html` (home; 97 assets, 8 sections); modules recorded: hero, product-rail, cards, seo-text. 457 internal links point at uncaptured pages (out of scope; E2 repoints them).
- `inventory.mjs --site-url https://www.birkenstock.com/de --state stardust/state.json` → 1 page, 1 template (`de`). DA coordinates filled in `rollout.json`: aemcoder / ed40dc10 / main, live host main--ed40dc10--aemcoder.aem.live.
- Source root `https://www.birkenstock.com/` answers 302 (geo redirect to the US store). Owner decision: the site root resolves to the de page → coverage row `index` (`/index`, template de, origin root) added with `update-coverage.mjs --new`; /de stays the page's own path (delivery of both in the archetype unit / Phase D).

## B-block — four module blocks, converted once on de (2026-12-15)

- `blocks.mjs` → 4 distinct module blocks (hero, product-rail, cards, seo-text), 0 chrome rows (header/footer are the C0 foundation's).
- `plan.mjs` → representative-first: `de` converts all four; `index` (root) reuses them (same document content).
- Existing boilerplate blocks `hero`, `cards` will be rewritten for the replica look in the archetype unit (template-slotted hero; reconstructive cards/rail).

## B2-dynamic — curated table holds against fresh evidence (2026-12-15)

- `dynamics-detect.mjs --urls https://www.birkenstock.com/de --reach stardust/current` (fresh, chrome tier) → 20 findings, same set as the Phase-2 capture.
- `dynamics-plan.mjs --target-origin https://main--ed40dc10--aemcoder.aem.live --migrated stardust/migrated --martech --chrome` → 22 draft rows; the two extra (`chrome-drawer`, `chrome-search`) are the header contract's control families, already rows 1–2 of `stardust/dynamic-features.md`; both first-party APIs host-bound (404 on target) = rows 7–8 static-snapshot. No new rows; the 19 curated rows and their dispositions stand. Draft refreshed in `stardust/dynamics/`.
- Listings contract: none (one page, no index-backed blocks). Martech rows 12–18 stay embed-passthrough, all disabled (owner decision; martech-scaffold ships in C0).

## C-deliver — unit foundation (C0) delivered, gated and frozen (2026-12-15)

- Foundation subagent authored + deployed: lifted :root → `design/tokens` + `styles/tokens.css` (`design-tokens.mjs check` 0, `design-validate` 0), base `styles/styles.css`, fonts self-hosted (Geist OFL; Birkentype proprietary → `fonts/LICENSING.md` licensing alert), favicon, `head.html`, `scripts/martech.js` via `martech-scaffold.mjs` (all tags/consent off), template-slotted `header` / `footer` blocks (EW probe 11/11, 25/25 editable), `/nav` + `/footer` in DA (Robots noindex) PUT → preview → published live; gate shell `/foundation-shell` preview only. Contracts `design/components/{header,footer}.json`. Lint 0.
- Published-origin chrome gate on the shell (preview host) vs frozen live baselines, 3 rounds: crop-compare round 1 footer 360 96.67% FAIL (+4px accordion drift) → round 2/3 header 99.60 / 98.98, footer 99.40 / 98.60 PASS; chrome-parity 44/46 deltas → 0 (EW7 tag swaps + icon technique recorded in `stardust/replica/accepted.json`); header contract (chrome-compare) 11 → 4 → 2 errors at the 3-round cap: drawer/sub/search motion, close paths, focus return, drawer 390×797 fixed; the sub-trigger aria-expanded fixed after the cap (d963706, headless-verified); search open-state crop 51.6% is the empty shell behind the overlay → re-gate on the archetype page. Pixel n/a on a chrome-only shell (archetype unit).
- `foundation-freeze.mjs freeze` → 19 files; `check` exit 0. Owner publish decision recorded once in `stardust/eds-conversion-log.md`.

## C-deliver — unit archetype de delivered and gated on the preview URL (2026-12-15)

- Cluster subagent converted hero, cards (template-slotted/reconstructive), product-rail, seo-text; /de and /index PUT → preview → published; lint, davids-model-lint, delivery-lint, block-roundtrip --ew (228/230 editable) clean; freeze check 0; design-validate 0.
- gate-all on main--ed40dc10--aemcoder.aem.page: 1440 PASS 0.93% (aligned 0.22%, Δh −2), 360 PASS 1.47% (aligned 0.46%, Δh −1); clipped 0, content 0/0; crop hdr 99.60/98.98 ftr 99.22/98.66; chrome parity 0. Code pushed as 35bafda for the preview host.
- index (root) has no source URL in coverage so gate-all skips it; stitched / vs /de origin reproduces the de numbers. Two foundation requests queued for C-final (section styles to styles.css; search open-state panel 97.75%).

## C-final — published-origin table on aem.live (2026-12-15)

- Foundation requests decided once (section styles kept scoped in block CSS; search open-state panel 97.75% accepted — undelivered newsletter tab + chat bubble); no frozen file changed; `foundation-freeze.mjs freeze --from` 19 files.
- gate-all on main--ed40dc10--aemcoder.aem.live (build side recaptured): 1440 1/1 PASS de 0.93% (aligned 0.22%, Δh −2); 360 1/1 PASS de 1.47% (aligned 0.46%, Δh −1). Wide 2560 report: de 13.86% Δh 37 (advisory).
- `update-coverage.mjs --gate` both widths: de deployed, gate pass. index has no source URL, so the table skips it; root stitch reproduces the de numbers.

## Handoff close — D-site to I-dashboard (2026-12-15)

- D-site: served sitemap 2 = assembled 2; `/de/` → `/de` redirects sheet published; `/` 200 (index document). D2: parity 20/20 after E2; martech gate silent (all parts off). E: verify 2/2 on aem.live; promo line rotates live. E2: 349 out-of-scope nav/footer hrefs repointed to www.birkenstock.com, 0 internal 404. F: health 83, P1 0. G: 3 manual P2 (JSON-LD payload, root-alias title). H: stardust/rollout/report.md. I: dashboard. done-check: complete.
