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
