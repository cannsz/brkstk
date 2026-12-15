---
id: product-rail
version: 0.1.0
lifecycle: interim
---

# Product rail

## 1. Requirements

## 2. Rules and reasons

horizontal product rail (source b-carousel m-recently_viewed_products) and,
as the `spot` variant, the image + product slider (source "image product slider").
Decode tier: reconstructive (repeat group; schema stardust/eds-schema/de.json, DIV.tile /
DIV.spot__slide). Products are a settled static snapshot (stardust/dynamic-features.md row 3):
the catalogue stays on the commerce platform, links point there.

Authoring rows:
  head — rows without a product image: the rail title <h2> (+ for `spot`: a picture row,
    desktop | mobile, and an <em><a> "discover all" link next to the title)
  one row per product — picture | <h3><a> name</a></h3> (rail) or <p><a> name</a></p> (spot),
    detail <p>s (material, colour), price <p> (<strong> now, optional <del> before and <em>
    saving after) | optional badge list <ul>
