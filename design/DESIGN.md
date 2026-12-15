---
name: "BIRKENSTOCK"
colors:
  text: "#282727"
  muted: "#60606a"
  accent: "#001489"
  required: "#d01d1b"
  border: "#a4a4aa"
  divider: "#d2d1d4"
  badge-border: "#d0d0d0"
  footer: "#f3f3f6"
  disabled: "#bbbbbf"
---

# BIRKENSTOCK

<!-- stardust:provenance writtenBy: stardust:replica · mode: bounded-single ·
     synthesizedFrom: stardust/current/pages/de.json, stardust/prototypes/de-proposed.css -->

# BIRKENSTOCK — design (descriptive, bounded-single)

The captured design of https://www.birkenstock.com/de, recorded as the target of a same-design migration. Every value below traces to the captured page or the measured source CSS lifted into `stardust/prototypes/de-proposed.css`.

## Colour
- Text `#282727`, muted text `#60606a`, brand blue `#001489` (logo, accent menu item, badges), required-mark red `#d01d1b`.
- Page white; footer surface `#f3f3f6`; dividers `#d2d1d4`; field borders `#a4a4aa`; promo line on `#282727` with white text.

## Typography
- Body and UI: Geist (400 = Geist Light file, 500, 600), 16/1.36, letter-spacing .07em on UI text.
- Display headings: Birkentype 700, uppercase copy, 40/46 desktop, 32/36.8 mobile (24/27.6 on product-rail titles), tracking -.02em.
- Card titles Geist 700 20/20.4; product names Geist 600 16/18.4; prices Geist 600 14.

## Layout
- Gutter 40px desktop, 16px mobile; sections capped at 1920px; full-bleed heroes (613px / 450px tall at 1440, square image + stacked copy on mobile).
- Card grids: 4-up (gap 8px) and 2-up at desktop; 2-up or stacked at mobile. Product rails: 22vw tiles (78vw mobile), gap 8px.
- Breakpoints kept from the source: 768px (mobile) and 1180px (desktop header/menu).

## Components
- Outline CTAs: 1px border, radius 3px, 12/24 padding, Geist 700 16 uppercase copy; text links underlined by a 1/16em gradient rule.
- Badges: white, 1px #d0d0d0 border, radius 4px, blue 12px text. Footer: newsletter, store finder, payment/shipping icons, five link columns (accordions on mobile), country selector.
