import Image from 'next/image';
import { Fragment, type CSSProperties } from 'react';
import { cases, me, type CaseStudy } from '@/content';
import { asset } from '@/lib/asset';
import { external, n2 } from '@/lib/text';
import { Arrow, Barcode, Icon } from './ui';

export const caseInk = (c: CaseStudy) => ({ '--ink': c.ink, '--ink-t': c.ink, '--rule': `${c.ink}40`, '--field': c.ink }) as CSSProperties;

function Figure({ c, n, alt, caption, wide }: { c: CaseStudy; n: 1 | 2 | 3; alt: string; caption: string; wide?: boolean }) {
  return (
    <figure className={wide ? 'case-fig wide' : 'case-fig'} style={wide ? undefined : { flex: 1.33 }}>
      <Image src={asset(`/media/cases/${c.slug}/0${n}.webp`)} width={wide ? 1600 : 1200} height={wide ? 800 : 900} alt={alt} sizes={wide ? '(max-width: 1320px) 100vw, 1290px' : '(max-width: 780px) 100vw, 640px'} />
      <figcaption className="mk"><span>{caption}</span><span>{wide ? `REF ${c.ref}` : ''}</span></figcaption>
    </figure>
  );
}

/** The same text on the home page's sheet and on the case's own page. */
export function CaseBody({ c, page = false }: { c: CaseStudy; page?: boolean }) {
  const Title = page ? 'h1' : 'h2', Sub = page ? 'h2' : 'h3';
  return (
    <>
      <div className="case-head grid">
        <div className="case-t">
          <div className="mk"><b>FIELD </b><span>{c.kicker}</span></div>
          <Title className="case-h">{c.h.map((line, i) => <Fragment key={line}>{i > 0 && <>{' '}<br /></>}{line}</Fragment>)}</Title>
          <p className="body" style={{ maxWidth: '46ch' }}>{c.intro}</p>
        </div>
        <div className="case-spec mk">
          {c.spec.map(([k, v]) => <div key={k}><b>{k}</b>{' '}<span>{v}</span></div>)}
          <div className="case-bc"><Barcode code={c.ref} /><span>*{c.ref}*</span></div>
        </div>
      </div>
      <div className="case-cols">
        {([['[01] CHALLENGE', c.challenge], ['[02] APPROACH', c.approach], ['[03] RESULT', c.result]] as const).map(([name, text]) => (
          <div key={name}><Sub className="ch"><b className="mk">{name}</b></Sub><p>{text}</p></div>
        ))}
      </div>
      <div className="case-gal">
        <Figure c={c} n={1} wide alt={`${c.name}: ${c.nums.map((n) => `${n[0]} ${n[1].split(' · ')[0].toLowerCase()}`).join(', ')}`} caption="FIG. 01 · RESULT PLATE" />
        <div className="case-row">
          <Figure c={c} n={2} alt={c.art.chart.alt} caption={`FIG. 02 · ${c.art.chart.caption ?? 'START AND AFTER'}`} />
          <Figure c={c} n={3} alt={`Order of work: ${c.art.steps.join(', ')}`} caption="FIG. 03 · ORDER OF WORK" />
        </div>
      </div>
      <div className="case-did"><Sub className="ch"><b className="mk">WHAT WE DID</b></Sub><ol>{c.did.map((d) => <li key={d}><span>{d}</span></li>)}</ol></div>
      <div className="case-nums">{c.nums.map(([a, b]) => <div key={b}><span className="case-n">{a}</span><span className="mk">{b}</span></div>)}</div>
    </>
  );
}

/** Opens over the home page at the case’s own address. Reloaded or shared, that address is the case’s own page. */
export function CaseSheet({ c, i }: { c: CaseStudy; i: number }) {
  const at = (i + 1) % cases.length, next = cases[at];
  return (
    <section className="case" id={`case-${c.slug}`} style={caseInk(c)} role="dialog" aria-modal="true" aria-label={`${c.name}, case`} hidden data-lenis-prevent suppressHydrationWarning>
      <div className="case-bar mk">
        <span>SHEET 03.{n2(i + 1)} · REF {c.ref} · INK {c.inkName}</span><Icon id={c.mark} />
        <span className="case-r"><button className="case-x" type="button" aria-label="Close case">CLOSE ×</button></span>
      </div>
      <div className="sheet case-in">
        <CaseBody c={c} />
        <div className="case-foot">
          <a className="cta mk" href="#contact" data-close>START A PROJECT <Arrow>→</Arrow></a>{' '}
          <a className="cta mk" href={me.whatsapp} {...external}>WRITE ON WHATSAPP <Arrow>↗</Arrow></a>{' '}
          <a className="cta mk" href={`/${c.slug}/`}>OPEN AS A PAGE <Arrow>↗</Arrow></a>{' '}
          <button className="cta mk case-x2" type="button">BACK TO THE SHEET</button>
        </div>
        <a className="case-next" href={`/${next.slug}/`} data-open={next.slug} aria-label={`Next case: ${next.name}`}>
          <span className="mk"><span>NEXT SHEET</span> · 03.{n2(at + 1)} · REF {next.ref}</span>
          <span className="case-next-t">{next.name} <span className="case-next-a" aria-hidden="true">→</span></span>
          <span className="mk" style={{ opacity: 0.55 }}>{next.kicker}</span>
        </a>
      </div>
    </section>
  );
}
