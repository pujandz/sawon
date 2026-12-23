import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CaseBody, caseInk } from '@/components/case-study';
import { Arrow, JsonLd } from '@/components/ui';
import { cases, me } from '@/content';
import { caseData, pageMeta } from '@/lib/seo';
import { external } from '@/lib/text';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params, c = cases.find((x) => x.slug === slug);
  return c ? pageMeta({ ...c.seo, path: `works/${slug}/`, type: 'article' }) : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params, i = cases.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = cases[i], next = cases[(i + 1) % cases.length];
  return (
    <div style={{ ...caseInk(c), color: c.ink }}>
      <JsonLd graph={caseData(c)} />
      <article className="sheet case-in">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <a href="/#work">WORK</a> / <span aria-current="page">{c.name}</span></nav>
        <CaseBody c={c} page />
        <div className="case-foot"><a className="cta mk" href="/#contact">START A PROJECT <Arrow>→</Arrow></a>{' '}<a className="cta mk" href={me.whatsapp} {...external}>WRITE ON WHATSAPP <Arrow>↗</Arrow></a>{' '}<a className="cta mk" href="/#work">ALL SIX CASES</a></div>
        <Link className="case-next" href={`/works/${next.slug}/`}><span className="mk">NEXT CASE · REF {next.ref}</span><span className="case-next-t">{next.name} <Arrow>→</Arrow></span><span className="mk" style={{ opacity: 0.75 }}>{next.res}</span></Link>
      </article>
    </div>
  );
}
