/**
 * seo-text — centred SEO copy with the page's <h1> and a "read more" disclosure
 * (source .b-seo_text / homeSeoShowmore).
 * Decode tier: template-slotted (prototype section .seo; schema stardust/eds-schema/de.json).
 *
 * Authoring rows:
 *   1. <h1> title
 *   2. lead <p> ending in the "read more" link (href "#…more"), then the further <p>s, the last
 *      ending in the "show less" link (href "#…less"); <strong> marks keywords
 *   Without the two links every paragraph shows and nothing collapses.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .seo-box')) return;
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const paras = [...block.querySelectorAll(':scope > div > div > :is(p, ul, ol)')];
  const moreLink = block.querySelector('a[href*="more"]');
  const lessLink = block.querySelector('a[href*="less"]');
  const leadPara = moreLink ? moreLink.closest('p') : paras[0];
  const leadIdx = Math.max(0, paras.indexOf(leadPara));

  const box = wrapNode(null, 'seo-box');
  if (heading) box.append(wrapNode(heading, 'seo-title'));
  const textBox = wrapNode(null, 'seo-copy');
  const lead = wrapNode(null, 'seo-lead');
  lead.append(...paras.slice(0, leadIdx + 1));
  textBox.append(lead);
  const restParas = paras.slice(leadIdx + 1);
  if (restParas.length) {
    const more = wrapNode(null, 'seo-more');
    more.append(...restParas);
    if (moreLink) {
      more.hidden = true;
      moreLink.classList.add('seo-more-link');
      moreLink.setAttribute('aria-expanded', 'false');
      moreLink.addEventListener('click', (e) => {
        e.preventDefault();
        more.hidden = false;
        moreLink.hidden = true;
        moreLink.setAttribute('aria-expanded', 'true');
      });
    }
    if (lessLink) {
      lessLink.addEventListener('click', (e) => {
        e.preventDefault();
        more.hidden = true;
        if (moreLink) {
          moreLink.hidden = false;
          moreLink.setAttribute('aria-expanded', 'false');
          moreLink.focus();
        }
      });
    }
    textBox.append(more);
  }
  box.append(textBox);
  block.replaceChildren(box);
}
