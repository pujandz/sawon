import '@/styles/globals.css';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { GoogleTag } from '@/components/google-tag';
import { PageMotion } from '@/components/page-motion';
import { PlainShell } from '@/components/plain-shell';
import { device } from '@/lib/boot';

export const viewport: Viewport = { themeColor: '#D52D29' };

export default function PagesLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: device }} />
        <link rel="preload" href="/fonts/martian-mono-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <GoogleTag />
      </head>
      <body className="pg"><PlainShell>{children}</PlainShell><PageMotion /></body>
    </html>
  );
}
