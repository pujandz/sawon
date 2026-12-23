'use client';

import { useState } from 'react';

type Props = { drawing: string; drawingSet: string; photo: string; alt: string; width: number; height: number; sizes: string; className?: string };

/** The portrait: an engraved drawing first, the real photo under the pointer. On a touch screen a tap swaps them. */
export function PortraitSwap({ drawing, drawingSet, photo, alt, width, height, sizes, className = '' }: Props) {
  const [real, setReal] = useState(false);
  const tap = () => { if (window.matchMedia('(hover: none)').matches) setReal((r) => !r); };
  return (
    <span className={`pt-sw ${className}`} data-real={real || undefined} onClick={tap}>
      {/* line art has to reach the screen untouched: the resizing service would blur the hatching */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pt-p" src={photo} alt="" width={width} height={height} decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pt-d" src={drawing} srcSet={drawingSet} sizes={sizes} alt={alt} width={width} height={height} decoding="async" fetchPriority="high" />
    </span>
  );
}
