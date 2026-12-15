# Dynamics parity check — https://main--ed40dc10--aemcoder.aem.live — 2026-12-15T13:09:00.858Z

Replayed 20 checks over 21 features · pass 20 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega-menu, mobile nav drawer, search overlay | M | done | dom-count | PASS | 10 × .header .hdr-menu-item .hdr-menu-link[aria-haspopup=true][aria-expanded] (min 10) |  |
| header mega-menu, mobile nav drawer, search overlay | M | done | dom-count | PASS | 290 × .header .hdr-menu-item > .hdr-flyout a[href] (min 290) |  |
| header mega-menu, mobile nav drawer, search overlay | M | done | dom-count | PASS | 1 × .header button.hdr-burger[aria-controls=hdr-panel][aria-expanded] (min 1) |  |
| header mega-menu, mobile nav drawer, search overlay | M | done | dom-count | PASS | 1 × .header #hdr-search-panel[role=dialog][aria-modal=true] input[name=q] (min 1) |  |
| site search form -> source results page | S | interim | dom-count | PASS | 1 × .header form.hdr-search-form[action="https://www.birkenstock.com/de/search"][method=get] input[name=q] (min 1) |  |
| product recommendation rails (Nur für dich ausgewählt, Member Exclusives, Unsere Bestseller) | CR | done | dom-count | PASS | 3 × main .product-rail (min 3) |  |
| product recommendation rails (Nur für dich ausgewählt, Member Exclusives, Unsere Bestseller) | CR | done | dom-count | PASS | 45 × main .product-rail img (min 45) |  |
| newsletter sign-up (footer) | F | scaffolded-awaiting-owner | dom-count | PASS | 1 × footer form.fnews-form input[type=email][name=email][required] (min 1) |  |
| sign-in / account / register links | X | scaffolded-awaiting-owner | dom-count | PASS | 3 × .header a[href^="https://www.birkenstock.com/de/login"] (min 1) |  |
| cart, prices | X | scaffolded-awaiting-owner | dom-count | PASS | 1 × .header a[href^="https://www.birkenstock.com/de/warenkorb"] (min 1) |  |
| Usercentrics CMP | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| Google Tag Manager GTM-KVJPJ9LF | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| Google Tag Manager GTM-KVJPJ9LF | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (7 gated · 0 cross-site host(s) blocked) |  |
| Optimizely | A | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| Yotpo reviews | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| Salesforce Einstein (cquotient) beacons | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| Azure Application Insights | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| customer-service chatbot (arvato BSI) | A | scaffolded-awaiting-owner | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |
| delivered page: no uncaught exceptions | X | done | no-page-errors | PASS | none on 2 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- dataLayer settings object (A) — scaffolded-awaiting-owner · owner: enable the GTM route in the martech contract
- newsletter flyout "Erhalte €10 Rabatt" (F) — scaffolded-awaiting-owner · owner: keep or drop the load-time flyout; name the endpoint
- SFCC consent tracking POST (A) — scaffolded-awaiting-owner · owner: consent record sink on the new host (CMP decision, rows 12-13)
- wishlist state (product hearts) (A) — scaffolded-awaiting-owner · owner: wishlist backend on the new host or link-out to the commerce platform
- country/language selector (57 locales) (I18N) — scaffolded-awaiting-owner · owner: scope of the other 56 country/language trees
- runtime-injected iframe (tag/beacon) (V) — scaffolded-awaiting-owner · owner: identify the injecting tag (likely one of rows 12-18) when tags are enabled
