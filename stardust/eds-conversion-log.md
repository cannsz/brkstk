# EDS conversion log

## C0 foundation (replica rollout, 2026-12-15)

- **Owner publish decision:** every delivered page, the redirects sheet, and the chrome documents (nav, footer) go live on aem.live.
- **Decode tier per chrome block:** `header` template-slotted (prototype `.hdr` / `.promo` DOM rebuilt as empty slot containers; authored /nav nodes moved by section role); `footer` template-slotted (prototype `.ftr` regions; authored /footer nodes moved by section role). EW probe: nav 11/11, footer 25/25 editable, 0 dead, 0 duplicated, 0 exempt.
- **Fonts — LICENSING ALERT:** Birkentype (`fonts/birkentype-regular.woff2`) is a proprietary BIRKENSTOCK face, self-hosted for fidelity; the owner must confirm a web/embedding licence before go-live (`fonts/LICENSING.md`, banner in `styles/styles.css`). Geist (Light/Medium/SemiBold) is SIL OFL 1.1. Roboto files and faces removed. Metric fallbacks `geist-fallback` (Arial/Liberation Sans) and `birkentype-fallback` (Arial Narrow / Liberation Sans Narrow Bold) in `styles/styles.css`.
- **Martech:** source tags and consent (Usercentrics CMP, GTM-KVJPJ9LF) carried in `scripts/martech.js` via `martech-scaffold.mjs`, ALL disabled (no CMP, 0 routes enabled). Verified on the preview shell: only the preview host is requested.
- **Chrome media:** 48 files uploaded to DA `media/chrome` (flyout thumbnails, payment/shipping logos rasterised from the source sprite, flag). Decorative icons (logo, UI glyphs, category pictograms, social, seal, SSL) ship under `icons/`.
- **Restore-at-delivery:** promo line rotates every 5 s with prev/next (header.js), verified on the preview.
- **Nav metadata:** `/nav` and `/footer` carry `Robots | noindex`; `/foundation-shell` (gate shell) previewed only, not published.
- **Lint:** `npm run lint` (eslint + stylelint + lint:tokens) 0 errors. `stardust/` added to `.eslintignore` (captured third-party tag libraries and prototypes, not runtime). `no-descending-specificity` disabled per file in the chrome CSS and for the edit-mode CTA snippet in styles.css.

## C-archetype de (replica rollout, 2026-12-15)

- **Pages:** `/de` and `/index` (same content; `/` serves the index document). Content generated from the approved prototype `stardust/prototypes/de-proposed.html` (`stardust/.work/rollout/probes/gen-de-content.mjs`), 70 editorial images rehosted to DA `media/de` (`da-media-upload.mjs`), schema `stardust/eds-schema/de.json`.
- **Sections:** six, each with a section-metadata `Style` (bleed, rail, group, rail, insp, seo); the metadata block sits in its own trailing section (an empty section after the pipeline strips it, hidden by `main .section:empty`).
- **Decode tier per block:** `hero` template-slotted (variant `tall`; desktop | mobile picture, bare-URL media link exempt per EW5); `cards` reconstructive (one row per card, flattened cells segmented on pictures; variants `mcol`, `continued`; in-table head row); `product-rail` reconstructive (one row per product: picture | name, details, price | badge list; sale price `<del>` old, `<strong>` now, `<em>` saving; variant `spot` = image + product slider, card-as-link with EW6 unwrap); `seo-text` template-slotted (h1 + lead/more disclosure driven by the authored `#seo-more` / `#seo-less` links).
- **D1 justification (seo-text):** davids-model-lint flags it as a default-content candidate; kept as a block because it owns the read-more/show-less disclosure state and the centred 90 % box.
- **Products:** static snapshot (dynamic-features row 3); product links stay absolute to www.birkenstock.com (catalogue on the commerce platform). Newsletter flyin not delivered (row 6, undecided — kept dismissed). Promo-line rotation (5 s, prev/next) ships in the frozen header block.
- **Round-trip / EW:** whole page `block-roundtrip --ew` 0 structural 🔴, editable 228/230, 0 dead, 0 duplicated, 2 exempt (hero media links). qa-gate on the harness: only env FAILs (header/footer have no /nav in the harness; the harness omits tokens.css so the 1920 cap reads unapplied).
- **Lint:** eslint + stylelint clean on the four blocks; breakpoint-lint clean (mobile-first, 768).
- **Foundation request:** section styles queued in `stardust/rollout/foundation-requests.md`, shipped scoped in block CSS meanwhile.
