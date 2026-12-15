// Compact table of a measure.mjs --json file: one line per selector per width, non-default props only.
import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync(process.argv[2]));
const only = process.argv[3] ? new RegExp(process.argv[3]) : null;
const skip = { display: 'block', position: 'static', boxSizing: 'border-box', maxWidth: 'none', margin: '0px', padding: '0px', gap: 'normal', backgroundColor: 'rgba(0, 0, 0, 0)', backgroundImage: 'none', letterSpacing: 'normal', textTransform: 'none', textAlign: 'start', borderRadius: '0px', border: '', boxShadow: 'none', opacity: '1', objectFit: 'fill' };
for (const [url, widths] of Object.entries(j.pages)) for (const [w, sels] of Object.entries(widths)) {
  console.log(`== ${w}`);
  for (const [s, arr] of Object.entries(sels)) {
    if (only && !only.test(s)) continue;
    const m = arr[0]; if (!m || !m.rect) { console.log(s, 'MISSING'); continue; }
    const p = Object.entries(m.props || {}).filter(([k, v]) => skip[k] !== v && !['width', 'height'].includes(k)).map(([k, v]) => `${k}=${String(v).replace(/, Arial, Helvetica, sans-serif/, '').slice(0, 70)}`).join(' ');
    console.log(`${s} [${m.rect.x},${m.rect.y} ${m.rect.w}x${m.rect.h}${m.visible ? '' : ' HIDDEN'}] ${p}`);
  }
}
