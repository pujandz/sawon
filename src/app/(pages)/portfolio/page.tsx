import Image from 'next/image';
import Link from 'next/link';
import { caseInk } from '@/components/case-study';
import { Arrow, JsonLd } from '@/components/ui';
import { cases, me, pages } from '@/content';
import { asset } from '@/lib/asset';
import { pageData, pageMeta } from '@/lib/seo';
import { external } from '@/lib/text';

const { h, intro, ...seo } = pages.portfolio;
export const metadata = pageMeta({ ...seo, path: 'portfolio/' });

export default function PortfolioPage() {
  return (
    <>
      <JsonLd graph={pageData('CollectionPage', 'Portfolio', 'portfolio/', seo.title)} />
      <article className="sheet case-in">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">PORTFOLIO</span></nav>
        <div className="pg-h"><h1 className="case-h">{h}</h1><p className="body">{intro}</p></div>
        <div className="pf">
          {cases.map((c, i) => (
            <Link className="pf-c" href={`/works/${c.slug}/`} key={c.slug} style={{ ...caseInk(c), color: c.ink }}>
              <Image src={asset(`/media/cases/${c.slug}/01.webp`)} width={1600} height={800} alt="" sizes="(max-width: 780px) 100vw, 640px" preload={i < 2} />
              <h2>{c.name} <Arrow>→</Arrow></h2>
              <p>{c.res}</p>
              <span className="mk">{c.kicker}</span>
            </Link>
          ))}
        </div>
        <div className="case-foot"><a className="cta mk" href="/contact-us/">START A PROJECT <Arrow>→</Arrow></a>{' '}<a className="cta mk" href={me.whatsapp} {...external}>WRITE ON WHATSAPP <Arrow>↗</Arrow></a></div>
      </article>
    </>
  );
}
