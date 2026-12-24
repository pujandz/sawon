import { me } from '@/content';
import { docs, toMarkdown } from '@/lib/markdown';

export const dynamic = 'force-static';

/** The whole site in one file, for assistants that read it in one go. */
export const GET = () => new Response(`<!-- ${me.name}: every page of the website in one file -->\n\n${docs.map(toMarkdown).join('\n---\n\n')}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
