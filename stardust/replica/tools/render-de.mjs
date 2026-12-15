// Render stardust/prototypes/de-proposed.html from the content model (stardust/replica/de-content.json),
// the captured footer/header strings (stardust/current/pages/de.html) and the harvested icons.
// Clean semantic markup; every string is verbatim from the capture. Styling lives in de-proposed.css.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { makeCleaner, basenameOf } from './clean.mjs';

const OUT = 'stardust/prototypes';
const model = JSON.parse(fs.readFileSync('stardust/replica/de-content.json'));
const page = JSON.parse(fs.readFileSync('stardust/current/pages/de.json'));
const $ = cheerio.load(fs.readFileSync('stardust/current/pages/de.html', 'utf8'));
const svgs = JSON.parse(fs.readFileSync('stardust/replica/tools/svgs.json'));
const T = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// icons: the live inline SVGs, verbatim paths, presentational attributes only
const svg = (i, cls = '') => {
  const s = svgs.find((o) => o.i === i).svg.replace(/ (class|data-v-[\w]+|role|focusable)="[^"]*"/g, '').replace(/ data-v-\w+=""/g, '');
  return cls ? s.replace('<svg', `<svg class="${cls}"`) : s;
};
const ICON = { burger: 5, search: 6, logo: 7, store: 8, account: 9, heart: 10, cart: 11, prev: 22, next: 23, chevron: 72, ext: 153, slide: 109 };

// assets: copy every referenced media file next to the prototype, under its SOURCE file name
// (assets/media/<rendition-hash>/<name>) so an image is the same file on both sides
const mediaMap = JSON.parse(fs.readFileSync('stardust/current/assets/media-map.json'));
const urlOf = Object.fromEntries(Object.entries(mediaMap).map(([u, f]) => [path.basename(f), u]));
fs.rmSync(`${OUT}/assets/media`, { recursive: true, force: true });
fs.mkdirSync(`${OUT}/assets/media`, { recursive: true });
fs.mkdirSync(`${OUT}/assets/fonts`, { recursive: true });
const media = (f) => {
  if (!f) return '';
  if (/^https?:/.test(f)) return f;
  const src = path.join('stardust/current/assets/media', f);
  const m = f.match(/^(.*)-([0-9a-f]{6})(\.[\w]+)$/);
  const dir = m ? m[2] : 'x';
  const name = urlOf[f] ? basenameOf(urlOf[f]) : (m ? m[1] + m[3] : f);
  fs.mkdirSync(path.join(OUT, 'assets/media', dir), { recursive: true });
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(OUT, 'assets/media', dir, name));
  return `assets/media/${dir}/${name}`;
};
// a captured URL (absolute or site-relative) → the local copy when harvested, else the source URL
const mediaUrl = (u) => {
  if (!u) return '';
  const abs = new URL(u, 'https://www.birkenstock.com/').href;
  const hit = mediaMap[u] || mediaMap[abs];
  return hit ? media(path.basename(hit)) : abs;
};
for (const f of fs.readdirSync('stardust/current/assets/fonts')) fs.copyFileSync(path.join('stardust/current/assets/fonts', f), path.join(OUT, 'assets/fonts', f));
for (const f of ['footer-icons-28e3ee.svg', 'flag-de-8a4082.svg', 'plus-b86d38.svg', 'minus-26271b.svg']) media(f);
const clean = (classMap = {}) => makeCleaner($, { classMap, media: mediaUrl });

// one rendition per breakpoint, as the source serves it (mobile source below 769px)
const pic = (im, cls = '', eager = true) => {
  const d = media(im['1440'] || im.src || im['360']); const m = media(im['360'] || im['1440'] || im.src);
  const load = eager ? '' : ' loading="lazy"';
  return `<picture${cls ? ` class="${cls}"` : ''}>${m !== d ? `<source media="(max-width: 768px)" srcset="${m}">` : ''}<img src="${d}" alt="${esc(im.alt)}"${im.title ? ` title="${esc(im.title)}"` : ''}${load}></picture>`;
};

const blocks = model.blocks;
const hero = (b, first) => `
    <section class="hero${first ? ' hero--tall' : ''}">
      <a class="hero__media" href="${esc(b.href)}" aria-label="${esc(b.heading)}" tabindex="-1" aria-hidden="true">${pic(b.image, '', first)}</a>
      <div class="hero__content">
        <div class="heading">
          ${b.over ? `<span class="heading__over">${esc(b.over)}</span>` : ''}
          <h2 class="heading__title">${esc(b.heading)}</h2>
          ${b.text.map((p) => `<div class="heading__text"><p>${p}</p></div>`).join('')}
        </div>
        <div class="hero__ctas">${b.ctas.map((c) => `<a class="cta cta--outline" href="${esc(c.href)}">${esc(c.text)}</a>`).join('')}</div>
      </div>
    </section>`;

const cards = (b, mod) => `
    <section class="cards${mod ? ` cards--${mod}` : ''}${b.heading ? '' : ' cards--continued'}">
      ${b.heading ? `<div class="cards__heading"><h2 class="heading__title">${esc(b.heading)}</h2></div>` : ''}
      <div class="cards__grid">${b.cards.map((c) => `
        <article class="card">
          <a class="card__media" href="${esc(c.href)}" aria-label="${esc(c.mediaLabel)}" aria-hidden="true" tabindex="0"><figure aria-label="${esc(c.mediaLabel)}">${pic(c.image)}</figure></a>
          <div class="card__body">
            ${c.heading || c.text.length ? `<div class="card__heading">${c.heading ? `<h3 class="card__title">${esc(c.heading)}</h3>` : ''}${c.text.map((t) => `<p class="card__text">${esc(t)}</p>`).join('')}</div>` : ''}
            ${c.ctas.map((a) => a.link ? `<a class="cta cta--link" href="${esc(a.href)}"><span>${esc(a.text)}</span></a>` : `<a class="cta cta--outline-dark" href="${esc(a.href)}">${esc(a.text)}</a>`).join('')}
          </div>
        </article>`).join('')}
      </div>
    </section>`;

const ctrl = (label, dir, disabled) => `<button class="rail__ctrl rail__ctrl--${dir}" type="button" title="${label}"${disabled ? ' disabled' : ''}>${svg(dir === 'prev' ? ICON.prev : ICON.next)}</button>`;
const price = (p) => p.old
  ? `<span class="price__old"><span class="sr-only">Vorher:</span> ${esc(p.old)}</span><span class="price__now"><span class="sr-only">Jetzt</span> ${esc(p.now)}</span><span class="price__badge"><span class="sr-only">Spare</span> ${esc(p.badge)}</span>`
  : `<span class="price__now"><span class="sr-only">Price:</span> ${esc(p.now)}</span>`;
const variantClean = clean({ 'b-sr_only': 'sr-only', 'b-price-item': 'price__item', 'm-old': 'price__old', 'm-new': 'price__now', 'b-price-badge': 'price__badge', 'b-badges-item': 'badge' });
const railDom = (b) => $('.b-carousel').filter((i, c) => T($(c).find('.b-carousel-title')) === b.heading).first().find('.b-product_tile');
// swatch variants the source carries per tile (prices and badge sets of the other colours), not shown at rest
const variants = (dom) => {
  const prices = dom.find('.b-price').slice(1).map((i, p) => `<div class="tile__variant-price">${variantClean(p)}</div>`).get().join('');
  const badges = dom.find('.b-badges').filter((i, g) => /display:\s*none/.test($(g).attr('style') || '')).map((i, g) => `<div class="tile__variant-badges">${variantClean(g)}</div>`).get().join('');
  return prices || badges ? `<div class="tile__variants" hidden>${prices}${badges}</div>` : '';
};
const rail = (b, dom = railDom(b)) => `
  <section class="rail">
    <div class="rail__header"><h2 class="rail__title">${esc(b.heading)}</h2><div class="rail__ctrls">${ctrl('Zurück', 'prev', true)}${ctrl('Weiter', 'next', false)}</div></div>
    <div class="rail__track" role="list">${b.tiles.map((t, ti) => `
      <div class="tile" role="listitem">
        <a class="tile__image" href="${esc(t.href)}" tabindex="-1" aria-hidden="true">${pic(t.image)}</a>
        <h3 class="tile__title"><a href="${esc(t.href)}">${esc(t.name)}</a></h3>
        <div class="tile__aux">${t.aux.map((a) => `<p>${esc(a)}</p>`).join('')}</div>
        <div class="tile__price">${price(t.price)}</div>
        <button class="tile__wish" type="button" aria-label="Add to Wish List" aria-pressed="false">${svg(ICON.heart)}</button>
        ${t.badges.length ? `<div class="tile__badges">${t.badges.map((x) => `<span class="badge">${esc(x)}</span>`).join('')}</div>` : ''}
        ${variants(dom.eq(ti))}
      </div>`).join('')}
    </div>
  </section>`;

const imageSlider = (b) => `
    <section class="spot" role="region" aria-label="image product slider">
      <div class="spot__media">${pic(b.image)}</div>
      <div class="spot__side">
        <div class="spot__heading"><h2 class="heading__title">${esc(b.heading)}</h2>
          <a class="cta cta--link" href="${esc(b.link.href)}"><span>${esc(b.link.text)}</span></a>
        </div>
        <div class="spot__track" aria-label="slider" aria-live="polite"><div role="list" class="spot__list">${b.cards.map((c, ci) => `
          <div class="spot__slide" role="listitem"><a class="pcard" href="${esc(c.href)}" aria-label="${esc(c.label)}">
            <figure class="pcard__figure" aria-hidden="true">${pic(c.image)}</figure>
            <div class="pcard__details"><div class="pcard__headline">${esc(c.headline)}</div><div class="pcard__sub">${esc(c.sub)}</div><div class="pcard__color">${esc(c.color)}</div><div class="pcard__price">${esc(c.price)}</div></div>
          </a></div>`).join('')}
        </div></div>
        <div class="spot__ctrls"><button type="button" class="spot__ctrl spot__ctrl--prev" aria-label="Vorherige Folie" disabled>${svg(ICON.slide)}</button><button type="button" class="spot__ctrl" aria-label="Nächste Folie">${svg(ICON.slide)}</button></div>
      </div>
    </section>`;

const seo = (b) => `
  <section class="seo">
    <div class="seo__box">
      <h1 class="seo__title">${esc(b.heading)}</h1>
      <div class="seo__text">${b.html} <a id="homeSeoShowmorelink" href="#homeSeoShowmore" class="seo__more">${esc(b.more)}</a>
        <div id="homeSeoShowmore" hidden>${b.hiddenHtml.replace(/<a href="javascript: showless\(\);">/, '<a href="#homeSeoShowmorelink" class="seo__less">')}</div>
      </div>
    </div>
  </section>`;

const FLYIN = { 'b-sr_only': 'sr-only', 'b-button': 'btn', 'm-link': 'btn--link', 'b-newsletters-signup_title': 'flyin__title' };
// main: source sections in order (full-bleed hero group, rails, content group, rails, inspiration, seo)
const by = (k) => blocks.filter((b) => b.kind === k);
const [hero1, hero2] = by('hero'); const [catCards, must1, must2, insp] = by('cards'); const [rail1, rail2] = by('rail');
const main = `
  <main class="l-hp" id="maincontent">
    <div class="section section--bleed">${hero(hero1, true)}${cards(catCards, 'mcol')}
    </div>
    <div class="section section--rail">${rail(rail1)}</div>
    <div class="section section--group">${hero(hero2, false)}${cards(must1, '')}${cards(must2, '')}${imageSlider(by('imageSlider')[0])}
    </div>
    <div class="section section--rail">${rail(rail2)}</div>
    <div class="section section--insp">${cards(insp, 'mcol')}
    </div>
    <div class="section section--seo">${seo(by('seo')[0])}</div>
    <div class="flyin" hidden>${clean(FLYIN)($('.b-newsletter_flyin').first())}</div>
    <div class="flyin" hidden>${clean(FLYIN)($('.b-newsletter_flyin_auto').first())}</div>
  </main>`;

// header: the live chrome (logo, search, account actions, main menu, promo line)
const menu = $('#main-menu > li.b-menu_bar-item').map((i, li) => {
  const a = $(li).children('a').first();
  if (!a.length) return { sep: true };
  return { text: T(a), href: a.attr('href'), active: /m-highlight|m-active|m-color/.test(a.attr('class') || '') || i === 0 };
}).get();
const menuClean = clean({
  'b-menu_panel': 'hdr__panel', 'b-menu_panel-wrapper': 'hdr__panel-wrap', 'b-menu_panel-head': 'hdr__panel-head',
  'b-menu_bar': 'hdr__menu', 'b-menu_bar-container': 'hdr__menu-nav', 'b-logo_sticky': 'hdr__logo-sticky',
  'b-menu_bar-inner': 'hdr__menu-list', 'b-menu_bar-item': 'hdr__menu-item', 'm-pipe': 'hdr__menu-sep',
  'b-menu_bar-link': 'hdr__menu-link', 'b-menu_item-link_icon': 'hdr__menu-icon', 'b-menu_bar-flyout': 'hdr__flyout',
  'b-menu_panel-footer': 'hdr__panel-foot', 'm-level_2': 'hdr__subpanel', 'm-level_3': 'hdr__subpanel', 'b-sr_only': 'sr-only',
  'b-menu_models': 'hdr__models', 'm-menu_dialog': 'hdr__drawer', 'b-header_actions-item_text': 'hdr__act-text',
});
const menuPanel = menuClean($('.b-menu_panel').first()).replace('<div class="hdr__panel">', '<div class="hdr__panel" id="main-navigation">');
// header states the source carries but does not show at rest: browser/cookie notices, login caption, dialogs
const hdrClean = clean({ 'b-sr_only': 'sr-only' });
const cookieNotice = '<div class="hdr__msg" role="alert"><p>Ihre Cookies sind derzeit deaktiviert. Um alle Funktionen unseres Webshops nutzen zu können, aktivieren Sie diese bitte oder prüfen Sie, ob sie von einem anderen Programm blockiert werden. Indem Sie sie aktivieren, stimmen Sie unserer zu.</p><a href="https://www.birkenstock.com/de/datenschutz/legal-privacy.html">Cookie-Richtlinie</a></div>';
const hdrHidden = `<div class="hdr__hidden" hidden>${$('#headercontent .b-header_message').map((i, m) => hdrClean(m)).get().join('')}${cookieNotice}</div>`;
const loginCaption = `<div class="hdr__login-caption" hidden>${hdrClean($('.l-header-right .b-header_login-caption').first())}</div>`;
const dialogs = (sel) => $(sel).find('.b-header_dialog-panel').map((i, d) => `<div class="hdr__dialog" hidden>${hdrClean(d).replace(/ aria-label="Loading..."/g, '')}</div>`).get().join('');
const promo = model.promo;
const cur = promo.findIndex((p) => p.current);
const header = `
  <header class="hdr" id="headercontent">
    ${hdrHidden}
    <div class="hdr__inner">
      <div class="hdr__left">
        <button class="hdr__burger" type="button" title="Show navigation" aria-label="Show navigation" aria-expanded="false" aria-controls="main-navigation">${svg(ICON.burger)}<span class="hdr__burger-text">Show navigation</span></button>
        <div class="hdr__search" role="search"><button class="hdr__search-toggle" type="button" title="Suche" aria-label="Suche"><span class="hdr__search-text">Suche</span><span class="hdr__search-icon">${svg(ICON.search)}</span></button></div>
      </div>
      <div class="hdr__middle"><a class="hdr__logo" href="/de" title="Birkenstock Homepage" aria-label="Birkenstock Homepage">${svg(ICON.logo)}</a></div>
      <nav class="hdr__right" aria-label="Kontoaktivitäten und Bestellungen">
        <a class="hdr__act hdr__act--desk" href="https://www.birkenstock.com/de/storelocator/" aria-label="Stores">${svg(ICON.store)}<span class="hdr__act-text" aria-hidden="true">Stores</span> <span class="sr-only">Stores</span></a>
        <a class="hdr__act" href="https://www.birkenstock.com/de/login/" aria-label="Anmelden">${svg(ICON.account)}<span class="hdr__act-text" aria-hidden="true">Anmelden</span> <span class="sr-only">Anmelden</span></a>${loginCaption}${dialogs('.l-header-right .m-account')}
        <a class="hdr__act hdr__act--desk" href="https://www.birkenstock.com/de/wishlist/" aria-label="Wunschliste (keine Artikel hinzugefügt)">${svg(ICON.heart)}<span class="hdr__act-text" aria-hidden="true">Wunschliste</span> <span class="sr-only">Wunschliste</span></a>${dialogs('.l-header-right .m-wishlist')}
        <a class="hdr__act hdr__act--cart" href="https://www.birkenstock.com/de/warenkorb/" aria-label="Warenkorb - Warenkorb mit 0 Artikel(n) ansehen.">${svg(ICON.cart)}<span class="hdr__act-text" aria-hidden="true">Warenkorb</span> <span class="sr-only">Warenkorb</span></a>${dialogs('.l-header-right .m-minicart')}
      </nav>
    </div>
    ${menuPanel}
  </header>
  <div class="promo" aria-roledescription="carousel" aria-label="Promotion line">
    <div class="promo__track">${promo.map((p, i) => `<div class="promo__item${i === cur ? ' is-current' : ''}" role="group" aria-label="${i + 1} of ${promo.length}"${i === cur ? '' : ' hidden'}><p class="promo__text"><a href="${esc(p.href)}">${esc(p.text)}</a></p></div>`).join('')}</div>
    <button class="promo__ctrl promo__ctrl--prev" type="button" aria-label="Vorherige Folie">${svg(ICON.prev)}</button>
    <button class="promo__ctrl promo__ctrl--next" type="button" aria-label="Nächste Folie">${svg(ICON.next)}</button>
  </div>`;

// footer: verbatim strings from the captured footer
const fcols = $('.b-footer-region.m-2 .b-footer_nav-column').map((i, c) => ({
  heading: T($(c).find('.b-footer_nav-heading')),
  items: $(c).find('.b-footer_nav-item').map((j, li) => {
    const a = $(li).find('a').first(); const ext = a.attr('target') === '_blank';
    const bold = a.find('b').length > 0;
    return { text: T(a.clone().children('.b-sr_only').remove().end()), href: a.attr('href') || null, ext, bold, btn: !a.attr('href') };
  }).get(),
})).get();
const navItem = (it) => {
  const label = it.bold ? `<b>${esc(it.text)}</b>` : esc(it.text);
  if (it.btn) return `<li class="fnav__item"><a class="fnav__link" role="button" tabindex="0">${label}</a></li>`;
  return `<li class="fnav__item"><a class="fnav__link" href="${esc(it.href)}"${it.ext ? ' target="_blank" rel="noopener"' : ''}>${label}${it.ext ? ` ${svg(ICON.ext)}<span class="sr-only">Opens in a new tab</span>` : ''}</a></li>`;
};
const social = (mod) => `
        <div class="fsocial fsocial--${mod}">
          <h3 class="fhead__title">BIRKENSTOCK folgen auf</h3>
          <p class="fhead__copy">Es gibt immer was Neues zu entdecken</p>
          <ul class="fsocial__items">${[['instagram', 'https://www.instagram.com/birkenstock/', 'Instagram'], ['x', 'https://x.com/BIRKENSTOCKUSA/', 'X'], ['facebook', 'https://www.facebook.com/birkenstock/', 'Facebook'], ['pinterest', 'https://de.pinterest.com/birkenstockeurope/', 'Pinterest'], ['youtube', 'https://www.youtube.com/birkenstocktv', 'Youtube']].map(([k, h, n]) => `<li><a class="fsocial__link" href="${h}" rel="noreferrer nofollow" target="_blank" title="BIRKENSTOCK folgen auf ${n}" aria-label="BIRKENSTOCK folgen auf ${n}"><i class="ficon ficon--${k}" aria-hidden="true"></i></a></li>`).join('')}</ul>
        </div>`;
const newsForm = clean({
  'b-newsletters': 'fnews__form', 'b-newsletters-group': 'fnews__group', 'b-footer_headline-copy': 'fhead__copy', 'b-form_set-required': 'fnews__required',
  'b-newsletters-form_fields': 'fnews__fields', 'm-email': 'fnews__field', 'b-form_field-label': 'fnews__label', 'b-form_field-required_mark': 'fnews__req',
  'b-input': 'fnews__input', 'b-form_field-message': 'fnews__msg', 'b-sr_only': 'sr-only', 'frc-captcha': 'fnews__captcha', 'b-newsletters-submit': 'fnews__submit',
  'b-newsletters-message_container': 'fnews__messages', 'b-button': 'btn', 'b-newsletters-signup_title': 'flyin__title',
})($('#footercontent form.b-newsletters').first()).replace('<form ', '<form novalidate ');
const footHidden = (sel) => `<div class="ftr__dup" hidden>${clean({ 'b-sr_only': 'sr-only' })($(sel).first())}</div>`;
const footnote = $('.m-footer-footnote').first();
const notes = footnote.find('p.b-copyright > span').map((i, s) => $(s).html().replace(/\s+/g, ' ').trim()).get();
const footer = `
  <footer class="ftr" id="footercontent">
    <h2 class="sr-only">Footer</h2>
    <div class="ftr__region ftr__region--1">
      <div class="ftr__inner ftr__top">
        <div class="fnews">
          <h3 class="fhead__title">Newsletter</h3>
          ${newsForm}
        </div>
        <div class="fstore">
          <h2 class="fhead__title">Filiale finden</h2>
          <p class="fhead__copy">Finde eine BIRKENSTOCK Filiale</p>
          <a class="fstore__btn" href="https://www.birkenstock.com/de/storelocator/">${svg(ICON.store)} Zur Filial-Suche</a>
        </div>
        ${footHidden('.b-footer-region.m-1 .b-footer-content > .m-footer-payments')}${footHidden('.b-footer-region.m-1 .m-footer-social')}
        <div class="fservices">
          <h2 class="fhead__title fhead__title--svc">Zahlungsmethoden¹</h2>
          <ul class="fservices__list">${['visa:Visa', 'mc:MasterCard', 'amex:American Express', 'paypal:PayPal', 'applepay:ApplePay', 'klarna:Klarna'].map((x) => { const [k, n] = x.split(':'); return `<li><i class="ficon ficon--${k}" aria-label="${n}" role="img"></i></li>`; }).join('')}</ul>
          <h2 class="fhead__title fhead__title--svc">Versand mit</h2>
          <ul class="fservices__list">${['dhl:DHL', 'hermes:Hermes'].map((x) => { const [k, n] = x.split(':'); return `<li><i class="ficon ficon--${k}" aria-label="${n}" role="img"></i></li>`; }).join('')}</ul>
        </div>
      </div>
    </div>
    <div class="ftr__region ftr__region--2">
      <div class="ftr__inner ftr__mid">
        <div class="fnav">${fcols.map((c) => `
          <div class="fnav__col${c.heading === 'Rechtliches' ? ' is-open' : ''}">
            <h3 class="fnav__title"><button type="button" class="fnav__toggle" aria-expanded="${c.heading === 'Rechtliches'}"><span>${esc(c.heading)}</span></button><span class="fnav__heading">${esc(c.heading)}</span></h3>
            <ul class="fnav__list">${c.items.map(navItem).join('')}</ul>
          </div>`).join('')}
        </div>${social('desk')}
      </div>
    </div>
    <div class="ftr__region ftr__region--3">
      <div class="ftr__inner ftr__info">
        <div class="fcountry"><button class="fcountry__btn" type="button" aria-label="Land oder Sprache ändern, Deutschland/Deutsch sind derzeit ausgewählt"><span class="fcountry__flag"><img src="${media('flag-de-8a4082.svg')}" width="24" height="20" alt="" role="presentation"></span><span class="fcountry__locale"><span>Deutschland</span><span>Deutsch</span></span><span class="fcountry__chev">${svg(ICON.chevron)}</span></button></div>
        <div class="flogo" aria-label="Logo"><i class="ficon ficon--logo" aria-hidden="true"></i></div>${social('mob')}
        <div class="fsecure"><i class="ficon ficon--ssl" aria-hidden="true"></i></div>
      </div>
      <p class="fcopy"><span>© 2026 BIRKENSTOCK Europe GmbH</span></p>
      <div class="fnotes"><p>${notes.map((n) => `<span>${n}</span>`).join('<br><br>')}</p></div>
    </div>
  </footer>`;

const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta property="og:title" content="${esc(page.og?.title || page.title)}">
  <meta property="og:description" content="${esc(page.og?.description || page.description)}">
  <meta property="og:type" content="${esc(page.og?.type || 'website')}">
  <link rel="icon" href="../current/assets/favicon.png">
  <link rel="stylesheet" href="de-proposed.css">
</head>
<body>
  <a class="sr-only" href="#maincontent">Zum Inhalt springen</a>
${header}
${main}
${footer}
  <button class="to-top" type="button" aria-label="Back to top">${svg(143)}</button>
  <script src="de-proposed.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(`${OUT}/de-proposed.html`, html);
console.log(`render: ${OUT}/de-proposed.html ${html.length} bytes; menu ${menu.length}; footer cols ${fcols.length}`);
