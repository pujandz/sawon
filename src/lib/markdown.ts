import { about, answers, cases, certifications, contact, credentials, facts, hero, history, me, pages, process as work, profiles, recommendations, services, site, talk, tools, type CaseStudy } from '@/content';

/* The Markdown version of every page, written from the same wording as the page itself. */

/** The page's path to its Markdown address: '' is index.md, 'about-me/' is about-me.md. */
export const mdPath = (path: string) => `${path.replace(/\/$/, '') || 'index'}.md`;

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n');
const steps = (items: readonly string[]) => items.map((item, i) => `${i + 1}. ${item}`).join('\n');
const link = (name: string, path: string) => `[${name}](${site.url}${path})`;
const caseLink = (slug: string) => link(cases.find((c) => c.slug === slug)?.name ?? slug, `${slug}/`);
const table = (head: readonly string[], rows: readonly (readonly string[])[]) => [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n');
const names: Record<string, string> = Object.fromEntries(['SEO', 'AEO', 'ASO', 'AI', 'B2B', 'Google', 'Dhaka', 'Lighthouse', 'Core Web Vitals', 'January', 'November'].map((name) => [name.toLowerCase(), name]));
/** The pages print some labels in capitals. Here they read as normal text, and names keep their own capitals. */
const plain = (s: string) => s.toLowerCase().replace(new RegExp(`\\b(${Object.keys(names).join('|')})\\b`, 'g'), (word) => names[word]);
const sentence = (s: string) => { const text = plain(s); return text.charAt(0).toUpperCase() + text.slice(1); };

const results = list(cases.map((c) => `${link(c.name, `${c.slug}/`)}: ${c.res}`));
const serviceList = list(services.list.map((s) => `${s.t}. Seen in: ${s.cases.split(' ').map(caseLink).join(', ')}`));
const jobs = list(history.map((r) => `${r.when}: **${r.job}** ${r.about}`));
const papers = list(certifications.map(([when, name]) => `${when}: ${name}`));
const speech = `- 2025: **${talk.role}, [${talk.event}](${talk.url}).** ${talk.place}. ${talk.title}.`;
const faq = answers.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
const reach = list([`Email: ${me.email}`, `Phone: ${me.phone}`, `WhatsApp: ${me.whatsapp}`, `Base: ${me.base}`, ...profiles.map(([url, name]) => `${name}: ${url}`)]);

type Doc = { path: string; name: string; title: string; about: string; body: string };

const home: Doc = {
  path: '', name: 'Home', title: `${me.name}: ${me.role}`, about: 'services, case studies, process, answers about SEO and AEO',
  body: `${hero.intro}

${hero.status}

## What I do

${services.intro}

${serviceList}

## Selected work

${results}

## Credentials

${list(credentials.rows.map((r) => `${r.t} (${r.d})`))}
${speech}

### Trusted by

${credentials.trusted.map(([name]) => name).join(', ')}.

## Recommendations

${recommendations.map((r) => `> ${r.q}\n>\n> ${r.who}, ${r.role}`).join('\n\n')}

## About

**${about.lead}**

${about.body}

${list(about.how)}

## Process

${work.lead.join(' ')} ${work.body}

${work.stages.map((s, i) => `### ${i + 1}. ${s.t}\n\n${s.d}\n\nYou get: ${s.g}`).join('\n\n')}

- Timing: technical fixes take weeks, rankings 3 to 6 months, strong growth 6 to 12 months
- Tools: ${tools}

## Answers

${answers.intro}

${table(answers.table.head, answers.table.rows)}

${faq}

## Contact

${contact.lead} ${contact.body}

${list(contact.take)}

${reach}`,
};

const aboutPage: Doc = {
  path: 'about-me/', name: 'About', title: `About ${me.name}`, about: 'work history, certifications, tools, contact details',
  body: `${facts.intro}

## Work history

${jobs}

## Speaking

${speech}

## Certifications

${papers}

## Case results

${results}

## Services

${list(services.list.map((s) => s.t))}

## Tools

${tools}

## Contact and profiles

${reach}`,
};

const portfolio: Doc = {
  path: 'portfolio/', name: 'Portfolio', title: pages.portfolio.h, about: `all ${cases.length} case studies with their results`,
  body: `${pages.portfolio.intro}

${cases.map((c) => `## ${link(c.name, `${c.slug}/`)}\n\n${c.seo.description}\n\n- Result: ${c.res}\n- Field: ${sentence(c.kicker)}`).join('\n\n')}`,
};

const contactPage: Doc = {
  path: 'contact-us/', name: 'Contact', title: pages.contact.h, about: 'WhatsApp, email, phone and a project brief',
  body: `${contact.body}

## What you can ask for

${list(contact.take)}

## Contact details

${reach}`,
};

const blog: Doc = {
  path: 'blog/', name: 'Blog', title: pages.blog.h, about: 'case studies and answers to read',
  body: `${pages.blog.intro}

## Case studies

${list(cases.map((c) => `${link(c.name, `${c.slug}/`)}: ${c.seo.description}`))}

## Questions, answered

${faq}`,
};

/** What each page is the best source for. */
export const sources: [topic: string, page: string, path: string][] = [
  ['Who Sawon Saha is, work history, certifications', 'About', 'about-me/'],
  ['Results for a client', 'Portfolio, or the case’s own page', 'portfolio/'],
  ['Services, process, SEO and AEO answers', 'Home', ''],
  ['How to get in touch', 'Contact', 'contact-us/'],
];
/** Name and value of the facts an assistant is asked for most. */
export const quickFacts: [string, string][] = [
  ['Name', me.name], ['Role', `SEO Team Lead at Algomindz, ${me.role}`], ['Based in', 'Dhaka, Bangladesh (GMT+6), works remotely'], ['Experience', 'In search since January 2022, 80+ SEO projects across 10+ industries'],
  ['Clients in', 'Bangladesh, United States, United Kingdom, Canada, Australia, United Arab Emirates'], ['Speaking', `${talk.role}, ${talk.event}, ${talk.place}`], ['Website', site.url],
];
export const machineFiles: [string, string, string][] = [
  ['llms.txt', 'llms.txt', 'a short index of the site'],
  ['llms-full.txt', 'llms-full.txt', 'every page in one file'],
  ['Any page as Markdown', 'index.md', 'add .md to its address: /about-me/ becomes /about-me.md, and the home page is /index.md'],
  ['Sitemap', 'sitemap.xml', 'every address, for crawlers'],
];

const llm: Doc = {
  path: 'llm-info/', name: 'LLM info', title: pages.llm.h, about: 'checked facts for AI assistants, and which page to cite',
  body: `${pages.llm.intro}

## Quick facts

${list(quickFacts.map(([k, v]) => `${k}: ${v}`))}

## In one paragraph

${facts.intro}

## Services

${serviceList}

## Case results

${results}

## Work history

${jobs}

## Certifications

${papers}

## Which page to cite

${list(sources.map(([topic, page, path]) => `${topic}: ${link(page, path)}`))}

## Please note

${list(pages.llm.notes)}

## Common questions

${faq}

## Official contact and profiles

${reach}

## Files for machines

${list(machineFiles.map(([name, path, what]) => `${link(name, path)}: ${what}`))}`,
};

const caseDoc = (c: CaseStudy): Doc => ({
  path: `${c.slug}/`, name: c.name, title: `${c.name}: ${c.res}`, about: c.res,
  body: `${c.intro}

${list([['FIELD', sentence(c.kicker)], ...c.spec].map(([k, v]) => `${sentence(k)}: ${v}`))}

## Challenge

${c.challenge}

## Approach

${c.approach}

## Result

${c.result}

${list(c.nums.map(([n, what]) => `**${n}** ${plain(what)}`))}

${c.art.chart.alt}.

## What we did

${steps(c.did)}

Order of work: ${c.art.steps.map(plain).join(', ')}.

More work: ${link(`all ${cases.length} case studies`, 'portfolio/')}`,
});

export const mainDocs = [home, aboutPage, portfolio, contactPage, blog, llm];
export const docs = [...mainDocs, ...cases.map(caseDoc)];

export const toMarkdown = (d: Doc) => `# ${d.title}

- Page: ${site.url}${d.path}
- Author: ${me.name}
- Updated: ${site.updated}

${d.body}
`;
