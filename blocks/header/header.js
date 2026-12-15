/**
 * header — BIRKENSTOCK chrome: search, logo, account icons, mega menu, promo line, drawer.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const desktop = window.matchMedia('(width >= 1180px)');
const PROMO_MS = 5000;

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function ico(name) {
  return el('span', `hdr-ico hdr-ico-${name}`, { 'aria-hidden': 'true' });
}

/** a header icon as an image of the live vector (icons/) */
function img(name, width, height) {
  return el('img', `hdr-img hdr-img-${name}`, {
    src: `${window.hlx?.codeBasePath || ''}/icons/${name}.svg`, alt: '', width, height,
  });
}

/** the content wrapper of each /nav section, in authored order */
function sectionsOf(fragment) {
  return [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper') || s);
}

/** drop the button decoration decorateButtons() put on a nav lead link */
function unbutton(a) {
  const wrap = a.closest('p.button-wrapper');
  if (wrap) wrap.classList.remove('button-wrapper');
  a.classList.remove('button', 'primary', 'secondary', 'accent');
}

/** the lead link of a list item: never one inside its nested list */
function leadOf(li) {
  return [...li.querySelectorAll('a')].find((a) => a.closest('li') === li) || null;
}

/** marked with <strong> (or buttonized from it on the delivered page) */
function isMarked(a, mark, cls) {
  return !!a && (!!a.closest(mark) || a.classList.contains(cls));
}

/** move each item's picture into its link (Top Styles thumbnails) */
function slotThumbs(list) {
  list.querySelectorAll(':scope > li').forEach((li) => {
    const pic = li.querySelector(':scope > picture, :scope > img, :scope > p > picture');
    const a = leadOf(li);
    if (pic && a) {
      const holder = pic.parentElement;
      a.prepend(pic);
      if (holder !== li && holder.tagName === 'P' && !holder.textContent.trim()) {
        holder.replaceWith(...holder.childNodes);
      }
    }
  });
}

function decorateFlyout(top) {
  const sub = top.querySelector(':scope > ul');
  if (!sub) return;
  const fly = el('div', 'hdr-flyout');
  sub.classList.add('hdr-flyout-list');
  top.append(fly);
  fly.append(sub);
  slotThumbs(sub);
  [...sub.children].forEach((li) => {
    const nested = li.querySelector(':scope > ul');
    const lead = leadOf(li);
    const head = isMarked(lead, 'strong', 'primary');
    if (lead) unbutton(lead);
    if (!nested) return;
    slotThumbs(nested);
    if (lead) {
      li.classList.add('hdr-group', head ? 'is-head' : 'is-plain');
    } else {
      // a text lead (no link): the Top-Styles models strip, shown under the columns
      const models = el('div', 'hdr-models');
      li.classList.add('hdr-group', 'is-models');
      const list = el('ul', 'hdr-models-list');
      fly.append(models);
      models.append(list);
      list.append(li);
    }
  });
}

function decorateMenu(lists) {
  lists.forEach((ul) => {
    ul.classList.add('hdr-menu-list');
    [...ul.children].forEach((li) => {
      li.classList.add('hdr-menu-item');
      const lead = leadOf(li);
      if (lead) {
        if (isMarked(lead, 'em', 'secondary')) li.classList.add('is-accent');
        unbutton(lead);
        lead.classList.add('hdr-menu-link');
      }
      decorateFlyout(li);
      if (lead && li.querySelector('.hdr-flyout')) {
        lead.setAttribute('aria-haspopup', 'true');
        lead.setAttribute('aria-expanded', 'false');
        // hover state is desktop-only; in the drawer the sub-panel click path owns aria-expanded
        li.addEventListener('mouseenter', () => {
          if (desktop.matches) lead.setAttribute('aria-expanded', 'true');
        });
        li.addEventListener('mouseleave', () => {
          if (desktop.matches) lead.setAttribute('aria-expanded', 'false');
        });
        const chev = ico('chevron-right');
        chev.classList.add('hdr-menu-chev');
        lead.after(chev);
      }
    });
  });
}

function buildPromo(wrapper) {
  const promo = el('div', 'promo', { 'aria-roledescription': 'carousel', 'aria-label': 'Promotion line' });
  const track = el('div', 'promo-track');
  const list = wrapper?.querySelector('ul');
  if (!list) return null;
  promo.append(track);
  track.append(list);
  const items = [...list.children];
  let cur = 0;
  items.forEach((li, i) => {
    li.classList.add('promo-item');
    li.setAttribute('role', 'group');
    li.setAttribute('aria-label', `${i + 1} of ${items.length}`);
    li.hidden = i !== cur;
  });
  const show = (n) => {
    items[cur].hidden = true;
    cur = (n + items.length) % items.length;
    items[cur].hidden = false;
  };
  if (items.length > 1) {
    const prev = el('button', 'promo-ctrl promo-ctrl-prev', { type: 'button', 'aria-label': 'Vorherige Folie' });
    const next = el('button', 'promo-ctrl promo-ctrl-next', { type: 'button', 'aria-label': 'Nächste Folie' });
    prev.append(ico('chevron-left'));
    next.append(ico('chevron-right'));
    prev.addEventListener('click', () => show(cur - 1));
    next.addEventListener('click', () => show(cur + 1));
    promo.append(prev, next);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = setInterval(() => {
        if (!promo.isConnected) clearInterval(timer);
        else show(cur + 1);
      }, PROMO_MS);
    }
  }
  return promo;
}

function buildSearch(wrapper) {
  const search = el('div', 'hdr-search', { role: 'search' });
  const toggle = el('div', 'hdr-search-toggle');
  const label = wrapper?.querySelector('p');
  const btn = el('button', 'hdr-search-btn', {
    type: 'button', 'aria-label': 'Suche', 'aria-expanded': 'false', 'aria-controls': 'hdr-search-panel',
  });
  const iconBox = el('span', 'hdr-search-icon');
  iconBox.append(img('search', 20, 24));
  if (label) toggle.append(label);
  toggle.append(iconBox);
  search.append(toggle, btn);

  const panel = el('div', 'hdr-search-panel', {
    id: 'hdr-search-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Suche',
  });
  const box = el('div', 'hdr-search-box');
  const form = el('form', 'hdr-search-form', { action: 'https://www.birkenstock.com/de/search', method: 'get' });
  const back = el('button', 'hdr-search-back', { type: 'button', 'aria-label': 'Abbrechen' });
  back.append(ico('chevron-left'));
  const input = el('input', 'hdr-search-input', {
    type: 'search',
    name: 'q',
    autocomplete: 'off',
    'aria-label': 'Suchbegriff',
    placeholder: label ? label.textContent : '',
  });
  const submit = el('button', 'hdr-search-submit', { type: 'submit', 'aria-label': 'Search' });
  submit.append(ico('search'));
  form.append(back, input, submit);
  const terms = el('div', 'hdr-search-terms');
  // the remaining authored nodes: the "popular terms" label and the term list
  [...(wrapper?.children || [])].forEach((n) => terms.append(n));
  box.append(form, terms);
  // the dimmed page behind the overlay closes it (pointer only; Escape and Abbrechen for keys)
  const backdrop = el('button', 'hdr-search-backdrop', { type: 'button', tabindex: '-1', 'aria-label': 'Abbrechen' });
  panel.append(backdrop, box);

  const isOpen = () => panel.classList.contains('is-open');
  const close = () => {
    if (!isOpen()) return;
    panel.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('hdr-locked');
    btn.focus();
  };
  btn.addEventListener('click', () => {
    panel.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('hdr-locked');
    requestAnimationFrame(() => input.focus({ preventScroll: true }));
  });
  back.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.isConnected) close();
  });
  return { search, panel };
}

function setupDrawer(hdr, burger, panel) {
  const sub = panel.querySelector('.hdr-sub');
  const subTitle = sub.querySelector('.hdr-subhead-title');
  const subBody = sub.querySelector('.hdr-sub-body');
  let active = null;
  const closeSub = () => {
    if (!active) return;
    // the flyout goes back into its menu item
    const fly = subBody.querySelector('.hdr-flyout');
    if (fly) active.append(fly);
    const lead = active.querySelector('.hdr-menu-link');
    lead?.setAttribute('aria-expanded', 'false');
    lead?.focus({ preventScroll: true });
    active = null;
    panel.classList.remove('is-sub');
    subTitle.replaceChildren();
  };
  const toggle = (open) => {
    if (!open) closeSub();
    hdr.classList.toggle('is-drawer-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('hdr-locked', open);
    if (open) requestAnimationFrame(() => panel.querySelector('.hdr-close')?.focus({ preventScroll: true }));
  };
  burger.addEventListener('click', () => toggle(true));
  panel.querySelectorAll('.hdr-close').forEach((btn) => btn.addEventListener('click', () => {
    toggle(false);
    burger.focus();
  }));
  sub.querySelector('.hdr-back').addEventListener('click', closeSub);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && active && panel.isConnected) closeSub();
  });
  panel.querySelectorAll('.hdr-menu-item').forEach((li) => {
    const lead = li.querySelector('.hdr-menu-link');
    if (!lead || !li.querySelector('.hdr-flyout')) return;
    lead.addEventListener('click', (e) => {
      if (desktop.matches) return;
      e.preventDefault();
      closeSub();
      active = li;
      lead.setAttribute('aria-expanded', 'true');
      subBody.append(li.querySelector('.hdr-flyout'));
      panel.classList.add('is-sub');
      // presentational copy of the item label for the sub-panel title (EW4: no indices)
      const title = lead.cloneNode(true);
      title.querySelectorAll('[data-prose-index]').forEach((n) => n.removeAttribute('data-prose-index'));
      subTitle.replaceChildren(...title.childNodes);
      requestAnimationFrame(() => sub.querySelector('.hdr-back').focus({ preventScroll: true }));
    });
  });
  desktop.addEventListener('change', () => toggle(false));
}

/** tool links: live names in aria-label, the authored label shown (desktop) but aria-hidden */
const TOOL_NAMES = {
  wishlist: 'Wunschliste (keine Artikel hinzugefügt)',
  cart: 'Warenkorb - Warenkorb mit 0 Artikel(n) ansehen.',
};

function wrapText(a, className, attrs = {}) {
  const span = el('span', className, attrs);
  [...a.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
    .forEach((n, i) => {
      if (i === 0) n.before(span);
      span.append(n);
    });
  return span;
}

function decorateTools(right) {
  right.querySelectorAll('a').forEach((a) => {
    const icon = [...a.querySelectorAll('.icon')].map((i) => [...i.classList]
      .find((c) => c.startsWith('icon-')))[0]?.slice(5);
    const text = a.textContent;
    const span = wrapText(a, 'hdr-act-text', { 'aria-hidden': 'true' });
    a.setAttribute('aria-label', TOOL_NAMES[icon] || text);
    const sr = el('span', 'sr-only');
    sr.textContent = span.textContent;
    a.append(sr);
  });
}

/**
 * loads and decorates the header from the /nav document
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const [brand, menu, menuExtra, tools, searchSec, promoSec, catSec, acctSec] = sectionsOf(
    fragment,
  );

  const hdr = el('div', 'hdr');
  const inner = el('div', 'hdr-inner');
  const left = el('div', 'hdr-left');
  const burger = el('button', 'hdr-burger', {
    type: 'button', 'aria-label': 'Show navigation', 'aria-expanded': 'false', 'aria-controls': 'hdr-panel',
  });
  burger.append(img('burger', 24, 24));
  const { search, panel: searchPanel } = buildSearch(searchSec);
  left.append(burger, search);

  const middle = el('div', 'hdr-middle');
  if (brand) {
    const logo = brand.querySelector('a');
    if (logo) {
      unbutton(logo);
      logo.setAttribute('aria-label', logo.title || logo.textContent);
      // the authored link text stays in the document as the editable name; the live logo shows none
      wrapText(logo, 'hdr-logo-text');
    }
    middle.append(...brand.children);
  }

  const right = el('nav', 'hdr-right', { 'aria-label': 'Kontoaktivitäten und Bestellungen' });
  const rightLabel = el('span', 'sr-only');
  rightLabel.textContent = right.getAttribute('aria-label');
  right.append(rightLabel);
  if (tools) right.append(...tools.children);
  decorateTools(right);
  inner.append(left, middle, right);

  const panel = el('div', 'hdr-panel', { id: 'hdr-panel' });
  const head = el('div', 'hdr-panel-head');
  const headLogo = el('span', 'hdr-panel-logo', { 'aria-hidden': 'true' });
  const closeBtn = () => {
    const b = el('button', 'hdr-close', { type: 'button', 'aria-label': 'Close', title: 'Schließen' });
    b.append(ico('close'));
    return b;
  };
  head.append(headLogo, closeBtn());
  const sub = el('div', 'hdr-sub');
  const subhead = el('div', 'hdr-subhead');
  const back = el('button', 'hdr-back', { type: 'button', 'aria-label': 'Back', title: 'Zurück' });
  back.append(ico('chevron-left'));
  subhead.append(back, el('span', 'hdr-subhead-title'), closeBtn());
  sub.append(subhead, el('div', 'hdr-sub-body'));
  const nav = el('nav', 'hdr-menu', { 'aria-label': 'Main menu.' });
  const lists = [menu, menuExtra].map((w) => w?.querySelector('ul')).filter(Boolean);
  nav.append(...lists);
  decorateMenu(lists);
  const foot = el('div', 'hdr-panel-foot');
  const cats = el('div', 'hdr-cats');
  if (catSec) cats.append(...catSec.children);
  const acct = el('div', 'hdr-acct');
  if (acctSec) acct.append(...acctSec.children);
  foot.append(cats, acct);
  panel.append(head, nav, foot, sub);

  hdr.append(inner, panel);
  const promo = buildPromo(promoSec);
  block.replaceChildren(hdr);
  if (promo) block.append(promo);
  block.append(searchPanel);
  setupDrawer(hdr, burger, panel);
}
