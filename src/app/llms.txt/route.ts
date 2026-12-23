import { cases, facts, me, site } from '@/content';

export const dynamic = 'force-static';

export function GET() {
  const text = `# ${me.name}

> ${facts.intro}

## Pages

- [Home](${site.url}): services, case studies, process, answers about SEO and AEO
- [About](${site.url}about-me/): work history, certifications, tools, contact details

## Case studies

${cases.map((c) => `- [${c.name}](${site.url}works/${c.slug}/): ${c.res}`).join('\n')}

## Contact

- Email: ${me.email}
- WhatsApp: ${me.whatsapp}
- LinkedIn: ${me.linkedin}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
