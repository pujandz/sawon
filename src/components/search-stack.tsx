'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './search-stack.module.css';

const Scene = dynamic(() => import('./search-stack-scene'), { ssr: false });

/** SEO and AEO as one picture. A flat drawing comes with the page; the 3D version loads only when the reader gets close to it. */
export function SearchStack() {
  const box = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false), [drawn, setDrawn] = useState(false);
  useEffect(() => {
    if (!box.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); watch.disconnect(); } }, { rootMargin: '1800px 0px' });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);
  return (
    <figure ref={box} className={`${styles.figure} my-[34px] border-y border-rule`}>
      <div className={`${styles.stage} relative h-[clamp(250px,34vw,410px)]`} role="img" aria-label="A stack of search results. One page climbs from the bottom to the top, then one passage lifts out of it and lands in an AI answer.">
        <svg className={`${styles.flat} absolute inset-0 size-full`} data-off={drawn || undefined} viewBox="0 0 640 300" aria-hidden="true">
          {[...Array(8).keys()].map((i) => <g key={i} transform={`translate(60 ${26 + i * 32})`}><rect width="250" height="24" className={i ? styles.sheet : styles.top} /><path d="M10 9H96M10 16H190" className={i ? styles.line : styles.topLine} /></g>)}
          <path d="M322 38H388" className={styles.line} /><rect x="400" y="26" width="190" height="128" className={styles.sheet} /><path d="M416 50H540M416 64H560M416 126H520" className={styles.line} /><rect x="416" y="82" width="158" height="26" className={styles.top} />
        </svg>
        {near && <Scene onReady={() => setDrawn(true)} />}
      </div>
      <figcaption className="mk flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-rule py-[10px]"><span>FIG. 04 · SEO: THE PAGE CLIMBS</span><span>AEO: ONE PASSAGE IS QUOTED</span></figcaption>
    </figure>
  );
}
