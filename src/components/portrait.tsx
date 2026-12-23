'use client';

import { useEffect, useRef } from 'react';

type Props = { drawing: string; drawingSet: string; photo: string; alt: string; width: number; height: number; sizes: string; className?: string; lazy?: boolean };

const GRID = 64; // the heat map is small and soft; it is stretched over the picture
const WARM = 90; // frames until the ink is back, at one frame every 40 ms

/** The portrait is printed in heat-sensitive ink: rubbing it with the pointer or a finger shows the real photo, then the ink returns. */
export function RubPortrait({ drawing, drawingSet, photo, alt, width, height, sizes, className = '', lazy = false }: Props) {
  const box = useRef<HTMLSpanElement>(null);
  const layer = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current, canvas = layer.current, ctx = canvas?.getContext('2d');
    const heatMap = document.createElement('canvas'), heat = heatMap.getContext('2d');
    if (!el || !canvas || !ctx || !heat) return;
    heatMap.width = heatMap.height = GRID;
    const real = new Image();
    real.src = photo;
    const paper = getComputedStyle(el).backgroundColor;
    let warm = 0, raf = 0, drawn = 0, last: [number, number] | null = null;

    const fit = () => {
      const { offsetWidth: w, offsetHeight: h } = el;
      if (!w || !h) return;
      const k = Math.min(window.devicePixelRatio || 1, 900 / w);
      canvas.width = Math.round(w * k);
      canvas.height = Math.round(h * k);
    };
    const blob = (x: number, y: number) => {
      const r = GRID * 0.22, g = heat.createRadialGradient(x * GRID, y * GRID, 0, x * GRID, y * GRID, r);
      g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(0.55, 'rgba(0,0,0,.165)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      heat.fillStyle = g;
      heat.fillRect(x * GRID - r, y * GRID - r, r * 2, r * 2);
    };
    // the photo, cropped like object-fit: cover, shows only where the ink is warm
    const paint = () => {
      const { width: w, height: h } = canvas, k = Math.max(w / real.naturalWidth, h / real.naturalHeight), pw = real.naturalWidth * k, ph = real.naturalHeight * k;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(real, (w - pw) / 2, (h - ph) / 2, pw, ph);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.globalAlpha = Math.min(1, warm / 25);
      ctx.drawImage(heatMap, 0, 0, w, h);
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - drawn < 40 || !real.complete || !real.naturalWidth) return;
      drawn = t;
      warm--;
      heat.globalCompositeOperation = 'destination-out'; heat.fillStyle = 'rgba(0,0,0,.028)'; heat.fillRect(0, 0, GRID, GRID); heat.globalCompositeOperation = 'source-over';
      if (warm > 0) { paint(); return; }
      cancelAnimationFrame(raf);
      raf = 0;
      heat.clearRect(0, 0, GRID, GRID);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    const rub = (clientX: number, clientY: number) => {
      const r = el.getBoundingClientRect(), x = (clientX - r.left) / r.width, y = (clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { last = null; return; }
      if (last) {
        const [px, py] = last, dx = x - px, dy = y - py, n = Math.min(12, Math.ceil(Math.hypot(dx, dy) / 0.025));
        for (let i = 1; i <= n; i++) blob(px + (dx * i) / n, py + (dy * i) / n);
      } else blob(x, y);
      last = [x, y];
      warm = WARM;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'touch') rub(e.clientX, e.clientY); };
    const touch = (e: TouchEvent) => { if (e.type === 'touchstart') last = null; rub(e.touches[0].clientX, e.touches[0].clientY); };
    const lift = () => { last = null; };

    fit();
    const size = new ResizeObserver(fit);
    size.observe(el);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', lift);
    el.addEventListener('touchstart', touch, { passive: true });
    el.addEventListener('touchmove', touch, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', lift);
      el.removeEventListener('touchstart', touch);
      el.removeEventListener('touchmove', touch);
    };
  }, [photo]);

  return (
    <span className={`pt-sw ${className}`} ref={box}>
      {/* line art has to reach the screen untouched: the resizing service would blur the hatching */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={drawing} srcSet={drawingSet} sizes={sizes} alt={alt} width={width} height={height} decoding="async" {...(lazy ? { loading: 'lazy' } : { fetchPriority: 'high' })} />
      <canvas ref={layer} aria-hidden="true" />
    </span>
  );
}
