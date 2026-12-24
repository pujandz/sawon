import { site } from '@/content';
import { docs, mdPath, toMarkdown } from '@/lib/markdown';

/** Every page as Markdown. next.config.ts sends /about-me.md, and requests that ask for text/markdown, to this route. */
export const dynamic = 'force-static';
export const dynamicParams = false;
const nameOf = (path: string) => mdPath(path).replace(/\.md$/, '');
export const generateStaticParams = () => docs.map((d) => ({ page: nameOf(d.path) }));

export async function GET(_: Request, { params }: { params: Promise<{ page: string }> }) {
  const { page } = await params, doc = docs.find((d) => nameOf(d.path) === page);
  if (!doc) return new Response(null, { status: 404 });
  // search engines should show the page people read, so the Markdown names it as the original
  return new Response(toMarkdown(doc), { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Content-Disposition': 'inline', Vary: 'Accept', Link: `<${site.url}${doc.path}>; rel="canonical"` } });
}
