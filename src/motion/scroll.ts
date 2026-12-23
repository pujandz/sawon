import Lenis from 'lenis';
import { gsap, reduced, ScrollTrigger } from './gsap';

/** One clock for everything: GSAP's ticker moves Lenis, Lenis tells ScrollTrigger. Returns null for people who ask for less motion. */
export function startScroll(): { lenis: Lenis | null; stop: () => void } {
  if (reduced()) return { lenis: null, stop: () => {} };
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.3 });
  const frame = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(frame);
  gsap.ticker.lagSmoothing(0);

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.closest('.case')) return;
    const id = link.getAttribute('href') ?? '';
    if (id !== '#top' && (!/^#[\w-]+$/.test(id) || document.getElementById(`case-${id.slice(1)}`))) return;
    const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id);
    if (target === null) return;
    event.preventDefault();
    // phones jump straight to the section: flying through the ink scenes is too heavy for a phone tab
    const how = window.matchMedia('(hover: none)').matches ? { immediate: true } : { duration: 1.6 };
    const strike = id === '#work' ? document.querySelector<HTMLElement>('.strike:not(.strike--out)') : null;
    if (strike) lenis.scrollTo(strike.getBoundingClientRect().top + window.scrollY + strike.offsetHeight - window.innerHeight + 4, how);
    else lenis.scrollTo(target, { offset: target === 0 ? 0 : -56, ...how });
  };
  document.addEventListener('click', onClick);
  return {
    lenis,
    stop: () => { document.removeEventListener('click', onClick); gsap.ticker.remove(frame); lenis.destroy(); },
  };
}
