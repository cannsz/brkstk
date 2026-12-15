// Dump inline SVGs from the captured rendered DOM, keyed by the nearest class/aria context, deduped.
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const html = fs.readFileSync(process.argv[2], 'utf8');
const $ = cheerio.load(html);
const seen = new Map();
$('svg').each((i, el) => {
  const s = $.html(el).replace(/\s+/g, ' ');
  if (seen.has(s)) { seen.get(s).n++; return; }
  const p = $(el).parent(); const a = $(el).closest('a,button');
  const ctx = [p.attr('class'), a.attr('aria-label') || a.attr('class') || ''].filter(Boolean).join(' | ');
  seen.set(s, { i, ctx, n: 1, len: s.length });
});
const out = [...seen.entries()].map(([s, v]) => ({ ...v, svg: s }));
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
for (const o of out) console.log(o.i, o.n, o.len, o.ctx.slice(0, 110));
