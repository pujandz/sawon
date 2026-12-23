import type { ReactNode } from 'react';

/** One of the sheet's marks. Decorative unless it gets a label. */
export function Icon({ id, label }: { id: string; label?: string }) {
  return (
    <svg className="ic" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <use href={`#${id}`} />
    </svg>
  );
}

const CODE39: Record<string, string> = {
  0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn',
  A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn', F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn',
  K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn', P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn',
  U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn', Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '*': 'nwnnwnwnn',
};
/** A real Code 39 barcode, drawn on the server. */
export function Barcode({ code, className = 'bc' }: { code: string; className?: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const char of `*${code}*`) {
    [...(CODE39[char] ?? CODE39['-'])].forEach((kind, i) => {
      const w = kind === 'w' ? 2.6 : 1;
      if (i % 2 === 0) bars.push({ x, w });
      x += w;
    });
    x += 1;
  }
  return (
    <svg className={className} data-bc={code} viewBox={`0 0 ${x.toFixed(1)} 10`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b) => <rect key={b.x} x={b.x.toFixed(1)} y="0" width={b.w} height="10" />)}
    </svg>
  );
}

export function JsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}

/** Section number and name at the left edge; drifts a little behind its content. */
export function Side({ n, label, drift = true }: { n: string; label: string; drift?: boolean }) {
  return (
    <div className="reg-side mk" {...(drift ? { 'data-plx': '0.18' } : {})}>
      <div>{n}</div>
      <h2 className="sh">{label}</h2>
    </div>
  );
}

export const Arrow = ({ children }: { children: ReactNode }) => <span aria-hidden="true">{children}</span>;
