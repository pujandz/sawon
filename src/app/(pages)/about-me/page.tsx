import Link from 'next/link';
import type { ReactNode } from 'react';
import { Portrait } from '@/components/home-sections';
import { JsonLd } from '@/components/ui';
import { cases, facts, me, services, site, talk } from '@/content';
import { aboutData, pageMeta } from '@/lib/seo';
import { external, n2, tel } from '@/lib/text';

export const metadata = pageMeta({ ...facts, path: 'about-me/', type: 'profile' });

const Row = ({ k, children }: { k: string; children: ReactNode }) => <div className="line"><span className="n mk">{k}</span><span>{children}</span></div>;
const updated = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(site.updated)).toUpperCase();
const profiles = [[me.linkedin, 'LinkedIn'], [me.twitter, 'X'], [me.quora, 'Quora'], [me.medium, 'Medium']];

export default function AboutPage() {
  return (
    <>
      <JsonLd graph={aboutData} />
      <article className="sheet fx">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">ABOUT</span></nav>
        <div className="fx-h"><div><h1 className="case-h">About Sawon&nbsp;Saha</h1><p className="body">{facts.intro}</p><p className="mk">UPDATED <time dateTime={site.updated}>{updated}</time></p></div><Portrait /></div>
        <section><h2>Work history</h2>
          <Row k="2025 to now"><b>SEO Team Lead, Algomindz.</b> Dhaka, remote, since February 2025. AEO and data-driven SEO for clients who want to be visible in AI platforms and in search engines.</Row>
          <Row k="2022 to 2025"><b>SEO Specialist, Digitomark.</b> Dhaka, remote, March 2022 to January 2025. SEO projects end to end: strategy, technical audits, competitor analysis and client reporting.</Row>
          <Row k="2022 to 2023"><b>SEO Executive, Dcastalia Limited.</b> Dhaka, January 2022 to April 2023. SEO at a software development company.</Row>
        </section>
        <section><h2>Speaking</h2>
          <Row k="2025"><b>{talk.role}, <a className="ul" href={talk.url} {...external}>{talk.event}</a>.</b> {talk.place}. {talk.title}.</Row>
        </section>
        <section><h2>Certifications</h2>
          <Row k="2022">Semrush SEO Toolkit Certification, Advanced</Row>
          <Row k="2021">Google Analytics Individual Qualification (GAIQ), Google</Row>
          <Row k="Coursera">Foundations of Digital Marketing and E-commerce, by Google</Row>
          <Row k="Coursera">Introduction to Search Engine Optimization</Row>
        </section>
        <section><h2>Case results</h2>{cases.map((c) => <Row k={c.time} key={c.slug}><Link className="ul" href={`/${c.slug}/`}>{c.name}</Link>: {c.res}</Row>)}</section>
        <section><h2>Services</h2>{services.list.map((s, i) => <Row k={`[${n2(i + 1)}]`} key={s.t}>{s.t}</Row>)}</section>
        <section><h2>Tools</h2><p className="body">Ahrefs, Semrush, Google Search Console, Screaming Frog, Moz Pro, Google Analytics 4 and Looker Studio.</p></section>
        <section><h2>Contact and profiles</h2>
          <Row k="Email"><a className="ul" href={`mailto:${me.email}`}>{me.email}</a></Row>
          <Row k="Phone"><a className="ul" href={tel}>{me.phone}</a>, also on <a className="ul" href={me.whatsapp} {...external}>WhatsApp</a></Row>
          <Row k="Profiles">{profiles.map(([href, name], i) => <span key={name}>{i > 0 && ', '}<a className="ul" href={href} {...external}>{name}</a></span>)}</Row>
        </section>
      </article>
    </>
  );
}
