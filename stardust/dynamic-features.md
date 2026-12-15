# Dynamic features — birkenstock.com/de

<!-- curated by stardust:replica Phase 2 from stardust/dynamics/dynamic-features.generated-plan.md (20 rows) · hands-off -->
<!-- B2 re-verified 2026-12-15 (rollout): fresh dynamics-detect on /de = same 20 findings; dynamics-plan --target-origin main--ed40dc10--aemcoder.aem.live --migrated --chrome → 22 rows: +chrome-drawer / +chrome-search are covered by rows 1 and 2 (header contract); host-bound 2/2 (ConsentTracking, Wishlist → rows 7, 8 static-snapshot); no new feature rows. -->

## Listings contract

none — the run delivers one page (the home page); no listing blocks read an index.

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | m-modal-trigger-aria-haspopup-chrome-only-div-content-div-fo | header mega-menu, mobile nav drawer, search overlay (aria-haspopup ×40) | M | 1/1 | rebuild-native | runtime | self | done | chrome-interaction | none (the header contract is the spec) | Show navigation · Suche |
| 2 | s-site-search-form-de-suche | site search form → /de/suche/?q= | S | 1/1 | rebuild-native | widget | self | interim | search-index-backed | interim: the box submits to the source search results (https://www.birkenstock.com/de/suche/); the corpus is the commerce catalogue, which does not move — owner: where search lives | search:q |
| 3 | cr-client-framework-vue + product rails | product recommendation rails ("Nur für dich ausgewählt", "Member Exclusives", "Unsere Bestseller"), Vue-hydrated | CR | 1/1 | static-snapshot | content | self | done | settled-dom-snapshot | reason: catalogue/recommendations stay on the commerce platform; unfreeze when a product feed is offered on the new host | Vue hydration; cquotient (Einstein) hosts |
| 4 | a-cms-app-settings-object-datalayer | dataLayer settings object | A | 1/1 | static-snapshot | content | self | scaffolded-awaiting-owner | read-settings | carried by the martech contract (GTM boot); no page copy | dataLayer |
| 5 | f-form-subscribe-form (footer, 2 fields) | newsletter sign-up (footer) | F | 1/1 | rebuild-native | block | needs-backend | scaffolded-awaiting-owner | forms | UI rebuilt; submission held with an explicit "no backend connected" state until the owner names the endpoint (source: SFCC Newsletter-Subscribe + Friendly Captcha) | email, agreeToPrivacy |
| 6 | f-form-subscribe-form (flyout, 4 fields) | newsletter flyout "Erhalte €10 Rabatt" | F | 1/1 | static-snapshot | runtime | needs-backend | scaffolded-awaiting-owner | forms | undecided — revisit at rollout (load-time flyout; the footer form carries the sign-up) | email, firstName, lastName, agreeToPrivacy |
| 7 | a-first-party-api … ConsentTracking-SetConsent | SFCC consent tracking POST | A | 1/1 | static-snapshot | — | needs-business-decision | scaffolded-awaiting-owner | off-origin-data | undecided — revisit at rollout (host-bound: 404 on target) | POST → 200 on source |
| 8 | a-first-party-api … Wishlist-GetItems | wishlist state (product hearts) | A | 1/1 | static-snapshot | — | needs-backend | scaffolded-awaiting-owner | off-origin-data | undecided — revisit at rollout (host-bound: 404 on target; hearts link to the source wishlist) | GET → 200 on source |
| 9 | x-sign-in-account-links | sign-in / account / register links | X | 1/1 | static-snapshot | content | needs-backend | scaffolded-awaiting-owner | — | undecided — revisit at rollout: links keep pointing at the source origin; not decided-out (needs an owner statement) | /de/login/ |
| 10 | x-commerce-signals-cart-true-prices-1 | cart, prices | X | 1/1 | static-snapshot | content | needs-backend | scaffolded-awaiting-owner | — | undecided — revisit at rollout: prices shown as captured; cart links to the source origin | cart, prices |
| 11 | i18n-locale-variants (57) | country/language selector | I18N | 1/1 | static-snapshot | content | needs-business-decision | scaffolded-awaiting-owner | locale-tree | undecided — revisit at rollout: run scope is /de only; other locales link to the source | 57 hreflang variants |
| 12 | t-consent-usercentrics | Usercentrics CMP | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | martech contract `consent.cmp` (settings id captured), disabled — owner enables | web.cmp.usercentrics.eu |
| 13 | t-tag-manager-google-tag-manager | Google Tag Manager GTM-KVJPJ9LF | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | martech route, disabled — owner enables | googletagmanager.com |
| 14 | a-experimentation-a-b-personalisation | Optimizely | A | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | which experiments move — carried in martech `otherTags`, off | cdn.optimizely.com |
| 15 | t-social-proof-reviews-widget | Yotpo reviews | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | off; owner decides | yotpo.com |
| 16 | t-unknown … cdn/e.cquotient.com | Salesforce Einstein (cquotient) recommendations beacons | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | off; tied to row 3 | cquotient.com |
| 17 | t-unknown … js.monitor.azure.com | Azure Application Insights | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | off; owner decides | js.monitor.azure.com |
| 18 | a-unknown … chatbot-hybrid.bsicrm.arvato-scm.net | customer-service chatbot (arvato BSI) | A | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | inspect | off; owner decides | chatbot-hybrid.bsicrm.arvato-scm.net |
| 19 | v-iframe-without-src-runtime-injected-embed | runtime-injected iframe (tag/beacon) | V | 1/1 | static-snapshot | — | needs-human-capture | scaffolded-awaiting-owner | embed-passthrough | undecided — revisit at rollout (no visible surface in the capture) | iframe in main |

## Decision batch

One message to the owner:
- **Tags & consent** (rows 12–18): everything is carried over switched off in `stardust/martech-contract.json`; turn on the CMP and each route (`stardust/martech-handoff.md`).
- **Commerce backend** (rows 7–10): cart, account, wishlist and prices stay on the commerce platform; links go to www.birkenstock.com. Confirm or name the new-host backend.
- **Search** (row 2): the box submits to the source search results; confirm where search lives.
- **Newsletter** (rows 5–6): name the production endpoint (and captcha) for sign-ups.
- **Locales** (row 11): scope of other country trees.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none: a hands-off run decides nothing out | — |
