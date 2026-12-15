/**
 * product-rail — horizontal product rail (source b-carousel m-recently_viewed_products) and,
 * as the `spot` variant, the image + product slider (source "image product slider").
 * Decode tier: reconstructive (repeat group; schema stardust/eds-schema/de.json, DIV.tile /
 * DIV.spot__slide). Products are a settled static snapshot (stardust/dynamic-features.md row 3):
 * the catalogue stays on the commerce platform, links point there.
 *
 * Authoring rows:
 *   head — rows without a product image: the rail title <h2> (+ for `spot`: a picture row,
 *     desktop | mobile, and an <em><a> "discover all" link next to the title)
 *   one row per product — picture | <h3><a> name</a></h3> (rail) or <p><a> name</a></p> (spot),
 *     detail <p>s (material, colour), price <p> (<strong> now, optional <del> before and <em>
 *     saving after) | optional badge list <ul>
 *
 * @variants block class: spot (image + slider layout; default the full-width rail)
 */

const ARROW_LEFT = 'M16.316 20.066a.8.8 0 0 1-1.132 0l-6.793-6.793a1.8 1.8 0 0 1'
  + ' 0-2.546l6.793-6.793a.8.8 0 0 1 1.132 1.132l-6.793 6.793a.2.2 0 0 0 0'
  + ' .283l6.793 6.792a.8.8 0 0 1 0 1.132Z';
const ARROW_RIGHT = 'M7.685 3.934a.8.8 0 0 1 1.13 0l6.794 6.793a1.8 1.8 0 0 1 0 2.546l-6.793'
  + ' 6.793a.8.8 0 1 1-1.131-1.132l6.792-6.793a.2.2 0 0 0 0-.283L7.685 5.066a.8.8 0'
  + ' 0 1 0-1.132Z';
const SPOT_ARROW = 'M7.331 3.58a1.3 1.3 0 011.839 0l6.792 6.794a2.3 2.3 0 010 3.253L9.17'
  + ' 20.419A1.3 1.3 0 017.33 18.58L13.911 12l-6.58-6.58a1.3 1.3 0 010-1.84z';
const HEART = 'M11.993 5.718c-2-2.338-5.333-2.966-7.838-.826s-2.858 5.719-.89 8.25c1.635'
  + ' 2.105 6.585 6.544 8.207 7.98.182.162.272.242.378.274a.506.506 0 0 0 .286'
  + ' 0c.106-.032.197-.112.378-.273 1.623-1.437 6.573-5.876 8.208-7.98 1.967-2.532'
  + ' 1.658-6.133-.89-8.251-2.549-2.118-5.84-1.512-7.839.826Z';
const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function svg(d, {
  w = 24, h = 24, fill = 'currentColor', stroke = null,
} = {}) {
  const s = document.createElementNS(SVG_NS, 'svg');
  s.setAttribute('width', w);
  s.setAttribute('height', h);
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.setAttribute('fill', 'none');
  s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(SVG_NS, 'path');
  p.setAttribute('d', d);
  if (stroke) {
    p.setAttribute('stroke', stroke);
    p.setAttribute('stroke-width', '1.6');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
  } else p.setAttribute('fill', fill);
  s.append(p);
  return s;
}

function wrapNodes(nodes, className) {
  const w = el('div', className);
  w.append(...nodes.filter(Boolean));
  return w;
}

const isMedia = (n) => n.matches('picture, img') || Boolean(n.querySelector('picture, img'));
const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isPrice = (n) => /\d\s*€|€\s*\d/.test(n.textContent) && !n.querySelector('a');

/** the authored elements of each cell, a text-free <p><picture> unwrapped to its picture */
function cellsOf(row) {
  return [...row.querySelectorAll(':scope > div')].map((cell) => [...cell.children].map((c) => {
    const pic = c.matches('p') && c.querySelector('picture');
    return pic && !c.textContent.trim() ? pic : c;
  }));
}

function classify(nodes) {
  const media = nodes.find(isMedia);
  const pic = media && (media.matches('picture, img') ? media : media.querySelector('picture'));
  const badges = nodes.find((n) => n.matches('ul, ol'));
  const rest = nodes.filter((n) => n !== media && n !== badges);
  const title = rest.find((n) => isHeading(n) || n.querySelector('a'));
  const price = rest.find((n) => n !== title && isPrice(n));
  const details = rest.filter((n) => n !== title && n !== price);
  const link = title?.querySelector('a');
  return {
    pic, title, price, details, badges, href: link?.href || '', link,
  };
}

function scroller(track, prev, next) {
  const sync = () => {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };
  const step = (dir) => {
    const item = track.querySelector('[role="listitem"]');
    const w = item ? item.getBoundingClientRect().width : track.clientWidth;
    const n = Math.max(1, Math.floor(track.clientWidth / w));
    track.scrollBy({ left: dir * n * w, behavior: 'smooth' });
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  requestAnimationFrame(sync);
}

function buildTile(p) {
  const tile = el('div', 'tile', { role: 'listitem' });
  if (p.pic) {
    const a = el('a', 'tile-image', { tabindex: '-1', 'aria-hidden': 'true' });
    if (p.href) a.href = p.href;
    a.append(p.pic);
    tile.append(a);
  }
  if (p.title) tile.append(wrapNodes([p.title], 'tile-title'));
  if (p.details.length) tile.append(wrapNodes(p.details, 'tile-aux'));
  if (p.price) {
    const price = wrapNodes([p.price], 'tile-price');
    if (p.price.querySelector('del, s')) price.classList.add('is-sale');
    else {
      // the source's screen-reader label; visually hidden, never displayed copy
      const label = el('span', 'sr-only');
      label.textContent = 'Price:';
      price.prepend(label);
    }
    tile.append(price);
  }
  const wish = el('button', 'tile-wish', {
    type: 'button', 'aria-label': 'Add to Wish List', 'aria-pressed': 'false',
  });
  wish.append(svg(HEART, { w: 24, h: 25, stroke: 'currentColor' }));
  wish.addEventListener('click', () => {
    wish.setAttribute('aria-pressed', String(wish.getAttribute('aria-pressed') !== 'true'));
  });
  tile.append(wish);
  if (p.badges) tile.append(wrapNodes([p.badges], 'tile-badges'));
  return tile;
}

function buildRail(block, head, products) {
  const header = el('div', 'rail-header');
  header.append(wrapNodes(head, 'rail-title'));
  const ctrls = el('div', 'rail-ctrls');
  const prev = el('button', 'rail-ctrl rail-ctrl-prev', { type: 'button', title: 'Zurück' });
  prev.append(svg(ARROW_LEFT));
  const next = el('button', 'rail-ctrl rail-ctrl-next', { type: 'button', title: 'Weiter' });
  next.append(svg(ARROW_RIGHT));
  prev.disabled = true;
  ctrls.append(prev, next);
  header.append(ctrls);
  const track = el('div', 'rail-track', { role: 'list' });
  products.forEach((p) => track.append(buildTile(p)));
  block.replaceChildren(header, track);
  scroller(track, prev, next);
}

function buildSlide(p) {
  const slide = el('div', 'spot-slide', { role: 'listitem' });
  const card = el('a', 'pcard');
  if (p.href) card.href = p.href;
  const label = [p.title, ...p.details].filter(Boolean).map((n) => n.textContent.trim());
  card.setAttribute('aria-label', label.join(', '));
  const fig = el('figure', 'pcard-figure', { 'aria-hidden': 'true' });
  if (p.pic) fig.append(p.pic);
  card.append(fig);
  const details = el('div', 'pcard-details');
  if (p.title) details.append(wrapNodes([p.title], 'pcard-headline'));
  p.details.forEach((d, i) => details.append(wrapNodes([d], i ? 'pcard-color' : 'pcard-sub')));
  if (p.price) details.append(wrapNodes([p.price], 'pcard-price'));
  card.append(details);
  // EW6: the card is the link — unwrap the authored inner anchor after reading its href
  if (p.link) p.link.replaceWith(...p.link.childNodes);
  slide.append(card);
  return slide;
}

function buildSpot(block, headPics, head, products) {
  const media = el('div', 'spot-media');
  headPics.forEach((pic, i) => media.append(wrapNodes([pic], i ? 'spot-pic-mobile' : 'spot-pic')));
  if (headPics.length > 1) media.classList.add('has-mobile');
  const side = el('div', 'spot-side');
  const heading = head.filter(isHeading);
  const ctas = head.filter((n) => !isHeading(n));
  const top = el('div', 'spot-heading');
  top.append(wrapNodes(heading, 'spot-title'));
  if (ctas.length) top.append(wrapNodes(ctas, 'spot-cta'));
  const track = el('div', 'spot-track', { 'aria-label': 'slider', 'aria-live': 'polite' });
  const list = el('div', 'spot-list', { role: 'list' });
  products.forEach((p) => list.append(buildSlide(p)));
  track.append(list);
  const ctrls = el('div', 'spot-ctrls');
  const prev = el('button', 'spot-ctrl spot-ctrl-prev', {
    type: 'button', 'aria-label': 'Vorherige Folie',
  });
  prev.append(svg(SPOT_ARROW, { fill: '#000' }));
  const next = el('button', 'spot-ctrl spot-ctrl-next', {
    type: 'button', 'aria-label': 'Nächste Folie',
  });
  next.append(svg(SPOT_ARROW, { fill: '#000' }));
  prev.disabled = true;
  ctrls.append(prev, next);
  side.append(top, track, ctrls);
  block.replaceChildren(media, side);
  scroller(track, prev, next);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .rail-track, :scope > .spot-side')) return;
  const spot = block.classList.contains('spot');
  const head = [];
  const headPics = [];
  const products = [];
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = cellsOf(row);
    const nodes = cells.flat();
    const hasProduct = nodes.some(isMedia) && nodes.some((n) => !isMedia(n));
    if (!hasProduct) {
      nodes.forEach((n) => {
        if (isMedia(n)) headPics.push(n.matches('picture, img') ? n : n.querySelector('picture'));
        else head.push(n);
      });
      return;
    }
    products.push(classify(nodes));
  });
  if (spot) buildSpot(block, headPics, head, products);
  else buildRail(block, [...headPics, ...head], products);
}
