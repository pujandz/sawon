import { BriefForm } from '@/components/brief-form';
import { Arrow, JsonLd } from '@/components/ui';
import { contact, me, pages } from '@/content';
import { pageData, pageMeta } from '@/lib/seo';
import { external, mailto, tel } from '@/lib/text';

const { h, ...seo } = pages.contact;
export const metadata = pageMeta({ ...seo, path: 'contact-us/' });
const profiles = [[me.linkedin, 'LinkedIn'], [me.twitter, 'X'], [me.quora, 'Quora'], [me.medium, 'Medium']];

export default function ContactPage() {
  return (
    <>
      <JsonLd graph={pageData('ContactPage', 'Contact', 'contact-us/', seo.title)} />
      <article className="sheet fx">
        <nav className="crumb mk" aria-label="Breadcrumb"><a href="/">HOME</a> / <span aria-current="page">CONTACT</span></nav>
        <div className="pg-h">
          <h1 className="case-h">{h}</h1>
          <p className="body">{contact.body}</p>
          <div className="case-foot"><a className="cta mk" href={me.whatsapp} {...external}>WRITE ON WHATSAPP <Arrow>↗</Arrow></a>{' '}<a className="cta mk" href={mailto('SEO project')}>EMAIL ME <Arrow>✉</Arrow></a></div>
        </div>
        <section><h2>Project brief</h2><BriefForm direct={Boolean(process.env.API_URL)} email={me.email} page /></section>
        <section><h2>What you can ask for</h2>{contact.take.map((t, i) => <div className="line" key={t}><span className="n mk">[{'ABC'[i]}]</span><span>{t}</span></div>)}</section>
        <section><h2>Contact details</h2>
          <div className="line"><span className="n mk">Email</span><span><a className="ul" href={mailto('SEO project')}>{me.email}</a></span></div>
          <div className="line"><span className="n mk">Phone</span><span><a className="ul" href={tel}>{me.phone}</a>, also on <a className="ul" href={me.whatsapp} {...external}>WhatsApp</a></span></div>
          <div className="line"><span className="n mk">Base</span><span>{me.base}</span></div>
          <div className="line"><span className="n mk">Profiles</span><span>{profiles.map(([href, name], i) => <span key={name}>{i > 0 && ', '}<a className="ul" href={href} {...external}>{name}</a></span>)}</span></div>
        </section>
      </article>
    </>
  );
}
