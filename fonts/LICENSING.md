# Font licensing — confirm before going live

FONT LICENSING REQUIRED BEFORE GOING LIVE. The site self-hosts every brand face for fidelity.
One of them is proprietary: the owner must confirm a web/embedding licence for it before the
site is published to `aem.live` as the production site.

| File | Family | Foundry / origin | Licence | Status |
| --- | --- | --- | --- | --- |
| `birkentype-regular.woff2` | Birkentype (700) | BIRKENSTOCK exclusive face ("Exclusive font for BIRKENSTOCK©") | Proprietary | **Owner must confirm web licence** |
| `geist-light.woff2` | Geist (400) | The Geist Project Authors (Vercel) | SIL OFL 1.1 | OK to self-host |
| `geist-medium.woff2` | Geist (500) | The Geist Project Authors (Vercel) | SIL OFL 1.1 | OK to self-host |
| `geist-semibold.woff2` | Geist (600) | The Geist Project Authors (Vercel) | SIL OFL 1.1 | OK to self-host |

Source: captured from https://www.birkenstock.com/de (`stardust/current/assets/fonts/`).

## Remove path (licence not confirmed)

1. Delete `fonts/birkentype-regular.woff2`.
2. Delete the `birkentype` `@font-face` rule from `styles/fonts.css`.
3. Display text then renders in `birkentype-fallback` (a metric-matched narrow local face declared in
   `styles/styles.css`), then Geist, through the `--font-display` token. No other change is needed.
