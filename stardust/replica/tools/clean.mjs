// Clean re-emit of a captured DOM subtree: semantic tags and content attributes only (text, href,
// aria-*, role, title, alt, form semantics), source classes dropped unless mapped to a prototype class.
// Used for content the page carries but does not show at rest (menu flyouts, drawers, swatch variants):
// the strings stay verbatim, the styling is the prototype's own.
import path from 'node:path';

const DROP = new Set(['script', 'style', 'noscript', 'template', 'link', 'meta', 'iframe', 'object']);
const KEEP_TAGS = new Set(['div', 'section', 'nav', 'ul', 'ol', 'li', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'b', 'strong', 'em', 'i', 'sup', 'sub', 'br', 'img', 'button', 'form', 'input', 'label', 'fieldset', 'legend', 'select', 'option', 'textarea', 'figure', 'figcaption', 'picture', 'header', 'footer', 'article', 'aside', 'small', 'u']);
const ATTRS = ['hidden', 'href', 'aria-label', 'aria-hidden', 'aria-expanded', 'aria-haspopup', 'aria-describedby', 'aria-required', 'aria-live', 'role', 'title', 'alt', 'type', 'name', 'for', 'id', 'value', 'placeholder', 'target', 'rel', 'required', 'checked', 'disabled', 'maxlength', 'autocomplete', 'width', 'height', 'tabindex'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function makeCleaner($, { classMap = {}, media = (u) => u } = {}) {
  const mapClass = (cls) => {
    const out = [];
    for (const c of (cls || '').split(/\s+/)) if (classMap[c]) out.push(classMap[c]);
    return [...new Set(out)].join(' ');
  };
  function attrs(el) {
    const a = el.attribs || {}; const out = [];
    const cls = mapClass(a.class);
    if (cls) out.push(`class="${cls}"`);
    if (/color:\s*#001489/i.test(a.style || '')) out.push('data-accent');
    for (const k of ATTRS) {
      if (a[k] === undefined) continue;
      let v = a[k];
      if (k === 'href' && /^javascript:/i.test(v)) v = '#';
      out.push(v === '' && ['hidden', 'required', 'checked', 'disabled'].includes(k) ? k : `${k}="${esc(v)}"`);
    }
    if (el.name === 'img') {
      const src = a.src || a['data-src'] || '';
      out.push(`src="${esc(media(src))}"`, 'loading="lazy"');
    }
    return out.length ? ' ' + out.join(' ') : '';
  }
  function emit(node) {
    if (node.type === 'text') return esc(node.data.replace(/\s+/g, ' '));
    if (node.type !== 'tag') return '';
    const tag = node.name;
    if (DROP.has(tag)) return '';
    if (tag === 'svg') return $.html(node).replace(/ (class|data-[\w-]+|style|focusable)="[^"]*"/g, '').replace(/\s+/g, ' ');
    if (tag === 'source') return '';
    const inner = (node.children || []).map(emit).join('');
    if (!KEEP_TAGS.has(tag)) return inner.trim() ? `<div${attrs(node)}>${inner}</div>` : '';
    if (tag === 'br' || tag === 'img' || tag === 'input') return `<${tag}${attrs(node)}>`;
    if (tag === 'picture') return inner;
    return `<${tag}${attrs(node)}>${inner}</${tag}>`;
  }
  return (el) => emit(el.type ? el : el[0]);
}

export const basenameOf = (u) => {
  try { return decodeURIComponent(path.basename(new URL(u, 'https://www.birkenstock.com/').pathname)); } catch { return path.basename(u); }
};
