'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { KINDS, LIMITS, type Brief } from '@/lib/brief-fields';
import { external } from '@/lib/text';

/** Links longer than this fail in some email apps and browsers, so a long brief is cut in the link and copied in full. */
const LONGEST = { mail: 1800, web: 6000 };
const brief = (b: Brief) => `Name: ${b.name}\nContact: ${b.contact}\nWebsite: ${b.website || '-'}\nNeed: ${b.kind}\n\n${b.message || '-'}`;
function encoded(text: string, longest: number) {
  const whole = encodeURIComponent(text);
  if (whole.length <= longest) return whole;
  let letters = [...text];
  while (encodeURIComponent(letters.join('')).length > longest) letters = letters.slice(0, Math.floor(letters.length * 0.9));
  return encodeURIComponent(`${letters.join('')}...`);
}
const subject = (b: Brief) => encodeURIComponent(`${b.kind} · ${b.name}`);
const ways = (b: Brief, email: string, whatsapp: string) => ({
  whatsapp: `${whatsapp}?text=${encoded(`Hi Sawon, this is my project brief.\n\n${brief(b)}`, LONGEST.web)}`,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject(b)}&body=${encoded(brief(b), LONGEST.web)}`,
  mail: `mailto:${email}?subject=${subject(b)}&body=${encoded(brief(b), LONGEST.mail)}`,
});
const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => true, () => false) ?? Promise.resolve(false);

type Props = { direct: boolean; email: string; whatsapp: string; page?: boolean };
/** `direct` is on when the site is connected to the API and can send the brief by itself. Without it, or if the API does not answer, the visitor sends it by WhatsApp or email.
 *  A page cannot tell whether an email app opened, so every other way to send stays on screen. On the contact page (`page`) the form is open from the start. */
export function BriefForm({ direct, email, whatsapp, page = false }: Props) {
  const [note, setNote] = useState('');
  const [ready, setReady] = useState<Brief | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Brief>({ defaultValues: { kind: 'SEO audit', name: '', contact: '', website: '', message: '', extra: '' } });

  const missing = () => { setReady(null); setNote('FILL IN THE MARKED FIELDS'); };
  const prepare = (b: Brief) => {
    window.__ach?.('contact');
    setReady(b);
    if (encodeURIComponent(brief(b)).length > LONGEST.mail) void copy(brief(b));
  };
  const byWhatsapp = (b: Brief) => {
    const tab = window.open(ways(b, email, whatsapp).whatsapp, '_blank');
    if (tab) tab.opener = null;
    prepare(b);
    setNote(tab ? 'YOUR BRIEF IS IN WHATSAPP. PRESS SEND THERE.' : 'YOUR BROWSER BLOCKED THE NEW TAB. CHOOSE ONE OF THESE:');
  };
  const byEmail = (b: Brief) => {
    const a = document.createElement('a');
    a.href = ways(b, email, whatsapp).mail;
    document.body.appendChild(a); a.click(); a.remove();
    prepare(b);
    setNote('IF YOUR EMAIL APP OPENED, PRESS SEND THERE. IF NOTHING OPENED, CHOOSE ONE OF THESE:');
  };
  const copyBrief = async (b: Brief) => setNote(await copy(brief(b)) ? `COPIED. PASTE IT IN A MESSAGE TO ${email.toUpperCase()}` : `COPYING IS BLOCKED HERE. WRITE TO ${email.toUpperCase()}`);
  const send = async (b: Brief) => {
    setNote('');
    try {
      const answer = await fetch('/api/brief/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(12000) });
      if (answer.ok) { reset(); setReady(null); window.__ach?.('contact'); setNote('YOUR BRIEF IS IN. I WILL WRITE TO THE CONTACT YOU LEFT.'); return; }
      if (answer.status === 429) { prepare(b); setNote('TOO MANY BRIEFS FROM THIS CONNECTION. SEND IT ONE OF THESE WAYS:'); return; }
    } catch { /* the other ways take over below */ }
    prepare(b);
    setNote('THE FORM COULD NOT SEND. YOUR BRIEF IS SAFE, SEND IT ONE OF THESE WAYS:');
  };
  const field = (name: 'name' | 'contact') => ({ className: errors[name] ? 'bad' : undefined, 'aria-invalid': errors[name] ? true : undefined, ...register(name, { validate: (v) => v.trim().length >= LIMITS[name][0], maxLength: LIMITS[name][1] }) });

  const form = (
      <form className="of mk" noValidate onSubmit={handleSubmit(direct ? send : byWhatsapp, missing)} onChange={() => { setReady(null); setNote(''); }}>
        <div className="of-h"><span>PROJECT BRIEF · SS-2026</span><span>{direct ? 'GOES STRAIGHT TO SAWON' : 'BY WHATSAPP OR EMAIL'}</span></div>
        <fieldset className="of-k"><legend>I NEED</legend>{KINDS.map(([value, label]) => <label key={value}><input type="radio" value={value} {...register('kind')} /><span>{label}</span></label>)}</fieldset>
        <label className="of-f"><b>NAME </b><input autoComplete="name" required maxLength={LIMITS.name[1]} {...field('name')} /></label>
        <label className="of-f"><b>EMAIL OR WHATSAPP </b><input autoComplete="email" required maxLength={LIMITS.contact[1]} {...field('contact')} /></label>
        <label className="of-f"><b>WEBSITE </b><input autoComplete="url" inputMode="url" maxLength={LIMITS.website[1]} {...register('website')} /></label>
        <label className="of-f of-w"><b>THE BRIEF</b><textarea rows={4} maxLength={LIMITS.message[1]} placeholder="What the site sells, which markets matter, and what you have tried" {...register('message')} /></label>
        <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty <input tabIndex={-1} autoComplete="off" {...register('extra')} /></label></div>
        <div className="of-s">
          {direct
            ? <button type="submit" className="cta" disabled={isSubmitting}>{isSubmitting ? 'SENDING…' : 'SEND THE BRIEF →'}</button>
            : <><button type="submit" className="cta of-go">SEND ON WHATSAPP ↗</button><button type="button" className="cta" onClick={handleSubmit(byEmail, missing)}>SEND BY EMAIL →</button></>}
          <span className="of-m" aria-live="polite">
            {note}
          </span>
          {ready && <div className="of-r">
            <a className="cta" href={ways(ready, email, whatsapp).whatsapp} {...external}>OPEN WHATSAPP ↗</a>
            <a className="cta" href={ways(ready, email, whatsapp).gmail} {...external}>OPEN GMAIL ↗</a>
            <button type="button" className="cta" onClick={() => copyBrief(ready)}>COPY THE BRIEF</button>
          </div>}
        </div>
      </form>
  );
  return page ? form : <details className="of-d"><summary className="mk">OR LEAVE A SHORT BRIEF ↓</summary>{form}</details>;
}
