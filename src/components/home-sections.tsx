import { Fragment, type CSSProperties } from 'react';
import { about, answers, cases, contact, credentials, hero, marks, me, process as work, recommendations, services, talk, visitor } from '@/content';
import { asset } from '@/lib/asset';
import { external, mailto, n2, tel } from '@/lib/text';
import { BriefForm } from './brief-form';
import { BoltIn, BoltOut, CvStamp, InkFilter, LegendCards, PassStamp, PassStrap, PreRegister, PreStamp, ProcessFlow, ReceiptSlot, SoundButton } from './drawings';
import { RubPortrait } from './portrait';
import { SearchStack } from './search-stack';
import { VisitorSlip } from './visitor-slip';
import { Arrow, Barcode, Icon, Side, TextBarcode } from './ui';

const Rule = () => <hr className="rule" />;

/* ---------- loader ---------- */
export function Preloader() {
  const lines = [['REF', 'SS-2026 · SEO & AEO SHEET'], ['NAME', 'SAWON SAHA'], ['CASES', `${cases.length} SHEETS · ${cases.length * 3} FIGURES`], ['CERT', '4 CERTIFICATIONS · 80+ PROJECTS'], ['BASE', 'DHAKA, BANGLADESH']];
  return (
    <div className="pre mk" id="pre" aria-hidden="true" hidden>
      <PreRegister />
      <div className="pre-lab">
        {lines.map(([k, v], i) => (
          <div key={k} className="pre-l" style={{ animationDelay: `${(0.15 + i * 0.2).toFixed(2)}s` }}><b>{k} </b>{v}<span className="ok" style={{ animationDelay: `${(0.3 + i * 0.21).toFixed(2)}s` }}>OK</span></div>
        ))}
        <Barcode code="SS-2026" className="bc pre-bc" />
        <div className="pre-f"><span><span id="preS">LOADING DATA</span> <span className="pre-n" id="preN">000</span>%</span><span>*SS-2026*</span></div>
        <div className="pre-st"><PreStamp /></div>
      </div>
      <div className="pre-snd" hidden>
        <span className="pre-q">THIS SHEET PRINTS WITH SOUND</span>
        <div className="pre-b">
          <button type="button" className="pre-on" data-v="1"><span>ENTER WITH SOUND</span></button>
          <button type="button" className="pre-off" data-v="0"><span>WITHOUT</span></button>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const links = [['#work', 'WORK'], ['#awards', 'CREDENTIALS'], ['#about', 'ABOUT'], ['#process', 'PROCESS'], ['#answers', 'ANSWERS']];
  return (
    <header className="bar mk">
      <div className="sheet">
        <a href="#top" className="brand" aria-label={`${me.name}, back to top`}><Icon id="m-ss" /></a>
        <nav aria-label="Sections" id="nav">
          {links.map(([href, name]) => <Fragment key={href}><a href={href}>{name}</a>{' '}</Fragment>)}
          <a href="#contact" className="cta-nav">LET&apos;S WORK</a>{' '}
          <button className="menu-t" type="button" aria-expanded="false" aria-controls="nav">INDEX</button>{' '}
          <SoundButton />
        </nav>
      </div>
    </header>
  );
}

/* ---------- 01 ---------- */
function SearchPass() {
  return (
    <figure className="op pass" id="pass">
      <PassStrap />
      <div className="pass-card">
        <span className="pass-slot" aria-hidden="true" />
        <div className="pass-top mk"><span>SS-2026 · SEARCH PASS</span><span># 0001</span></div>
        <div className="op-v">
          <RubPortrait photo="/media/sawon-cutout.webp" drawing="/media/sawon-drawing-900.png" drawingSet="/media/sawon-drawing-480.png 480w, /media/sawon-drawing-900.png 900w, /media/sawon-drawing-1304.png 1304w" sizes="(max-width: 600px) 88vw, 400px" alt={`${me.name}, engraved portrait`} width={1080} height={1080} />
        </div>
        <figcaption className="pass-f mk">
          <h1 className="pass-n"><span className="pn-n">{me.name}</span> <span className="pn-r">{me.role}</span> <span className="pn-r2">{me.role2}</span></h1>
          {hero.pass.map(([k, v]) => <Fragment key={k}><b>{k} </b><span>{v}</span></Fragment>)}
        </figcaption>
        <div className="pass-hint mk"><span className="ph-a">◍ RUB THE PHOTO: THE INK IS HEAT-SENSITIVE</span><span className="ph-b">✳ CLICK AND HOLD: LABEL GUN</span></div>
        <div className="pass-bc mk"><TextBarcode text="sawonsaha.com" /><span>SAWONSAHA.COM</span></div>
        <div className="pass-stamp" aria-hidden="true"><PassStamp /></div>
      </div>
    </figure>
  );
}
export function Hero() {
  return (
    <section className="field field--open">
      <div className="sheet grid">
        <div className="cluster">
          <InkFilter />
          <SearchPass />
          <p className="hero-pos">{hero.intro}</p>
          <p className="hero-st mk"><i /><span>{hero.status}</span></p>
          <div className="hero-cta mk"><a href="#work">SEE THE CASES ↓</a>{' '}<a href={me.whatsapp} {...external}>WHATSAPP ↗</a>{' '}<a href={mailto('SEO project')}>EMAIL ✉</a></div>
        </div>
        <div className="exp mk">
          <div className="exp-h"><span>EXPERIENCE</span></div>
          <div className="xls">
            {hero.experience.map((x) => 'group' in x
              ? <div className="xg" key={x.group}>{x.group}</div>
              : <div className="xl" key={x.t}><span className="n">{x.n}</span>{' '}<span><strong>{x.href ? <a className="co" href={x.href}>{x.t}</a> : x.t}</strong>{' '}<em>{x.d}</em></span></div>)}
          </div>
          <div className="exp-f"><span>SHEET 01 / 09</span><span style={{ opacity: 0.45 }}>↓ SCROLL</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 ---------- */
export function Services() {
  return (
    <section className="field" id="expertise">
      <div className="sheet grid">
        <Side n="02" label="WHAT I DO" drift={false} />
        <div className="reg">
          <p className="body" style={{ marginBottom: 30 }}>{services.intro}</p>
          {services.list.map((s, i) => <div className="line wd" data-cases={s.cases} key={s.t} suppressHydrationWarning><span className="n mk">[{n2(i + 1)}]</span><span>{s.t}</span></div>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- 03, between the two ink strikes ---------- */
function StrikeIn() {
  return (
    <div className="strike" aria-hidden="true">
      <div className="strike-stick">
        <div className="strike-fill" id="strikeFill" /><div className="strike-flash" /><div className="strike-ring" />
        <BoltIn />
        <div className="strike-label mk" id="strikeLabel">03 · SELECTED WORK</div>
      </div>
    </div>
  );
}
function StrikeOut() {
  return (
    <div className="strike strike--out" aria-hidden="true">
      <div className="strike-stick">
        <div className="strike-fill" /><div className="strike-flash" /><div className="strike-ring" />
        <BoltOut />
        <div className="ldr">
          <div className="ldr-row">{credentials.rows.map((r) => <svg className="ic-l" key={r.t}><use href="#m-awd" /></svg>)}</div>
          <div className="ldr-c mk"><span>CERT</span><span className="ldr-n">00</span><span>/ {n2(credentials.rows.length)} CREDENTIALS · 2021 TO 2025</span></div>
        </div>
        <div className="strike-label mk">04 · CREDENTIALS</div>
      </div>
    </div>
  );
}
export function Work() {
  return (
    <>
      <StrikeIn />
      <section className="field red hold" id="work">
        <div className="sheet grid">
          <Side n="03" label="SELECTED WORK" />
          <div className="reg">
            <div className="wk-key mk" aria-label="Key to the marks"><span className="wk-kh">KEY</span>{marks.map(([m, t]) => <span className="wk-k" key={m}><Icon id={m} /><span>{t}</span></span>)}</div>
            {cases.map((c, i) => (
              <a className="job" key={c.slug} href={`/${c.slug}/`} data-open={c.slug} data-case={c.slug} data-ref={c.ref} data-name={c.name} data-year={c.time} data-mark={c.mark} data-fact={c.fact} data-video={asset(`/media/${c.slug}.mp4`)}>
                <span className="n mk">[{n2(i + 1)}]</span>
                {/* named clients show their logo; the others keep the plate with their result. Both are small files already */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {c.logo ? <span className={`th th-l${c.slug === 'ritz-restaurant-local-seo' ? ' th-ink' : ''}`} style={{ '--case-ink': c.ink } as CSSProperties}><img src={asset(`/media/brands/${c.logo}`)} alt="" loading="lazy" decoding="async" /></span>
                  // eslint-disable-next-line @next/next/no-img-element
                  : <img className="th" src={asset(`/media/th/${c.slug}.webp`)} alt="" width={240} height={160} loading="lazy" decoding="async" />}{' '}
                <span className="t">{c.name}{c.flagship && <Icon id="m-sel" label="flagship" />}<em className="res">{c.res}</em></span>{' '}
                <span className="c"><Icon id={c.mark} />{c.cat}</span>
              </a>
            ))}
            <div className="mk hint-h" style={{ marginTop: 22, opacity: 0.6 }}>HOVER A PROJECT TO PREVIEW · CLICK TO OPEN ITS SHEET</div>
            <div className="mk hint-t" style={{ marginTop: 22, opacity: 0.6 }}>TAP A PROJECT TO OPEN ITS SHEET</div>
            <a className="cta mk" href="#contact">WANT NUMBERS LIKE THESE CHECKED FOR YOUR SITE? ASK FOR AN AUDIT <Arrow>→</Arrow></a>
          </div>
        </div>
      </section>
      <StrikeOut />
    </>
  );
}

/* ---------- 04 ---------- */
/** The speaker pass, a sibling of the Search Pass in the hero. */
function Talk() {
  return (
    <article className="talk" id="talk">
      <span className="pass-slot" aria-hidden="true" />
      <div className="pass-top mk"><span>SPEAKER PASS</span><span>2025</span></div>
      <div className="talk-v">
        <RubPortrait lazy photo="/media/sawon-cutout.webp" drawing="/media/sawon-drawing-900.png" drawingSet="/media/sawon-drawing-480.png 480w, /media/sawon-drawing-900.png 900w" sizes="(max-width: 600px) 88vw, 300px" alt={`${me.name}, ${talk.role.toLowerCase()} at ${talk.event}`} width={1080} height={1080} />
      </div>
      <div className="talk-b">
        <p className="talk-r mk">{talk.role}</p>
        <h3 className="talk-t">{talk.title}</h3>
        <dl className="talk-f mk"><div><dt>EVENT</dt><dd>{talk.event}</dd></div><div><dt>PLACE</dt><dd>{talk.place}</dd></div></dl>
        <a className="cta mk" href={talk.url} {...external}>SEE THE SPEAKERS <Arrow>↗</Arrow></a>
      </div>
    </article>
  );
}
export function Credentials() {
  return (
    <section className="field" id="awards">
      <div className="sheet grid">
        <div className="aw">
          <Talk />
          {credentials.rows.map((r) => <div className="aw-l" key={r.t}><span className="n mk">{r.n}</span><Icon id={r.mark} /><span>{r.t}<em>{r.d}</em></span></div>)}
        </div>
        <div className="aw-side mk" data-plx="0.14"><div>04</div><h2 className="sh" style={{ marginBottom: 16 }}>CREDENTIALS</h2><div className="stamp">{credentials.stamps.map((s) => <span key={s}>{s}</span>)}</div></div>
        <div className="tb">
          <div className="lg-h mk"><h3 className="sh">TRUSTED BY</h3><span className="hint-h">HOVER A NAME TO SEE ITS LOGO</span><span className="hint-t">TAP A NAME TO SEE ITS LOGO</span></div>
          <ul className="tb-g mk">
            {credentials.trusted.map(([name, logo]) => (
              // focusable so that a tap can bring up the logo; not a tab stop, because the logo adds nothing to the name
              <li key={name} tabIndex={-1}>
                <span>{name}</span>
                {/* small files already, and SVG among them */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/media/brands/${logo}`} alt="" loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Legend() {
  return (
    <section className="field hwr" id="legend" aria-label="How to read this sheet">
      <div className="sheet"><div className="lg-h mk"><h2 className="sh">HOW TO READ THIS SHEET</h2><span>4 THINGS TO TRY</span></div><LegendCards /></div>
    </section>
  );
}

/* ---------- 05 ---------- */
export function Recommendations() {
  return (
    <section className="field" id="recommendations">
      <div className="sheet grid">
        <Side n="05" label="RECOMMENDATIONS" />
        <div className="reg">
          <div className="recs">{recommendations.map((r) => <figure className="rec" key={r.who}><blockquote cite={me.recommendations}>{r.q}</blockquote><figcaption><strong>{r.who}</strong>{' '}<span>{r.role}</span></figcaption></figure>)}</div>
          <a className="cta mk" href={me.recommendations} {...external}>READ THEM ON LINKEDIN <Arrow>↗</Arrow></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 ---------- */
export function About() {
  return (
    <section className="field about" id="about">
      <div className="sheet grid">
        <Side n="06" label="ABOUT" />
        <div className="reg ab">
          <h3 className="lead ab-l">{about.lead}</h3>
          <div className="ab-g">
            <div className="ab-c">
              <p className="body" style={{ maxWidth: '52ch' }}>{about.body}</p>
              <div className="ab-p mk"><b>HOW I WORK</b>{about.how.map((h, i) => <div key={h}><span>{n2(i + 1)}</span><span>{h}</span></div>)}</div>
              <p className="mk" style={{ marginTop: 22 }}><a className="ul" href="/about-me/">ALL THE FACTS ON ONE PAGE ↗</a></p>
            </div>
            <div className="cvd-w">
              <span className="cvd-slot" aria-hidden="true" />
              <div className="cvd-feed">
                <aside className="cvd mk" aria-label="CV">
                  <span className="cvd-stamp" aria-hidden="true"><CvStamp /></span>
                  <div className="cvd-h"><span>SS-2026 · CV</span><span>BY EMAIL</span></div>
                  {about.cv.map(([k, v]) => <div className="cvd-r" key={k}><b>{k} </b><span>{v}</span></div>)}
                  <div className="cvd-r cvd-k"><b>KEY </b><span className="cvd-ic">{marks.slice(1).map(([m, t]) => <svg role="img" aria-label={t} key={m}><use href={`#${m}`} /></svg>)}</span></div>
                  <div className="cvd-art" aria-hidden="true">
                    {/* read pixel by pixel to print the face in 0s and 1s, so it stays a plain picture from this site */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/media/faces/sawon-saha.jpg" alt="" width={640} height={707} loading="lazy" decoding="async" />
                    <div className="cvd-bcw"><div className="cvd-cmd">&gt; RENDER &quot;SAWON SAHA&quot; --BIN</div><Barcode code="SS-0001" /><div className="cvd-no">* SS-0001 *</div></div>
                  </div>
                  <a className="cvd-b" href={mailto('CV request')}><span>ASK FOR THE CV</span><span>EMAIL ✉</span></a>
                  <a className="cvd-s" href="#contact">OR WRITE STRAIGHT AWAY →</a>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 ---------- */
const nameOf = Object.fromEntries(cases.map((c) => [c.slug, c.name]));
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
/** The stage panel is filled by engine/sheet.js; "Seen in" holds links, so it travels as HTML built from content.ts. */
export const stageData = work.stages.map(({ t, d, g, s }) => ({ t, d, g, s: s ? `${s.map((q) => `<a href="/${q}/" data-open="${q}">${escape(nameOf[q])}</a>`).join(', ')}.` : 'Every project.' }));

export function Process() {
  const [first] = work.stages;
  return (
    <section className="field" id="process">
      <div className="sheet grid">
        <Side n="07" label="PROCESS" />
        <div className="reg reg-w">
          <h3 className="lead" style={{ marginBottom: 16 }}>{work.lead.map((l, i) => <Fragment key={l}>{i > 0 && <br />}{l}</Fragment>)}</h3>
          <p className="body" style={{ maxWidth: '54ch' }}>{work.body}</p>
          <ProcessFlow />
          <div className="stg mk" role="tablist" aria-label="Process stages">{work.stages.map((s, i) => <button type="button" role="tab" data-i={i} key={s.tab}>[{n2(i + 1)}] {s.tab}</button>)}</div>
          <div className="stp" role="tabpanel" aria-live="polite">
            <div className="stp-h"><span className="mk" id="stN">01</span><span className="stp-t" id="stT">{first.t}</span></div>
            <div className="stp-g">
              <div><b className="mk">WHAT I DO</b><p id="stDo">{first.d}</p></div>
              <div><b className="mk">YOU GET</b><p id="stGet">{first.g}</p></div>
              <div><b className="mk">SEEN IN</b><p id="stSeen" dangerouslySetInnerHTML={{ __html: stageData[0].s }} /></div>
            </div>
          </div>
          <div className="mk" style={{ marginTop: 26 }}><div><b>TIME </b>{work.timing}</div><div><b>TOOLS </b>{work.tools}</div></div>
          <a className="cta mk" href="#contact">START WITH AN AUDIT <Arrow>→</Arrow></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 08 ---------- */
export function Answers() {
  const { head, rows } = answers.table;
  return (
    <section className="field" id="answers">
      <div className="sheet grid">
        <Side n="08" label="ANSWERS" />
        <div className="reg">
          <h3 className="lead" style={{ marginBottom: 16 }}>{answers.lead}</h3>
          <p className="body">{answers.intro}</p>
          <SearchStack />
          <div className="tw">
            <table className="tbl">
              <caption className="mk">SEO AND AEO SIDE BY SIDE</caption>
              <thead><tr>{head.map((h, i) => (i ? <th scope="col" key={h}>{h}</th> : <td key="corner" />))}</tr></thead>
              <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((cell, i) => (i ? <td data-h={head[i]} key={head[i]}>{cell}</td> : <th scope="row" key="name">{cell}</th>))}</tr>)}</tbody>
            </table>
          </div>
          <div className="qas">{answers.faq.map((f) => <div className="qa" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 09 ---------- */
export function VisitorCheck() {
  return (
    <section className="field" id="visitor">
      <div className="sheet grid">
        <Side n="09" label="VISITOR CHECK" />
        <div className="reg">
          <h3 className="lead" style={{ marginBottom: 16 }}>{visitor.lead}</h3>
          <p className="body">{visitor.body}</p>
          <VisitorSlip note={visitor.note} />
          <a className="cta mk" href="#contact">{visitor.cta.toUpperCase()} <Arrow>→</Arrow></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10 ---------- */
export function Contact() {
  const links = [[me.linkedin, 'LINKEDIN'], [me.twitter, 'X'], [me.quora, 'QUORA'], [me.medium, 'MEDIUM'], [me.whatsapp, 'WHATSAPP']];
  return (
    <section className="field" id="contact">
      <div className="sheet grid">
        <Side n="10" label="CONTACT" drift={false} />
        <div className="reg">
          <h3 className="lead" style={{ marginBottom: 18 }}>{contact.lead}</h3>
          <p className="body" style={{ marginBottom: 24 }}>{contact.body}</p>
          <div className="qc-c mk"><a className="cta" href={me.whatsapp} {...external}>WRITE ON WHATSAPP ↗</a>{' '}<a className="cta" href={mailto('SEO project')}>EMAIL ME ✉</a>{' '}<a className="cta" href={me.linkedin} {...external}>LINKEDIN ↗</a></div>
          <div className="take mk">{contact.take.map((t, i) => <div className="line" key={t}><span className="n">[{'ABC'[i]}]</span><span>{t}</span></div>)}</div>
          <a className="mail" href={mailto('SEO project')}>{me.email}</a>{' '}<button className="copy mk" id="copyMail" type="button">COPY EMAIL</button>
          <p className="mk" style={{ marginTop: 14 }}><a className="ul" href={tel}>{me.phone}</a></p>
          <div className="links mk">{links.map(([href, name]) => <Fragment key={name}><a href={href} {...external}><Icon id="m-ref" />{name}</a>{' '}</Fragment>)}<a href="/about-me/"><Icon id="m-ref" />FACTS</a></div>
          <BriefForm direct={Boolean(process.env.API_URL)} email={me.email} />
          <ReceiptSlot />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot mk">
      <nav className="fcols" aria-label="Footer">
        <div><b>GET IN TOUCH</b><a href="#contact">Let’s work →</a><a href={`mailto:${me.email}`} className="fmail">{me.email}</a><a href={me.whatsapp} {...external}>WhatsApp ↗</a><a href={mailto('CV request')}>Ask for the CV ✉</a></div>
        <div><b>THE SHEET</b><a href="#expertise">02 What I do</a><a href="#work">03 Work</a><a href="#awards">04 Credentials</a><a href="#about">06 About</a><a href="#process">07 Process</a><a href="#answers">08 Answers</a></div>
        <div className="fc-w"><b>CASE STUDIES</b>{cases.map((c) => <a href={`/${c.slug}/`} key={c.slug}>{c.name}<i aria-hidden="true">{c.ref}</i></a>)}<a className="fc-all" href="/portfolio/">All {cases.length} cases →</a></div>
        <div><b>ELSEWHERE</b><a href="/about-me/">Facts page</a><a href="/portfolio/">Portfolio</a><a href="/blog/">Blog</a><a href="/contact-us/">Contact page</a><a href="/llm-info/">LLM info</a><a href={me.linkedin} {...external}>LinkedIn ↗</a><a href={me.twitter} {...external}>X ↗</a><a href={me.quora} {...external}>Quora ↗</a><a href={me.medium} {...external}>Medium ↗</a></div>
      </nav>
      <div className="sheet"><span>SAWON SAHA / SEO &amp; AEO</span><button className="range mk" id="rangeBtn" type="button">LABEL GUN ▸ <span id="rangeRec" /></button><a href="#vl" className="hero-slip">YOUR RECEIPT ↓</a><a href="#top">TOP ↑</a></div>
    </footer>
  );
}

export const Portrait = () => <RubPortrait className="pt-a" photo="/media/faces/sawon-cutout.webp" drawing="/media/faces/sawon-drawing-960.png" drawingSet="/media/faces/sawon-drawing-480.png 480w, /media/faces/sawon-drawing-960.png 960w" sizes="(max-width: 780px) 92vw, 420px" alt="Portrait of Sawon Saha" width={640} height={707} />;
export { Rule };
