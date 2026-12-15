// Interaction parity for the de archetype: footer accordions (mobile), SEO "Mehr erfahren".
document.querySelectorAll('.fnav__toggle').forEach((btn) => btn.addEventListener('click', () => {
  const col = btn.closest('.fnav__col');
  btn.setAttribute('aria-expanded', String(col.classList.toggle('is-open')));
}));
const more = document.getElementById('homeSeoShowmore');
document.getElementById('homeSeoShowmorelink')?.addEventListener('click', (e) => {
  e.preventDefault(); more.hidden = false; e.currentTarget.hidden = true;
});
more?.querySelector('.seo__less')?.addEventListener('click', (e) => {
  e.preventDefault(); more.hidden = true; document.getElementById('homeSeoShowmorelink').hidden = false;
});

// slider: the slides fully in view carry the active-slide label (slick's own state)
const labelActiveSlides = () => document.querySelectorAll('.spot__track').forEach((track) => {
  const edge = track.getBoundingClientRect().right + 1;
  track.querySelectorAll('.spot__slide').forEach((s) => {
    if (s.getBoundingClientRect().right <= edge) s.setAttribute('aria-label', 'current active slick slide');
    else s.removeAttribute('aria-label');
  });
});
labelActiveSlides();
window.addEventListener('resize', labelActiveSlides);

// promo line: rotates through its slides (source carousel, autoplay), prev/next controls
const promo = document.querySelector('.promo');
if (promo) {
  const items = [...promo.querySelectorAll('.promo__item')];
  let cur = Math.max(0, items.findIndex((i) => !i.hidden));
  const show = (n) => { items[cur].hidden = true; cur = (n + items.length) % items.length; items[cur].hidden = false; };
  promo.querySelector('.promo__ctrl--prev')?.addEventListener('click', () => show(cur - 1));
  promo.querySelector('.promo__ctrl--next')?.addEventListener('click', () => show(cur + 1));
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => show(cur + 1), 5000);
}

// back-to-top: shown once the page has scrolled (source b-back_to_top, 150 ms fade)
const toTop = document.querySelector('.to-top');
if (toTop) {
  const sync = () => toTop.classList.toggle('is-shown', window.scrollY > window.innerHeight);
  window.addEventListener('scroll', sync, { passive: true }); sync();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
