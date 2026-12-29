export const CYL_TRAVEL = 140;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Ett steg närmare målet: ger kolven tröghet. */
export const springStep = (cur: number, target: number, k: number) => (Math.abs(target - cur) < 0.0005 ? target : cur + (target - cur) * k);
/** 0 när cylindern fästs på skärmen, 1 när den släpper: kolven rör sig bara medan den syns stilla. */
export const stickyProgress = (sectionTop: number, sectionH: number, stickyTop: number, elH: number) =>
  clamp((stickyTop - sectionTop) / Math.max(1, sectionH - elH), 0, 1);
/** Index för det värde som ligger närmast y. */
export const nearestIndex = (centers: number[], y: number) =>
  centers.reduce((best, c, i) => (Math.abs(c - y) < Math.abs(centers[best] - y) ? i : best), 0);
/** Lagerbandets grundfart i px/s; skrollfart (px/s) läggs på med faktorn 0,15. */
export const MARQUEE_SPEED = 45;
export function marqueeStep(x: number, dt: number, scrollV: number, half: number): number {
  if (half <= 0) return 0;
  const w = (x - (MARQUEE_SPEED + scrollV * 0.15) * dt) % half; // (-half, half)
  return w > 0 ? w - half : w;
}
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
    // Drivs av skript i stället för CSS: CSS-animationen fryser under skrollning i vissa
    // Chromium-inbäddningar, medan requestAnimationFrame fortsätter.
    let x = 0, half = 0, prev = 0, vis = false, raf = 0, v = 0, sy = scrollY, st = performance.now();
    const measure = () => { half = ul.scrollWidth / 2; };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (prev || now)) / 1000); prev = now;
      v *= 0.9;
      if (!m.matches(':focus-within')) x = marqueeStep(x, dt, v, half);
      ul.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      raf = vis ? requestAnimationFrame(frame) : 0;
    };
    addEventListener('scroll', () => {
      const now = performance.now(), d = (now - st) / 1000;
      if (d > 0) v = Math.max(-3000, Math.min(3000, (scrollY - sy) / d));
      sy = scrollY; st = now;
    }, { passive: true });
    addEventListener('resize', measure, { passive: true });
    new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !raf) { prev = 0; raf = requestAnimationFrame(frame); }
    }).observe(m);
    measure();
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

  // Hydraulcylindern: ett gemensamt värde (--cylp, 0–1) med tröghet styr kolv, manometer,
  // slangflöde, mobilcylinder och vilken tjänst som är tänd.
  const services = document.querySelector<HTMLElement>('.services');
  if (services) {
    const items = [...services.querySelectorAll<HTMLElement>('.service')];
    const desk = services.querySelector<HTMLElement>('.cylinder');
    const deskSvg = desk?.querySelector<SVGSVGElement>('svg');
    const tipEl = desk?.querySelector<SVGElement>('.cyl__rodgroup .cyl__eye');
    const mob = services.querySelector<HTMLElement>('.cylinder-h');
    const cyls = [desk, mob].filter(Boolean) as HTMLElement[];
    let cur = 0, target = 0, raf = 0, last = -1, lastY = scrollY, flowT = 0;
    const isDesk = () => !!desk && desk.offsetParent !== null;
    const pickActive = () => {
      const y = isDesk() && tipEl ? (() => { const r = tipEl.getBoundingClientRect(); return r.top + r.height / 2; })() : innerHeight * 0.45;
      const i = nearestIndex(items.map((el) => { const r = el.getBoundingClientRect(); return (r.top + r.bottom) / 2; }), y);
      if (i !== last) { items.forEach((el, n) => el.classList.toggle('is-active', n === i)); last = i; }
    };
    const tick = () => {
      cur = springStep(cur, target, 0.12);
      cyls.forEach((el) => el.style.setProperty('--cylp', cur.toFixed(4)));
      pickActive();
      raf = cur !== target ? requestAnimationFrame(tick) : 0;
    };
    const measure = () => {
      const r = services.getBoundingClientRect();
      const el = isDesk() ? deskSvg : mob;
      if (!el) return;
      target = stickyProgress(r.top, r.height, parseFloat(getComputedStyle(el).top) || 0, el.getBoundingClientRect().height);
    };
    addEventListener('scroll', () => {
      measure();
      services.dataset.dir = scrollY > lastY ? 'out' : 'in';
      lastY = scrollY;
      services.classList.add('is-flowing');
      clearTimeout(flowT);
      flowT = window.setTimeout(() => services.classList.remove('is-flowing'), 250);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    addEventListener('resize', () => { measure(); if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    measure(); tick();
  }
}
