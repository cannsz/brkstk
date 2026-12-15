// List the live page's FontFace set (family, weight, style, status) and any @font-face rules readable in CSSOM.
import { pathToFileURL } from 'node:url';
const { openBrowser, newLiveContext, gotoLive } = await import(pathToFileURL('stardust/scripts/stardust/browser.mjs').href);
const url = process.argv[2];
const browser = await openBrowser({ mode: 'chrome' });
const context = await newLiveContext(browser, { viewport: { width: 1440, height: 900 }, stateUrl: url });
const page = await context.newPage();
await gotoLive(page, url);
await page.waitForTimeout(3000);
const out = await page.evaluate(() => {
  const faces = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.style} ${f.status}`);
  const rules = [];
  for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.type === 5) rules.push(r.cssText.slice(0, 260)); } catch (e) { rules.push('unreadable ' + s.href); } }
  return { faces, rules };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
