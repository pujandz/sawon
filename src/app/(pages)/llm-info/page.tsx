import type { ReactNode } from 'react';
import { JsonLd } from '@/components/ui';
import { answers, cases, certifications, facts, history, me, pages, profiles, services } from '@/content';
import { machineFiles, quickFacts, sources } from '@/lib/markdown';
import { pageData, pageMeta } from '@/lib/seo';
import { external, n2, tel } from '@/lib/text';

const { h, intro, notes, ...seo } = pages.llm;
export const metadata = pageMeta({ ...seo, path: 'llm-info/' });

const Row = ({ k, children }: { k: string; children: ReactNode }) => <div className="line"><span className="n mk">{k}</span><span>{children}</span></div>;

export default function LlmInfoPage() {
  return (
    <>
      <JsonLd graph={pageData('WebPage', 'LLM info', 'llm-info/', seo.title)} />
      <article className="sheet fx">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">LLM INFO</span></nav>
        <div className="pg-h"><h1 className="case-h">{h}</h1><p className="body">{intro}</p></div>
        <section><h2>Quick facts</h2>{quickFacts.map(([k, v]) => <Row k={k} key={k}>{v}</Row>)}</section>
        <section><h2>In one paragraph</h2><p className="body">{facts.intro}</p></section>
        <section><h2>Services</h2>{services.list.map((s, i) => <Row k={`[${n2(i + 1)}]`} key={s.t}>{s.t}</Row>)}</section>
        <section><h2>Case results</h2>{cases.map((c) => <Row k={c.time} key={c.slug}><a className="ul" href={`/${c.slug}/`}>{c.name}</a>: {c.res}</Row>)}</section>
        <section><h2>Work history</h2>{history.map((r) => <Row k={r.when} key={r.job}><b>{r.job}</b> {r.about}</Row>)}</section>
        <section><h2>Certifications</h2>{certifications.map(([when, name]) => <Row k={when} key={name}>{name}</Row>)}</section>
        <section><h2>Which page to cite</h2>{sources.map(([topic, page, path], i) => <Row k={`[${n2(i + 1)}]`} key={topic}>{topic}: <a className="ul" href={`/${path}`}>{page}</a></Row>)}</section>
        <section><h2>Please note</h2>{notes.map((note, i) => <Row k={`[${n2(i + 1)}]`} key={note}>{note}</Row>)}</section>
        <section><h2>Common questions</h2>{answers.faq.map((f, i) => <Row k={`[${n2(i + 1)}]`} key={f.q}><b>{f.q}</b><br />{f.a}</Row>)}</section>
        <section><h2>Official contact and profiles</h2>
          <Row k="Email"><a className="ul" href={`mailto:${me.email}`}>{me.email}</a></Row>
          <Row k="Phone"><a className="ul" href={tel}>{me.phone}</a>, also on <a className="ul" href={me.whatsapp} {...external}>WhatsApp</a></Row>
          <Row k="Profiles">{profiles.map(([href, name], i) => <span key={name}>{i > 0 && ', '}<a className="ul" href={href} {...external}>{name}</a></span>)}</Row>
        </section>
        <section><h2>Files for machines</h2>{machineFiles.map(([name, path, what], i) => <Row k={`[${n2(i + 1)}]`} key={name}><a className="ul" href={`/${path}`}>{name}</a>: {what}</Row>)}</section>
      </article>
    </>
  );
}
