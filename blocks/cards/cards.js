/**
 * cards — distribution grid of image cards (source .l-distribution / component-card).
 * Decode tier: reconstructive (repeat group; schema stardust/eds-schema/de.json, ARTICLE.card).
 *
 * Authoring rows:
 *   head (optional) — rows without an image: the section title <h2>
 *   one row per card — picture | <h3> title (optional), text <p> (optional),
 *     CTA paragraph: <strong><a> outline button or <em><a> text link
 *   The flattened shape (one cell holding every card) is segmented on the pictures.
 *
 * @variants block class: mcol (two columns on phones) | continued (a grid without a head)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

const isMedia = (el) => el.matches('picture, img') || el.querySelector('picture, img');

/** every authored element of a row, a lone <p><picture> unwrapped to the picture */
function collect(row) {
  const out = [];
  row.querySelectorAll(':scope > div').forEach((cell) => {
    [...cell.children].forEach((child) => {
      const pic = child.matches('p') && child.querySelector('picture');
      out.push(pic && !child.textContent.trim() ? pic : child);
    });
  });
  return out;
}

function buildCard(nodes) {
  const card = document.createElement('article');
  card.className = 'card';
  const media = nodes.find(isMedia);
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const ctas = nodes.filter((n) => n !== media && n !== heading && n.querySelector('a'));
  const texts = nodes.filter((n) => n !== media && n !== heading && !ctas.includes(n));
  const href = ctas[0]?.querySelector('a')?.href;

  if (media) {
    const pic = media.matches('picture, img') ? media : media.querySelector('picture');
    const link = document.createElement('a');
    link.className = 'card-media';
    if (href) link.href = href;
    link.tabIndex = 0;
    link.setAttribute('aria-hidden', 'true');
    const alt = pic.querySelector('img')?.alt || pic.alt || '';
    if (alt) link.setAttribute('aria-label', alt.toLowerCase());
    const fig = document.createElement('figure');
    if (alt) fig.setAttribute('aria-label', alt.toLowerCase());
    fig.append(pic);
    link.append(fig);
    card.append(link);
  }

  const body = wrapNode(null, 'card-body');
  if (heading || texts.length) {
    const head = wrapNode(null, 'card-heading');
    if (heading) head.append(wrapNode(heading, 'card-title'));
    if (texts.length) {
      const t = wrapNode(null, 'card-text');
      t.append(...texts);
      head.append(t);
    }
    body.append(head);
  }
  if (ctas.length) {
    const actions = wrapNode(null, 'card-cta');
    actions.append(...ctas);
    if (ctas.some((p) => p.querySelector('a.secondary, em a'))) actions.classList.add('is-link');
    body.append(actions);
  }
  card.append(body);
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .cards-grid')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const headNodes = [];
  const groups = [];
  rows.forEach((row) => {
    const nodes = collect(row);
    if (!nodes.some(isMedia)) {
      if (groups.length) groups[groups.length - 1].push(...nodes);
      else headNodes.push(...nodes);
      return;
    }
    // one row per card; a flattened row holding several cards opens a card per picture
    nodes.forEach((n) => {
      if (isMedia(n) || !groups.length) groups.push([]);
      groups[groups.length - 1].push(n);
    });
  });

  const children = [];
  if (headNodes.length) {
    const head = wrapNode(null, 'cards-heading');
    head.append(...headNodes);
    children.push(head);
  }
  const grid = wrapNode(null, 'cards-grid');
  groups.forEach((g) => grid.append(buildCard(g)));
  children.push(grid);
  block.replaceChildren(...children);
}
