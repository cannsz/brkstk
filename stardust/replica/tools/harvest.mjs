// Asset harvest for the de archetype: intercept the live page's own image/font/svg responses
// at each width, save them, and write a url → file map plus a main/chrome image inventory.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
const { openBrowser, newLiveContext, gotoLive, dismissOverlays } = await import(pathToFileURL('stardust/scripts/stardust/browser.mjs').href);
const url = process.argv[2];
const widths = (process.argv[3] || '1440,360').split(',').map(Number);
const outDir = 'stardust/current/assets/media';
const fontDir = 'stardust/current/assets/fonts';
fs.mkdirSync(outDir, { recursive: true }); fs.mkdirSync(fontDir, { recursive: true });
const mapFile = 'stardust/current/assets/media-map.json';
const map = fs.existsSync(mapFile) ? JSON.parse(fs.readFileSync(mapFile)) : {};
const browser = await openBrowser({ mode: 'chrome' });
const inv = {};
for (const width of widths) {
  const context = await newLiveContext(browser, { viewport: { width, height: 900 }, stateUrl: url, locale: 'de-DE' });
  const page = await context.newPage();
  const pending = [];
  page.on('response', (res) => {
    const u = res.url(); const ct = (res.headers()['content-type'] || '');
    const isFont = /font|woff2?|ttf|otf/.test(ct) || /\.(woff2?|ttf|otf)(\?|$)/.test(u);
    const isImg = ct.startsWith('image/');
    if (!isFont && !isImg) return;
    if (map[u]) return;
    pending.push(res.body().then((buf) => {
      if (!buf || buf.length < 50) return;
      const base = decodeURIComponent(new URL(u).pathname.split('/').pop() || 'asset').replace(/[^\w.-]+/g, '_').slice(-80);
      const h = crypto.createHash('md5').update(u).digest('hex').slice(0, 6);
      let ext = path.extname(base);
      if (!ext) ext = isFont ? '.woff2' : '.' + (ct.split('/')[1] || 'bin').split(/[;+]/)[0];
      const name = `${path.basename(base, path.extname(base))}-${h}${ext}`;
      const file = path.join(isFont ? fontDir : outDir, name);
      fs.writeFileSync(file, buf); map[u] = file;
    }).catch(() => {}));
  });
  await gotoLive(page, url);
  await dismissOverlays(page).catch(() => {});
  for (let y = 0; y < 12000; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(250); }
  await page.waitForTimeout(2500);
  inv[width] = await page.evaluate(() => [...document.querySelectorAll('img')].filter((i) => i.getBoundingClientRect().width > 0).map((i) => {
    const r = i.getBoundingClientRect();
    return { src: i.currentSrc || i.src, alt: i.alt, x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), href: i.closest('a')?.getAttribute('href') || null };
  }));
  await Promise.all(pending);
  await context.close();
}
await browser.close();
fs.writeFileSync(mapFile, JSON.stringify(map, null, 1));
fs.writeFileSync('stardust/current/assets/image-inventory.json', JSON.stringify(inv, null, 1));
console.log(`harvest: ${Object.keys(map).length} assets mapped; inventory ${widths.map((w) => `${w}:${inv[w].length}`).join(' ')}`);
