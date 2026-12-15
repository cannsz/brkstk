#!/usr/bin/env bash
# Diagnostic pixel pass against the FROZEN baseline (no live hit, not a counted gate round):
# capture the local prototype at <width>, align-compare with the reference, print the offset steps.
W="$1"; G="stardust/replica/gates/de-$W"; O="stardust/.work/diag-$W"
mkdir -p "$O"
node stardust/scripts/replica/stitch-shot.mjs "http://localhost:8791/de-proposed.html" "$O/build.png" --width "$W" --settle >/dev/null 2>&1 || exit 1
node stardust/scripts/replica/pixel-compare.mjs "$G/baseline.png" "$O/build.png" --out "$O/diff.png" --align --offset-max 8 --json-out "$O/pixel.json" | grep -E 'aligned|height delta'
node -e 'const j=require("./'"$O"'/pixel.json");console.log(JSON.stringify((j.aligned&&j.aligned.steps||[]).map(s=>s.y+":"+s.shift)))'
