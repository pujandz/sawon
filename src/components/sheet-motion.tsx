'use client';

import { useEffect } from 'react';
import { asset } from '@/lib/asset';

type Stage = { t: string; d: string; g: string; s: string };
declare global {
  interface Window { __stages?: Stage[]; __ach?: (name: string) => void; __lenis?: unknown }
}
let started = false;

/** Starts everything that moves on the home page, after the page itself is ready. Its code is a separate download. */
export function SheetMotion({ stages }: { stages: Stage[] }) {
  useEffect(() => {
    if (started) return;
    started = true;
    const uncover = () => document.documentElement.classList.remove('boot');
    window.__stages = stages;
    Promise.all([import('@/motion/scroll'), import('@/motion/effects'), import('@/engine/sheet')]).then(([scroll, fx, engine]) => {
      const { lenis } = scroll.startScroll();
      window.__lenis = lenis;
      engine.startSheet({ lenis, asset });
      uncover();
      fx.reveal(document); fx.headlines(document); fx.parallax(document); fx.markSection(); fx.keepMeasured();
    }).catch((error) => { uncover(); console.error(error); });
  }, [stages]);
  return null;
}
