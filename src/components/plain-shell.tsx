import Link from 'next/link';
import type { ReactNode } from 'react';
import { me } from '@/content';
import { external } from '@/lib/text';
import { SymbolDefs } from './drawings';
import { EmailHelp } from './email-help';
import { Icon } from './ui';

/** Header and footer of every page except the home page. */
export function PlainShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SymbolDefs />
      <header className="bar mk">
        <div className="sheet">
          <a href="/" className="brand" aria-label={`${me.name}, home`}><Icon id="m-ss" /></a>
          <nav aria-label="Main"><a href="/#work">WORK</a>{' '}<Link href="/about-me/">ABOUT</Link>{' '}<a href="/#answers">ANSWERS</a>{' '}<a href="/#contact" className="cta-nav">LET&apos;S WORK</a></nav>
        </div>
      </header>
      <main id="top">{children}</main>
      <footer className="foot mk"><div className="sheet"><span>SAWON SAHA / SEO &amp; AEO</span><Link href="/portfolio/">PORTFOLIO</Link><Link href="/blog/">BLOG</Link><Link href="/contact-us/">CONTACT</Link><Link href="/llm-info/">LLM INFO</Link><a href={`mailto:${me.email}`}>{me.email}</a><a href={me.whatsapp} {...external}>WHATSAPP ↗</a><a href={me.linkedin} {...external}>LINKEDIN ↗</a><a href="#top">TOP ↑</a></div></footer>
      <EmailHelp whatsapp={me.whatsapp} />
    </>
  );
}
