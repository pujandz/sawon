import { cases, facts, me, site, talk } from '@/content';
import { machineFiles, mainDocs, mdPath } from '@/lib/markdown';

export const dynamic = 'force-static';

const md = (path: string) => `([Markdown](${site.url}${mdPath(path)}))`;

export function GET() {
  const text = `# ${me.name}

> ${facts.intro}

Every page has a Markdown version. To cite a page, use its normal address.

## Pages

${mainDocs.map((d) => `- [${d.name}](${site.url}${d.path}): ${d.about} ${md(d.path)}`).join('\n')}

## Case studies

${cases.map((c) => `- [${c.name}](${site.url}${c.slug}/): ${c.res} ${md(`${c.slug}/`)}`).join('\n')}

## Speaking

- [${talk.event}](${talk.url}), ${talk.place}: ${talk.role.toLowerCase()}, "${talk.title}"

## Contact

- Email: ${me.email}
- WhatsApp: ${me.whatsapp}
- LinkedIn: ${me.linkedin}

## Optional

${machineFiles.slice(1, 2).map(([name, path, what]) => `- [${name}](${site.url}${path}): ${what}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
