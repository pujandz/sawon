'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, type ReactNode } from 'react';

let visited = false;

/** Moving between pages slides the new sheet in. The first page a visitor lands on is shown at once, with nothing hidden in its HTML. */
export default function Template({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  useEffect(() => { visited = true; }, []);
  return <motion.div initial={visited && !still ? { opacity: 0, y: 26 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}
