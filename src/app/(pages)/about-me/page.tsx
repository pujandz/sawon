import Link from 'next/link';
import type { ReactNode } from 'react';
import { Portrait } from '@/components/home-sections';
import { JsonLd } from '@/components/ui';
import { cases, certifications, facts, history, me, profiles, services, site, talk, tools } from '@/content';
import { aboutData, pageMeta } from '@/lib/seo';
import { external, n2, tel } from '@/lib/text';

export const metadata = pageMeta({ ...facts, path: 'about-me/', type: 'profile' });

const Row = ({ k, children }: { k: string; children: ReactNode }) => <div className="line"><span className="n mk">{k}</span><span>{children}</span></div>;
const updated = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(site.updated)).toUpperCase();

export default function AboutPage() {
  return (
    <>
      <JsonLd graph={aboutData} />
      <article className="sheet fx">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">ABOUT</span></nav>
        <div className="fx-h"><div><h1 className="case-h">About Sawon&nbsp;Saha</h1><p className="body">{facts.intro}</p><p className="mk">UPDATED <time dateTime={site.updated}>{updated}</time></p></div><Portrait /></div>
        <section><h2>Work history</h2>
          {history.map((r) => <Row k={r.when} key={r.job}><b>{r.job}</b> {r.about}</Row>)}
        </section>
        <section><h2>Speaking</h2>
          <Row k="2025"><b>{talk.role}, <a className="ul" href={talk.url} {...external}>{talk.event}</a>.</b> {talk.place}. {talk.title}.</Row>
        </section>
        <section><h2>Certifications</h2>
          {certifications.map(([when, name]) => <Row k={when} key={name}>{name}</Row>)}
        </section>
        <section><h2>Case results</h2>{cases.map((c) => <Row k={c.time} key={c.slug}><Link className="ul" href={`/${c.slug}/`}>{c.name}</Link>: {c.res}</Row>)}</section>
        <section><h2>Services</h2>{services.list.map((s, i) => <Row k={`[${n2(i + 1)}]`} key={s.t}>{s.t}</Row>)}</section>
        <section><h2>Tools</h2><p className="body">{tools}</p></section>
        <section><h2>Contact and profiles</h2>
          <Row k="Email"><a className="ul" href={`mailto:${me.email}`}>{me.email}</a></Row>
          <Row k="Phone"><a className="ul" href={tel}>{me.phone}</a>, also on <a className="ul" href={me.whatsapp} {...external}>WhatsApp</a></Row>
          <Row k="Profiles">{profiles.map(([href, name], i) => <span key={name}>{i > 0 && ', '}<a className="ul" href={href} {...external}>{name}</a></span>)}</Row>
        </section>
      </article>
    </>
  );
}
