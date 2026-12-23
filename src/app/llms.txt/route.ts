import { cases, facts, me, site, talk } from '@/content';

export const dynamic = 'force-static';

export function GET() {
  const text = `# ${me.name}

> ${facts.intro}

## Pages

- [Home](${site.url}): services, case studies, process, answers about SEO and AEO
- [About](${site.url}about-me/): work history, certifications, tools, contact details
- [Portfolio](${site.url}portfolio/): all ${cases.length} case studies with their results
- [Contact](${site.url}contact-us/): WhatsApp, email, phone and a project brief
- [Blog](${site.url}blog/): case studies and answers to read

## Speaking

- [${talk.event}](${talk.url}), ${talk.place}: ${talk.role.toLowerCase()}, "${talk.title}"

## Case studies

${cases.map((c) => `- [${c.name}](${site.url}${c.slug}/): ${c.res}`).join('\n')}

## Contact

- Email: ${me.email}
- WhatsApp: ${me.whatsapp}
- LinkedIn: ${me.linkedin}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
