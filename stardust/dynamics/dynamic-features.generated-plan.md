<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-15T11:11:06.164Z · input stardust/.work/dynamics/fresh/_dynamics.json (1 pages, 22 findings) · target probe https://main--ed40dc10--aemcoder.aem.live · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-experimentation-a-b-personalisation | A | experimentation: A/B / personalisation | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which experiments move to the new host |  |
| 2 | a-unknown-third-party-host-chatbot-hybrid-bsicrm-arvato-scm- | A | unknown third-party host chatbot-hybrid.bsicrm.arvato-scm.net | 1/1 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-first-party-api-post-on-demandware-store-sites-eu-site-de- | A | first-party API POST /on/demandware.store/Sites-EU-Site/de_DE/ConsentTracking-SetConsent | 1/1 (reach 1/1) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 4 | a-first-party-api-get-on-demandware-store-sites-eu-site-de-d | A | first-party API GET /on/demandware.store/Sites-EU-Site/de_DE/Wishlist-GetItems | 1/1 | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 5 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 1/1 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 6 | cr-client-framework-vue | CR | client framework vue | 1/1 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 7 | f-form-subscribe-form-origin-on-demandware-store-sites-eu-si | F | form "subscribe-form" → origin /on/demandware.store/Sites-EU-Site/de_DE/Newsletter-Subscribe (4 fields, tokens: frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution) | 1/1 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 8 | f-form-subscribe-form-origin-on-demandware-store-sites-eu-si | F | form "subscribe-form" → origin /on/demandware.store/Sites-EU-Site/de_DE/Newsletter-Subscribe (2 fields, tokens: frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution) | 1/1 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 9 | i18n-locale-variants-en-ca-fr-ca-de-at-fr-be-nl-be-de-ch-fr- | I18N | locale variants en-ca,fr-ca,de-at,fr-be,nl-be,de-ch,fr-ch,it-ch,de-de,en-de,da-dk,en-dk,es-es,en-es,en-fi,fr-fr,en-gb,en-gr,en-hr,hu-hu,en-hu,en-ie,it-it,en-it,fr-lu,de-lu,en-lu,nl-nl,en-nl,no-no,en-no,pt-pt,en-pt,sv-se,en-se,pl-pl,en-pl,en-cz,ja-jp,ko-kr,en-ae,ar-ae,en-bh,ar-bh,en-kw,ar-kw,en-qa,ar-qa,en-sa,ar-sa,en-om,ar-om,en-hk,en-my,en-sg,en-ph,en-us | 1/1 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 10 | m-modal-trigger-aria-haspopup-chrome-only-div-content-div-fo | M | modal trigger aria-haspopup (chrome only) → div:content/div:form | 1/1 (reach 40/1) | rebuild-native | runtime | self | delivered-by-capture | chrome-interaction | none (the header contract is the spec) | output already carries "Show navigation" |
| 11 | s-site-search-form-de-suche | S | site search form → /de/suche/ | 1/1 (reach 0/1) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 12 | t-consent-usercentrics | T | consent: Usercentrics | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 13 | t-unknown-third-party-host-cdn-cquotient-com | T | unknown third-party host cdn.cquotient.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 14 | t-social-proof-reviews-widget | T | social proof: reviews widget | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 15 | t-unknown-third-party-host-js-monitor-azure-com | T | unknown third-party host js.monitor.azure.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-unknown-third-party-host-e-cquotient-com | T | unknown third-party host e.cquotient.com | 1/1 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 1/1 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 19 | x-sign-in-account-links | X | sign-in / account links | 1/1 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 20 | x-commerce-signals-cart-true-prices-1 | X | commerce signals (cart: true, prices: 1) | 1/1 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 21 | chrome-drawer | M | header drawer: Show navigation (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 22 | chrome-search | S | header search: Suche (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 5 row(s) — read-settings, settled-dom-snapshot, search-index-backed, chrome-interaction.
- **One owner decision batch:** 14 row(s) — which experiments move to the new host · inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production endpoint; interim capture ships now · scope of the locale trees · CMP domain script reuse on the new host.
- **Already delivered by the capture pipeline:** 1 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.
- **Martech:** Usercentrics · 0/1 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 7
- **interactive** — 3
- **detect** — 2
- **off-origin data** — 2
- **forms** — 2
- **register** — 2
- **capture** — 1
- **locale wave** — 1
- **search** — 1
- **embeds** — 1
