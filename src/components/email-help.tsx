'use client';

import { useEffect, useRef, useState } from 'react';
import { copyText, gmail } from '@/lib/email';
import { external } from '@/lib/text';

type Mail = { to: string; subject: string };

/** An email link does nothing on a computer without an email app, and a page cannot tell whether one opened.
 *  So every email link on the site also brings up this card with the other ways to write. On a phone it comes only if the page is still in front. */
export function EmailHelp({ whatsapp }: { whatsapp: string }) {
  const [mail, setMail] = useState<Mail | null>(null), [copied, setCopied] = useState('');
  const card = useRef<HTMLDivElement>(null), from = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null, link = target?.closest?.<HTMLAnchorElement>('a[href^="mailto:"]');
      if (!link) { if (!target?.closest?.('.eh')) setMail(null); return; }
      if ('own' in link.dataset) return;
      const [to, query = ''] = link.getAttribute('href')!.slice(7).split('?');
      from.current = link;
      const computer = matchMedia('(hover: hover)').matches;
      clearTimeout(timer);
      timer = window.setTimeout(() => { if (computer || !document.hidden) { setCopied(''); setMail({ to: decodeURIComponent(to), subject: query.match(/(?:^|&)subject=([^&]*)/)?.[1] ?? '' }); } }, computer ? 350 : 1500);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMail(null); };
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(timer); document.removeEventListener('click', onClick, true); document.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => { if (mail) card.current?.focus({ preventScroll: true }); }, [mail]);

  if (!mail) return null;
  const close = () => { setMail(null); from.current?.focus({ preventScroll: true }); };
  return (
    <div className="eh" ref={card} role="dialog" aria-label="Other ways to write" tabIndex={-1}>
      <div className="eh-h mk"><span>EMAIL NOT OPENING?</span><button type="button" onClick={close} aria-label="Close">CLOSE ×</button></div>
      <p className="eh-a">{mail.to}</p>
      <div className="eh-b">
        <a className="cta mk eh-go" href={gmail(mail.to, mail.subject)} {...external}>OPEN GMAIL ↗</a>
        <button className="cta mk" type="button" onClick={async () => setCopied(await copyText(mail.to) ? 'COPIED ✓' : 'SELECT IT ABOVE')} aria-live="polite">{copied || 'COPY ADDRESS'}</button>
        <a className="cta mk" href={whatsapp} {...external}>WHATSAPP ↗</a>
      </div>
    </div>
  );
}
