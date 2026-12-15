// Content model of the de archetype, read from the captured rendered DOM (verbatim strings, hrefs, alts).
// Writes stardust/replica/de-content.json — the prototype renderer reads it; nothing here is styling.
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const $ = cheerio.load(fs.readFileSync('stardust/current/pages/de.html', 'utf8'));
const inv = JSON.parse(fs.readFileSync('stardust/current/assets/image-inventory.json'));
const map = JSON.parse(fs.readFileSync('stardust/current/assets/media-map.json'));
const T = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const local = (u) => (u && map[u] ? map[u].replace('stardust/current/assets/media/', '') : null);
// rendition per width: match an <img> by alt + href in the width's inventory, in order
const used = { 1440: new Set(), 360: new Set() };
function rend(img) {
  const alt = $(img).attr('alt') || ''; const href = $(img).closest('a').attr('href') || null;
  const out = {};
  for (const w of ['1440', '360']) {
    const k = inv[w].findIndex((i, n) => !used[w].has(n) && i.alt === alt && (i.href || null) === href);
    if (k >= 0) { used[w].add(k); out[w] = local(inv[w][k].src); }
  }
  if (!out['1440'] && !out['360']) { const s = $(img).attr('src'); out.src = local(s) || s; }
  return { alt, title: $(img).attr('title') || null, ...out };
}
const cta = (a) => ({ text: T(a), href: $(a).attr('href') });
const model = [];
$('main.l-hp > div.l-section').each((si, sec) => {
  $(sec).find('.component-hero, .component-distribution-block, .component-image-product-slider-block, .b-carousel, h1').each((ci, c) => {
    const $c = $(c);
    if ($c.parents('.component-hero, .component-distribution-block, .component-image-product-slider-block, .b-carousel').length) return;
    if ($c.is('.component-hero')) {
      model.push({ kind: 'hero', section: si, href: $c.find('.component-hero__media-wrapper a').attr('href') || null,
        image: rend($c.find('img').first()), over: T($c.find('.component-heading__over-headline')) || null,
        heading: T($c.find('h2').first()), text: $c.find('.component-heading__default-text p').map((i, p) => $(p).html().trim()).get(),
        ctas: $c.find('a.component-cta').map((i, a) => cta(a)).get() });
    } else if ($c.is('.component-distribution-block')) {
      model.push({ kind: 'cards', section: si, heading: T($c.find('.component-distribution-block__heading h2')) || null,
        cards: $c.find('.component-card').map((i, k) => ({ href: $(k).find('.component-card__media a, a').first().attr('href') || null, mediaLabel: $(k).find('.component-card__media').attr('aria-label') || null,
          image: rend($(k).find('img').first()), heading: T($(k).find('.component-heading__headline')) || null,
          text: $(k).find('.component-heading__default-text p').map((j, p) => T(p)).get(),
          ctas: $(k).find('a.component-cta').map((j, a) => ({ ...cta(a), link: $(a).is('.component-cta--link') })).get() })).get() });
    } else if ($c.is('.component-image-product-slider-block')) {
      model.push({ kind: 'imageSlider', section: si, image: rend($c.find('.component-image-product-slider > picture img, img').first()),
        heading: T($c.find('h2').first()), link: cta($c.find('a.component-cta').first()),
        cards: $c.find('a.component-product-card').map((i, a) => ({ href: $(a).attr('href'), label: $(a).attr('aria-label'), image: rend($(a).find('img')),
          headline: T($(a).find('.component-product-card__headline')), sub: T($(a).find('.component-product-card__sub-headline')),
          color: T($(a).find('.component-product-card__color')), price: T($(a).find('.component-product-card__price')) })).get() });
    } else if ($c.is('.b-carousel')) {
      const tiles = $c.find('.b-product_tile');
      if (!tiles.length) return;
      model.push({ kind: 'rail', section: si, heading: T($c.find('.b-carousel-title')), tiles: tiles.map((i, t) => {
        const $t = $(t); const pr = $t.find('.b-price').first();
        return { href: $t.find('.b-product_tile-link').attr('href'), name: T($t.find('.b-product_tile-link')), image: rend($t.find('img').first()),
          aux: $t.find('.b-product_tile-aux_name p').map((j, p) => T(p)).get(),
          price: pr.find('.m-old').length ? { old: T(pr.find('.m-old')), now: T(pr.find('.m-new')), badge: T(pr.find('.b-price-badge')).replace(/^Spare\s*/, '') } : { now: T(pr.find('.b-price-item')).replace(/^Price:\s*/, '') },
          badges: $t.find('.b-badges').filter((j, b) => !/display:\s*none/.test($(b).attr('style') || '')).first().find('.b-badges-item').map((j, b) => T(b)).get() };
      }).get() });
    } else if ($c.is('h1')) {
      const box = $c.parent();
      const body = box.children('div').first().clone(); body.find('#homeSeoShowmore').remove();
      model.push({ kind: 'seo', section: si, heading: T($c), html: body.html().replace(/<a id="homeSeoShowmorelink"[\s\S]*?<\/a>/, '').replace(/\s+/g, ' ').trim(),
        more: T(box.find('#homeSeoShowmorelink')), hiddenHtml: box.find('#homeSeoShowmore').html().replace(/\s+/g, ' ').trim() });
    }
  });
});
const promo = $('.b-hero_carousel-item').map((i, s) => ({ text: T($(s).find('a')), href: $(s).find('a').attr('href'), current: $(s).is('.m-current') })).get();
fs.writeFileSync('stardust/replica/de-content.json', JSON.stringify({ _provenance: { writtenBy: 'stardust:replica recreate', from: 'stardust/current/pages/de.html' }, promo, blocks: model }, null, 1));
for (const b of model) console.log(b.kind, b.section, b.heading || '', (b.cards || b.tiles || []).length, JSON.stringify(b.image || '').slice(0, 120));
