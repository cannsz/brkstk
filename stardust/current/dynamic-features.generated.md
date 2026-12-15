# Dynamic features — detected (2026-12-15T09:57:41.904Z)

Pages probed: /de · settle 5000 ms · width 1440 · reach from 1/1 crawled pages

Evidence only. Every row must receive a disposition in `stardust/dynamic-features.md` (`dynamics-plan.mjs` drafts it).

| id | class | feature | pages | reach | evidence | hint |
|---|---|---|---|---|---|---|
| a-experimentation-a-b-personalisation | A API / personalisation / settings | experimentation: A/B / personalisation | 1/1 |  | cdn.optimizely.com | inspect |
| a-unknown-third-party-host-chatbot-hybrid-bsicrm-arvato-scm- | A API / personalisation / settings | unknown third-party host chatbot-hybrid.bsicrm.arvato-scm.net | 1/1 |  | chatbot-hybrid.bsicrm.arvato-scm.net | inspect |
| a-first-party-api-post-on-demandware-store-sites-eu-site-de- | A API / personalisation / settings | first-party API POST /on/demandware.store/Sites-EU-Site/de_DE/ConsentTracking-SetConsent | 1/1 | 1/1 | POST /on/demandware.store/Sites-EU-Site/de_DE/ConsentTracking-SetConsent?ajax,consent → 200 | api |
| a-first-party-api-get-on-demandware-store-sites-eu-site-de-d | A API / personalisation / settings | first-party API GET /on/demandware.store/Sites-EU-Site/de_DE/Wishlist-GetItems | 1/1 |  | GET /on/demandware.store/Sites-EU-Site/de_DE/Wishlist-GetItems?ajax → 200 | api |
| a-cms-app-settings-object-datalayer | A API / personalisation / settings | CMS / app settings object dataLayer | 1/1 |  |  | settings |
| cr-client-framework-vue | CR client-rendered | client framework vue | 1/1 |  |  | framework |
| f-form-subscribe-form-origin-on-demandware-store-sites-eu-si | F form | form "subscribe-form" → origin /on/demandware.store/Sites-EU-Site/de_DE/Newsletter-Subscribe (4 fields, tokens: frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution) | 1/1 |  | email:dwfrm_emailsubscribe_email,text:dwfrm_emailsubscribe_firstName,text:dwfrm_emailsubscribe_lastName,checkbox:dwfrm_emailsubscribe_agreeToPrivacy<br>frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution | forms |
| f-form-subscribe-form-origin-on-demandware-store-sites-eu-si | F form | form "subscribe-form" → origin /on/demandware.store/Sites-EU-Site/de_DE/Newsletter-Subscribe (2 fields, tokens: frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution) | 1/1 |  | email:dwfrm_emailsubscribe_email,checkbox:dwfrm_emailsubscribe_agreeToPrivacy<br>frc-captcha-solution,dwfrm_emailsubscribe_friendlyCaptcha_friendlyCaptchaSolution | forms |
| i18n-locale-variants-en-ca-fr-ca-de-at-fr-be-nl-be-de-ch-fr- | I18N locale | locale variants en-ca,fr-ca,de-at,fr-be,nl-be,de-ch,fr-ch,it-ch,de-de,en-de,da-dk,en-dk,es-es,en-es,en-fi,fr-fr,en-gb,en-gr,en-hr,hu-hu,en-hu,en-ie,it-it,en-it,fr-lu,de-lu,en-lu,nl-nl,en-nl,no-no,en-no,pt-pt,en-pt,sv-se,en-se,pl-pl,en-pl,en-cz,ja-jp,ko-kr,en-ae,ar-ae,en-bh,ar-bh,en-kw,ar-kw,en-qa,ar-qa,en-sa,ar-sa,en-om,ar-om,en-hk,en-my,en-sg,en-ph,en-us | 1/1 |  |  | locale |
| m-modal-trigger-aria-haspopup-chrome-only-div-content-div-fo | M modal / interactive | modal trigger aria-haspopup (chrome only) → div:content/div:form | 1/1 | 40/1 | Show navigation<br>Suche<br>https://www.birkenstock.com/de/geschenkideen/ | chrome-interaction |
| s-site-search-form-de-suche | S search | site search form → /de/suche/ | 1/1 | 0/1 | search:q | search |
| t-consent-usercentrics | T tag / consent | consent: Usercentrics | 1/1 |  | web.cmp.usercentrics.eu<br>v1.api.service.cmp.usercentrics.eu<br>app.usercentrics.eu | tags |
| t-unknown-third-party-host-cdn-cquotient-com | T tag / consent | unknown third-party host cdn.cquotient.com | 1/1 |  | cdn.cquotient.com | inspect |
| t-social-proof-reviews-widget | T tag / consent | social proof: reviews widget | 1/1 |  | cdn-widgetsrepository.yotpo.com | tags |
| t-unknown-third-party-host-js-monitor-azure-com | T tag / consent | unknown third-party host js.monitor.azure.com | 1/1 |  | js.monitor.azure.com | inspect |
| t-tag-manager-google-tag-manager | T tag / consent | tag manager: Google Tag Manager | 1/1 |  | www.googletagmanager.com | tags |
| t-unknown-third-party-host-e-cquotient-com | T tag / consent | unknown third-party host e.cquotient.com | 1/1 |  | e.cquotient.com | inspect |
| v-iframe-without-src-runtime-injected-embed | V media | iframe without src (runtime-injected embed) | 1/1 |  | main | embed-runtime |
| x-sign-in-account-links | X auth / commerce | sign-in / account links | 1/1 |  | https://www.birkenstock.com/de/login/<br>https://www.birkenstock.com/de/login/?register=true<br>https://www.birkenstock.com/de/accessoires/ | decided-out |
| x-commerce-signals-cart-true-prices-1 | X auth / commerce | commerce signals (cart: true, prices: 1) | 1/1 |  |  | decided-out |
