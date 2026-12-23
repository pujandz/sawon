import { site } from '@/content';

const start = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());";

/** Google Tag Manager, for the head of every page. Left out of preview and development builds, so tests are not counted as visits. */
export function GoogleTag() {
  if (process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview') return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${site.tagManager}`} />
      <script dangerouslySetInnerHTML={{ __html: start }} />
    </>
  );
}
