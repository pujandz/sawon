import Link from 'next/link';
import { Arrow, JsonLd } from '@/components/ui';
import { answers, cases, me, pages } from '@/content';
import { pageData, pageMeta } from '@/lib/seo';
import { external, n2 } from '@/lib/text';

const { h, intro, ...seo } = pages.blog;
export const metadata = pageMeta({ ...seo, path: 'blog/' });

export default function BlogPage() {
  return (
    <>
      <JsonLd graph={pageData('CollectionPage', 'Blog', 'blog/', seo.title)} />
      <article className="sheet fx">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">BLOG</span></nav>
        <div className="pg-h"><h1 className="case-h">{h}</h1><p className="body">{intro}</p><div className="case-foot"><a className="cta mk" href={me.medium} {...external}>FOLLOW ON MEDIUM <Arrow>↗</Arrow></a></div></div>
        <section><h2>Case studies</h2>{cases.map((c) => <div className="line" key={c.slug}><span className="n mk">{c.time}</span><span><Link className="ul" href={`/works/${c.slug}/`}>{c.name}</Link><br />{c.seo.description}</span></div>)}</section>
        <section><h2>Questions, answered</h2>{answers.faq.map((f, i) => <div className="line" key={f.q}><span className="n mk">[{n2(i + 1)}]</span><span><a className="ul" href="/#answers">{f.q}</a></span></div>)}</section>
      </article>
    </>
  );
}
