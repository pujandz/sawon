'use client';

import { useGSAP } from '@gsap/react';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { headlines, reveal } from '@/motion/effects';
import { gsap } from '@/motion/gsap';
import { startScroll } from '@/motion/scroll';

gsap.registerPlugin(useGSAP);

/** Smooth scrolling and reveals for the case pages and the About page. */
export function PageMotion() {
  const path = usePathname();
  useEffect(() => startScroll().stop, []);
  useGSAP(() => { reveal(document); headlines(document, 'main h1'); }, { dependencies: [path], revertOnUpdate: true });
  return null;
}
