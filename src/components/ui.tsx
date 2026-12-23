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

// Code 128 can hold small letters and dots, so it can carry a web address. Bar and gap widths for the values 0 to 106.
const CODE128 = '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
/** A real Code 128 barcode of any plain text, such as the address of the site. */
export function TextBarcode({ text }: { text: string }) {
  const values = [...text].map((char) => char.charCodeAt(0) - 32), START_B = 104, STOP = 106;
  const check = values.reduce((sum, value, i) => sum + value * (i + 1), START_B) % 103;
  let x = 0, d = '';
  for (const value of [START_B, ...values, check, STOP]) [...CODE128[value]].forEach((width, i) => {
    if (i % 2 === 0) d += `M${x} 0h${width}v10h-${width}z`;
    x += Number(width);
  });
  return <svg viewBox={`0 0 ${x} 10`} preserveAspectRatio="none" aria-hidden="true"><path d={d} /></svg>;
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
