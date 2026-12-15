// Print a class outline of a captured DOM subtree to a given depth (structure only, repeated siblings collapsed).
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const [file, sel, depthArg] = process.argv.slice(2);
const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
const max = Number(depthArg || 5);
function walk(el, d) {
  if (d > max) return;
  const kids = $(el).children().toArray().filter((k) => !['script', 'style', 'svg', 'noscript', 'template'].includes(k.tagName));
  let prev = null; let rep = 0;
  for (const k of kids) {
    const sig = k.tagName + '.' + ($(k).attr('class') || '');
    if (sig === prev) { rep++; continue; }
    if (rep) console.log('  '.repeat(d) + `  …×${rep + 1}`);
    rep = 0; prev = sig;
    const txt = $(k).children().length ? '' : ' "' + $(k).text().trim().slice(0, 50) + '"';
    console.log('  '.repeat(d) + `${k.tagName}${$(k).attr('class') ? '.' + $(k).attr('class').trim().split(/\s+/).join('.') : ''}${txt}`);
    walk(k, d + 1);
  }
  if (rep) console.log('  '.repeat(d) + `  …×${rep + 1}`);
}
walk($(sel).first()[0], 0);
