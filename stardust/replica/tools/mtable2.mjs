// All-matches compact listing of a measure.mjs --json file (rect + a chosen prop list).
import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync(process.argv[2]));
const props = (process.argv[3] || 'padding,margin,gap,display').split(',');
const only = process.argv[4] ? new RegExp(process.argv[4]) : null;
for (const widths of Object.values(j.pages)) for (const [w, sels] of Object.entries(widths)) {
  console.log(`== ${w}`);
  for (const [s, arr] of Object.entries(sels)) {
    if (only && !only.test(s)) continue;
    console.log(s + ': ' + arr.map((m) => m.rect ? `[${m.rect.x},${m.rect.y} ${m.rect.w}x${m.rect.h}${m.visible ? '' : ' H'}]` + props.map((p) => (m.props?.[p] && m.props[p] !== '0px' && m.props[p] !== 'normal' ? ` ${p}=${m.props[p]}` : '')).join('') : 'MISSING').join(' | '));
  }
}
