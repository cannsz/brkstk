/**
 * hero — full-bleed campaign image with an overlaid heading stack (source .component-hero).
 * Decode tier: template-slotted (prototype section .hero; schema stardust/eds-schema/de.json).
 *
 * Authoring rows (classified by content, never by index):
 *   1. desktop picture | mobile picture (optional — art direction below 768px)
 *   2. link — the image's click target, authored as a bare URL link
 *   3. eyebrow <p> (before the heading), <h2> headline, text <p> (after the heading),
 *      CTA paragraphs — <strong><a> (outline button)
 *
 * @variants block class: tall (613px desktop image; default 450px)
 * @ew-exempt <p> media link (row 2) — the image's link target, never displayed
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

const text = (el) => (el ? el.textContent.trim() : '');

/** a bare URL link: the paragraph holds one <a> whose text is its own href */
function isUrlLink(p) {
  const a = p.querySelector('a[href]');
  if (!a || p.querySelector('strong, em, picture, img')) return false;
  if (text(p) !== text(a)) return false;
  return /^https?:\/\//.test(text(a)) || text(a) === a.getAttribute('href');
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-content')) return;
  const pictures = [...block.querySelectorAll('picture')];
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img'));
  const linkPara = paras.find(isUrlLink);
  const ctas = paras.filter((p) => p !== linkPara && p.querySelector('a'));
  const plain = paras.filter((p) => p !== linkPara && !p.querySelector('a'));
  const all = [...block.querySelectorAll('*')];
  const follows = (p) => heading && all.indexOf(p) > all.indexOf(heading);
  const eyebrow = plain.find((p) => !follows(p));
  const lede = plain.filter((p) => follows(p));

  const media = document.createElement('a');
  media.className = 'hero-media';
  media.tabIndex = -1;
  media.setAttribute('aria-hidden', 'true');
  const href = linkPara ? linkPara.querySelector('a').href : ctas[0]?.querySelector('a')?.href;
  if (href) media.href = href;
  if (heading) media.setAttribute('aria-label', text(heading));
  pictures.forEach((pic, i) => media.append(wrapNode(pic, i ? 'hero-pic-mobile' : 'hero-pic')));
  if (pictures.length > 1) media.classList.add('has-mobile');

  const head = document.createElement('div');
  head.className = 'heading';
  if (eyebrow) head.append(wrapNode(eyebrow, 'heading-over'));
  head.append(wrapNode(heading, 'heading-title'));
  if (lede.length) {
    const t = wrapNode(null, 'heading-text');
    t.append(...lede);
    head.append(t);
  }

  const content = document.createElement('div');
  content.className = 'hero-content';
  content.append(head);
  if (ctas.length) {
    const actions = wrapNode(null, 'hero-ctas');
    actions.append(...ctas);
    content.append(actions);
  }

  // leftovers: any authored element no slot consumed stays visible inside the content stack
  const used = new Set([...pictures, heading, linkPara, ...ctas, ...plain]);
  const rest = [...block.querySelectorAll(':scope > div > div > *')]
    .filter((n) => !used.has(n) && (n.textContent.trim() || n.querySelector('img')));
  if (rest.length) content.append(...rest);

  if (linkPara) linkPara.remove();
  block.replaceChildren(media, content);
}
