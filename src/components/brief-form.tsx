'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { KINDS, LIMITS, type Brief } from '@/lib/brief-fields';

/** `direct` is on when the site is connected to the API. Without it, or if the API does not answer, the brief opens in the visitor's email app, so it is never lost. On the contact page (`page`) it is always open. */
export function BriefForm({ direct, email, page = false }: { direct: boolean; email: string; page?: boolean }) {
  const [note, setNote] = useState('');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Brief>({ defaultValues: { kind: 'SEO audit', name: '', contact: '', website: '', message: '', extra: '' } });

  const openEmail = (b: Brief) => {
    const body = `Name: ${b.name}\nContact: ${b.contact}\nWebsite: ${b.website || '-'}\nNeed: ${b.kind}\n\n${b.message || '-'}`;
    const a = document.createElement('a');
    a.href = `mailto:${email}?subject=${encodeURIComponent(`${b.kind} · ${b.name}`)}&body=${encodeURIComponent(body)}`;
    document.body.appendChild(a); a.click(); a.remove();
  };
  const send = async (b: Brief) => {
    setNote('');
    if (direct) {
      try {
        const answer = await fetch('/api/brief/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(12000) });
        if (answer.ok) { reset(); window.__ach?.('contact'); setNote('YOUR BRIEF IS IN. I WILL WRITE TO THE CONTACT YOU LEFT.'); return; }
        if (answer.status === 429) { setNote('TOO MANY BRIEFS FROM THIS CONNECTION. TRY AGAIN IN AN HOUR, OR USE EMAIL.'); return; }
      } catch { /* the email app takes over below */ }
    }
    window.__ach?.('contact');
    openEmail(b);
    setNote(`${direct ? 'THE FORM COULD NOT SEND, SO ' : ''}YOUR EMAIL IS READY TO SEND. IF IT DID NOT OPEN, WRITE TO ${email.toUpperCase()}`);
  };
  const field = (name: 'name' | 'contact') => ({ className: errors[name] ? 'bad' : undefined, 'aria-invalid': errors[name] ? true : undefined, ...register(name, { validate: (v) => v.trim().length >= LIMITS[name][0], maxLength: LIMITS[name][1] }) });

  const form = (
      <form className="of mk" noValidate onSubmit={handleSubmit(send, () => setNote('FILL IN THE MARKED FIELDS'))}>
        <div className="of-h"><span>PROJECT BRIEF · SS-2026</span><span>{direct ? 'GOES STRAIGHT TO SAWON' : 'OPENS IN YOUR EMAIL APP'}</span></div>
        <fieldset className="of-k"><legend>I NEED</legend>{KINDS.map(([value, label]) => <label key={value}><input type="radio" value={value} {...register('kind')} /><span>{label}</span></label>)}</fieldset>
        <label className="of-f"><b>NAME </b><input autoComplete="name" required maxLength={LIMITS.name[1]} {...field('name')} /></label>
        <label className="of-f"><b>EMAIL OR WHATSAPP </b><input autoComplete="email" required maxLength={LIMITS.contact[1]} {...field('contact')} /></label>
        <label className="of-f"><b>WEBSITE </b><input autoComplete="url" inputMode="url" maxLength={LIMITS.website[1]} {...register('website')} /></label>
        <label className="of-f of-w"><b>THE BRIEF</b><textarea rows={4} maxLength={LIMITS.message[1]} placeholder="What the site sells, which markets matter, and what you have tried" {...register('message')} /></label>
        <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty <input tabIndex={-1} autoComplete="off" {...register('extra')} /></label></div>
        <div className="of-s">
          <button type="submit" className="cta" disabled={isSubmitting}>{isSubmitting ? 'SENDING…' : direct ? 'SEND THE BRIEF →' : 'WRITE THE EMAIL →'}</button>
          <span className="of-m" aria-live="polite">
            {note}
          </span>
        </div>
      </form>
  );
  return page ? form : <details className="of-d"><summary className="mk">OR LEAVE A SHORT BRIEF ↓</summary>{form}</details>;
}
