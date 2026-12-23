import { gsap, reduced, ScrollTrigger, SplitText } from './gsap';

const ROWS = '.reg > p, .reg .line, .aw-l, .xl, .lgs .lg, .stamp span, .links a, .stg button, .take .line, .mail, .op, .flow, .cta, .rec, .qa, .tbl tr, .fx .line, .case-cols > div, .case-nums > div';

/** Rows and blocks ease up as they reach the screen, in groups. Only opacity and transform change, so the text stays readable to assistive tools and reachable by keyboard. */
export function reveal(root: ParentNode) {
  if (reduced()) return;
  const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(ROWS)).filter((el) => !el.closest('#work, .case, details') && el.getBoundingClientRect().height > 0);
  const goal = new Map(items.map((el) => [el, Number(getComputedStyle(el).opacity) || 1]));
  gsap.set(items, { opacity: 0, y: 22 });
  ScrollTrigger.batch(items, {
    start: 'top 92%', once: true, interval: 0.08, batchMax: 9,
    onEnter: (batch) => gsap.to(batch, { opacity: (_: number, el: HTMLElement) => goal.get(el) ?? 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.06, overwrite: true, clearProps: 'opacity,transform' }),
  });
}

/** Headlines rise line by line. SplitText keeps the full sentence for screen readers and puts the plain text back afterwards. */
export function headlines(root: ParentNode, selector = 'main h3.lead') {
  if (reduced()) return;
  document.fonts.ready.then(() => root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    gsap.from(split.lines, { yPercent: 140, duration: 1.1, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onComplete: () => split.revert() });
  }));
}

/** Layers trail the page by a few pixels. Positions come from ScrollTrigger's own measurements, so nothing is read from the layout while scrolling. */
export function parallax(root: ParentNode) {
  if (reduced()) return;
  const layer = (el: HTMLElement, box: HTMLElement, strength: number, limit: number) => {
    const move = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const place = (st: ScrollTrigger) => { const view = window.innerHeight, height = st.end - st.start - view; move(gsap.utils.clamp(-limit, limit, (st.start + view / 2 + height / 2 - st.scroll()) * strength)); };
    ScrollTrigger.create({ trigger: box, start: 'top bottom', end: 'bottom top', onUpdate: place, onRefresh: place });
  };
  // on a phone the label sits right above its headline, so it stays put there
  if (window.innerWidth > 780) root.querySelectorAll<HTMLElement>('[data-plx]').forEach((el) => { if (el.parentElement) layer(el, el.parentElement, Number(el.dataset.plx) * 0.7, 48); });
  // the film and the ink printed over it drift as one, so rubbing the ink away never shows a double edge
  root.querySelectorAll<HTMLElement>('.op-v video, .op-v .op-ht').forEach((el) => { gsap.set(el, { scale: 1.12 }); if (el.parentElement) layer(el, el.parentElement, -0.06, 60); });
}

/** Underlines the section that is being read. */
export function markSection() {
  const links = gsap.utils.toArray<HTMLAnchorElement>('.bar nav > a[href^="#"]');
  const mark = (k: number) => links.forEach((a, i) => a.classList.toggle('act', i === k));
  links.forEach((a, i) => { const section = document.querySelector(a.hash); if (section) ScrollTrigger.create({ trigger: section, start: 'top 40%', end: 'max', onEnter: () => mark(i), onLeaveBack: () => mark(i - 1) }); });
}

/** The sheet grows while it prints (receipt, open rows): measure again once the height settles. */
export function keepMeasured() {
  let height = document.body.scrollHeight;
  const again = gsap.delayedCall(0.4, () => ScrollTrigger.refresh()).pause();
  const watch = new ResizeObserver(() => { if (Math.abs(document.body.scrollHeight - height) < 2) return; height = document.body.scrollHeight; again.restart(true); });
  watch.observe(document.body);
  return () => { watch.disconnect(); again.kill(); };
}
