import '@/styles/globals.css';
import type { Metadata } from 'next';
import { PlainShell } from '@/components/plain-shell';

export const metadata: Metadata = { title: 'Page not found: Sawon Saha', robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="pg">
        <PlainShell>
          <article className="sheet case-in"><p className="mk">404</p><h1 className="case-h">This page is not on the sheet</h1><p className="body">The address may have changed. The case studies and contact details are on the home page.</p><p><a className="cta mk" href="/">GO TO THE HOME PAGE →</a></p></article>
        </PlainShell>
      </body>
    </html>
  );
}
