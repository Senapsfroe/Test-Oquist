export const CYL_TRAVEL = 140;
export const shouldAnimate = (mq: { matches: boolean }) => !mq.matches;

/** Sätter .js-motion på <html> och startar avslöjanden + cylinder-fallback. */
export function initMotion(): void {
  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!shouldAnimate(mq)) return;
  root.classList.add('js-motion');

  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => io.observe(el));

  // Lagerband: dubblera listan (dold för skärmläsare) och starta loopen
  document.querySelectorAll<HTMLElement>('.marquee').forEach((m) => {
    const ul = m.querySelector('ul');
    if (!ul) return;
    [...ul.children].forEach((li) => { const c = li.cloneNode(true) as HTMLElement; c.setAttribute('aria-hidden', 'true'); ul.appendChild(c); });
    m.classList.add('is-ready');
  });

  // Card spotlight: skenet följer pekaren
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element)?.closest?.('.card') as HTMLElement | null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // Svetslågan: tänds när sömmen syns och tänds igen om man scrollar tillbaka
  const welds = document.querySelectorAll<HTMLElement>('.weld');
  const wo = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting && document.visibilityState === 'visible') {
        el.classList.remove('is-lit'); void el.offsetWidth; el.classList.add('is-lit');
      } else if (!e.isIntersecting) el.classList.remove('is-lit');
    }
  }, { threshold: 0.6 });
  welds.forEach((el) => wo.observe(el));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    welds.forEach((el) => { if (!el.classList.contains('is-lit') && el.getBoundingClientRect().top < innerHeight) el.classList.add('is-lit'); });
  });

  // Fallback för webbläsare utan scroll-driven animations
  const services = document.querySelector<HTMLElement>('.services');
  if (services && !CSS.supports('animation-timeline: view()')) {
    const rod = services.querySelector<SVGGElement>('.cyl__rodgroup');
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = services.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
      rod?.style.setProperty('--cyl', `${Math.round(p * CYL_TRAVEL)}px`);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
