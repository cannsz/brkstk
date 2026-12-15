/**
 * footer — BIRKENSTOCK footer: newsletter, stores, payment, link columns, social, country, legal.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const desktop = window.matchMedia('(width >= 768px)');

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function icon(name, width, height) {
  return el('img', `ficon-img ficon-img-${name}`, {
    src: `${window.hlx?.codeBasePath || ''}/icons/${name}.svg`, alt: '', width, height,
  });
}

/** keep authored text in the document but out of view; the name moves to aria-label */
function nameFromText(node, attrs = {}) {
  const span = el('span', 'f-name');
  span.append(...node.childNodes);
  node.append(span);
  node.setAttribute('aria-label', span.textContent.trim());
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
}

/** move every child of a section wrapper into a target */
function moveAll(from, to) {
  if (from) to.append(...from.children);
  return to;
}

function buildNewsletter(wrap) {
  const box = el('div', 'fnews');
  if (!wrap) return box;
  const [title, copy, label] = [wrap.querySelector('h2, h3, h4'), ...wrap.querySelectorAll('p')];
  if (title) box.append(title);
  if (copy) box.append(moveAll({ children: [copy] }, el('div', 'fnews-copy')));
  const form = el('form', 'fnews-form', { novalidate: '', 'aria-label': 'Sign up for our newsletter' });
  const field = el('div', 'fnews-field');
  const input = el('input', 'fnews-input', {
    type: 'email', name: 'email', id: 'fnews-email', required: '', autocomplete: 'email',
  });
  const labelBox = el('label', 'fnews-label', { for: 'fnews-email' });
  if (label) labelBox.append(label);
  const req = el('span', 'fnews-req');
  req.textContent = '*';
  labelBox.append(req);
  field.append(input, labelBox);
  form.append(field);
  input.addEventListener('input', () => field.classList.toggle('is-filled', !!input.value));
  form.addEventListener('submit', (e) => {
    // the newsletter service is a dynamics item; the form never posts to a third party here
    e.preventDefault();
    input.reportValidity();
  });
  box.append(form);
  return box;
}

function buildColumns(wrap) {
  const fnav = el('div', 'fnav');
  if (!wrap) return fnav;
  let col = null;
  [...wrap.children].forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName)) {
      col = el('div', 'fnav-col');
      const title = el('div', 'fnav-title');
      const toggle = el('button', 'fnav-toggle', { type: 'button', 'aria-expanded': 'false' });
      toggle.setAttribute('aria-label', node.textContent);
      title.append(node, toggle);
      col.append(title);
      fnav.append(col);
      // a heading authored in italics starts expanded on phones
      if (node.querySelector('em')) {
        col.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
      }
      title.addEventListener('click', () => {
        const open = col.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    } else if (col) {
      col.append(node);
    } else {
      fnav.append(node);
    }
  });
  fnav.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.href, window.location);
    if (url.hash === '#cookie-settings') {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        window.UC_UI?.showSecondLayer?.();
      });
      return;
    }
    if (url.origin !== window.location.origin && url.hostname !== 'www.birkenstock.com') {
      a.target = '_blank';
      a.rel = 'noopener';
      const sr = el('span', 'sr-only');
      sr.textContent = 'Opens in a new tab';
      a.append(icon('external', 24, 24), sr);
    }
  });
  return fnav;
}

function buildCountry(wrap) {
  const box = el('div', 'fcountry');
  const btn = el('div', 'fcountry-btn');
  const flag = el('span', 'fcountry-flag');
  const locale = el('span', 'fcountry-locale');
  const chev = el('span', 'fcountry-chev');
  chev.append(icon('chevron-right', 24, 24));
  if (wrap) {
    [...wrap.children].forEach((p) => {
      if (p.querySelector('picture, img')) flag.append(p);
      else locale.append(p);
    });
  }
  btn.append(flag, locale, chev);
  box.append(btn);
  return box;
}

function backToTop() {
  const btn = el('button', 'to-top', { type: 'button', 'aria-label': 'Back to top' });
  const sync = () => btn.classList.toggle('is-shown', window.scrollY > window.innerHeight);
  window.addEventListener('scroll', sync, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  sync();
  return btn;
}

/**
 * loads and decorates the footer from the /footer document
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const [news, store, services, columns, social, country, legal] = [
    ...fragment.querySelectorAll(':scope > .section'),
  ].map((s) => s.querySelector('.default-content-wrapper') || s);

  const fsocial = moveAll(social, el('div', 'fsocial'));
  fsocial.querySelectorAll('a').forEach((a) => nameFromText(a));
  const fservices = moveAll(services, el('div', 'fservices'));
  // payment / shipping marks: the authored name paints its logo (source sprite) as an image role
  fservices.querySelectorAll('li').forEach((li) => {
    const slug = li.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    li.classList.add('ficon', `ficon-${slug}`);
    nameFromText(li, { role: 'img' });
  });
  const legalBox = moveAll(legal, el('div', 'flegal'));
  // footnotes: one span per run (sup + text up to a line break), as on the source
  legalBox.querySelectorAll('p').forEach((p) => {
    if (!p.querySelector('sup')) return;
    let run = null;
    [...p.childNodes].forEach((n) => {
      if (n.nodeName === 'BR') {
        run = null;
        return;
      }
      if (!run) {
        run = el('span', 'fnote');
        n.before(run);
      }
      run.append(n);
    });
  });

  const ftr = el('div', 'ftr');
  const r1 = el('div', 'ftr-region ftr-region-1');
  const top = el('div', 'ftr-inner ftr-top');
  top.append(
    buildNewsletter(news),
    moveAll(store, el('div', 'fstore')),
    fservices,
  );
  r1.append(top);

  const r2 = el('div', 'ftr-region ftr-region-2');
  const mid = el('div', 'ftr-inner ftr-mid');
  mid.append(buildColumns(columns), fsocial);
  r2.append(mid);

  const r3 = el('div', 'ftr-region ftr-region-3');
  const info = el('div', 'ftr-inner ftr-info');
  const logo = el('div', 'flogo', { 'aria-label': 'Logo' });
  logo.append(el('i', 'ficon ficon-logo'));
  const secure = el('div', 'fsecure', { 'aria-hidden': 'true' });
  secure.append(el('i', 'ficon ficon-ssl'));
  info.append(buildCountry(country), logo, secure);
  r3.append(info, legalBox);

  // the social block sits beside the columns on wide screens and under the SSL badge on phones
  const placeSocial = () => {
    if (desktop.matches) mid.append(fsocial);
    else secure.after(fsocial);
  };
  placeSocial();
  desktop.addEventListener('change', placeSocial);

  const title = el('h2', 'sr-only');
  title.textContent = 'Footer';
  ftr.append(title, r1, r2, r3);
  block.replaceChildren(ftr, backToTop());
}
