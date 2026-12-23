import '@/styles/globals.css';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { PageMotion } from '@/components/page-motion';
import { PlainShell } from '@/components/plain-shell';
import { device } from '@/lib/boot';

export const viewport: Viewport = { themeColor: '#6C5DFA' };

export default function PagesLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: device }} />
        <link rel="preload" href="/fonts/martian-mono-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="pg"><PlainShell>{children}</PlainShell><PageMotion /></body>
    </html>
  );
}
