# Inconsistency register — birkenstock.com/de

The ONLY permitted design deltas of this replica. No audit was run and no
`--register` file was given: the visual register is empty (pure replica).

## R-01 — Proprietary brand typeface (Birkentype)

- **Evidence:** style census `stardust/current/_computed-styles.json` → `aggregate.type.families`: Birkentype on 16 headings (condensed display headings), Geist on 146 elements; `customProps --font-heading-condensed` in `stardust/current/pages/de.json`.
- **Finding:** Birkentype is a proprietary brand face; self-hosting it on the new origin needs the owner's web-font licence confirmed (not a design inconsistency — a licensing hand-off).
- **Minimal change:** none to the design — the captured face is self-hosted as-is, brand family first in every stack, with deploy's licensing alert (`fonts/LICENSING.md`).
- **Status:** deferred
- **Where:** all page types — condensed display headings
