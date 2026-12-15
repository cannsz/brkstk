---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-15T09:57:30Z
  againstInput: https://www.birkenstock.com/de
  readArtifacts:
    - stardust/current/pages/de.json
    - stardust/current/_computed-styles.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.birkenstock.com/de
(no direct invocation, no creative decisions).

Synthesized (bounded-single): current/pages/de.json + Phase-3 CSS lift → design/ (at 2026-12-15T11:08:05Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry, deferred — no visual delta; pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-15T09:57:30Z by the run's `--hands-off` invocation; every interactive gate auto-resolves only after its quality gates pass.

## Link audit decision (rollout E2, 2026-12-15)

- Scope is fixed to one page (/de, also served at / as the index document). Every other birkenstock.com target in the nav (326 hrefs), footer (23) and page is SCOPE EXTENSION and is repointed to https://www.birkenstock.com<path> (query/fragment kept). `/de/` → `/de` is the one redirects-sheet row. Live audit: 283 unique links, 0 internal 404s, 275 source links 2xx/3xx.
