export const CYL_TRAVEL = 140;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Ett steg närmare målet: ger kolven tröghet. */
export const springStep = (cur: number, target: number, k: number) => (Math.abs(target - cur) < 0.0005 ? target : cur + (target - cur) * k);
/** 0 när sektionen precis når 60 % av skärmhöjden, 1 när den passerat. */
export const progressFor = (top: number, height: number, vh: number) => clamp((vh * 0.6 - top) / height, 0, 1);
/** Vilken tjänst kolven pekar på. */
export const activeIndex = (p: number, n: number) => clamp(Math.floor(p * n), 0, n - 1);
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

  // Hydraulcylindern: ett gemensamt värde (--cylp, 0–1) med tröghet styr kolv, manometer,
  // slangflöde, mobilcylinder och vilken tjänst som är tänd.
  const services = document.querySelector<HTMLElement>('.services');
  if (services) {
    const items = [...services.querySelectorAll<HTMLElement>('.service')];
    let cur = 0, target = 0, raf = 0, last = -1, lastY = scrollY, flowT = 0;
    const tick = () => {
      cur = springStep(cur, target, 0.12);
      services.style.setProperty('--cylp', cur.toFixed(4));
      const i = activeIndex(cur, items.length);
      if (i !== last) { items.forEach((el, n) => el.classList.toggle('is-active', n === i)); last = i; }
      raf = cur !== target ? requestAnimationFrame(tick) : 0;
    };
    const measure = () => { const r = services.getBoundingClientRect(); target = progressFor(r.top, r.height, innerHeight); };
    addEventListener('scroll', () => {
      measure();
      services.dataset.dir = scrollY > lastY ? 'out' : 'in';
      lastY = scrollY;
      services.classList.add('is-flowing');
      clearTimeout(flowT);
      flowT = window.setTimeout(() => services.classList.remove('is-flowing'), 250);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    measure(); tick();
  }
}
