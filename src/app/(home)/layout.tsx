import '@/styles/globals.css';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { EmailHelp } from '@/components/email-help';
import { GoogleTag } from '@/components/google-tag';
import { me } from '@/content';
import { boot } from '@/lib/boot';

export const viewport: Viewport = { themeColor: '#D52D29' };

/** The home sheet has its own page shell: moving to or from the plain pages is a full page load, which gives its effects a clean start and end. */
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preload" href="/fonts/martian-mono-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <GoogleTag />
      </head>
      <body suppressHydrationWarning>{children}<EmailHelp whatsapp={me.whatsapp} /></body>
    </html>
  );
}
