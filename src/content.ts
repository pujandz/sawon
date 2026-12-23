// All wording on the site lives here. Every fact comes from sawonsaha.com (read on 23 December 2026).
// Change the text and save. In development the page updates by itself; for the live site run: npm run build

export const site = {
  url: 'https://sawonsaha.com/',
  title: 'Sawon Saha: SEO & AEO Specialist in Dhaka, Bangladesh',
  description: 'SEO Team Lead at Algomindz. Technical SEO, content, local SEO and answer engine optimization, with six case studies and the numbers behind each one.',
  ogTitle: 'Sawon Saha: SEO & AEO Specialist',
  ogDescription: 'Found in Google, quoted in AI answers. Six case studies with the numbers, and plain answers about SEO and AEO.',
  updated: '2026-12-23',
};

export const me = {
  name: 'Sawon Saha',
  role: 'SEO & AEO Specialist',
  role2: 'SEO Team Lead at Algomindz',
  base: 'Dhaka · GMT+6 · Remote',
  email: 'sawon.s907@gmail.com',
  phone: '+880 1674-484996',
  whatsapp: 'https://wa.me/8801674484996',
  linkedin: 'https://linkedin.com/in/sawonsaha',
  recommendations: 'https://www.linkedin.com/in/sawonsaha/details/recommendations/',
  twitter: 'https://twitter.com/sawonsaha9',
  quora: 'https://quora.com/profile/Sawon-Saha-1',
  medium: 'https://medium.com/@sawon.s907',
};

export const hero = {
  intro: 'I’m Sawon Saha, an SEO and AEO specialist in Dhaka, Bangladesh, and SEO Team Lead at Algomindz. I help businesses get found in Google Search and cited in AI answers such as Google AI Overviews, ChatGPT and Perplexity. The work covers technical SEO, content, links and local search, for clients in Bangladesh and abroad.',
  status: 'Available for projects · Dhaka / remote',
  pass: [['BASE', 'DHAKA, GMT+6'], ['FIELD', 'GOOGLE, AI ANSWERS'], ['LEAD', 'SEO TEAM, ALGOMINDZ'], ['CERT', 'GOOGLE, SEMRUSH, COURSERA']],
  experience: ([
    { group: 'NOW' },
    { n: '2025—', t: 'Algomindz', d: 'SEO TEAM LEAD · DHAKA, REMOTE' },
    { group: 'BEFORE' },
    { n: '2022—25', t: 'Digitomark', d: 'SEO SPECIALIST · DHAKA, REMOTE' },
    { n: '2022—23', t: 'Dcastalia Limited', d: 'SEO EXECUTIVE · DHAKA' },
    { group: 'SO FAR' },
    { n: '80+', t: 'SEO projects delivered', d: 'ACROSS 10+ INDUSTRIES' },
    { n: '4', t: 'Certifications', d: 'GOOGLE, SEMRUSH AND COURSERA', href: '#awards' },
  ] as ({ group: string } | { n: string; t: string; d: string; href?: string })[]),
};

export const services = {
  intro: 'I run SEO from the first audit to the monthly report. A page now has two readers besides the customer: the search engine that ranks it and the answer engine that quotes it. Here is what I do for both, with the cases where I did it.',
  list: [
    { t: 'Answer engine optimization (AEO): pages that Google AI Overviews, ChatGPT and Perplexity can quote', cases: 'saas-brand-authority fintech-content-strategy' },
    { t: 'Technical SEO: a 200+ point audit, crawl errors, Core Web Vitals, structured data', cases: 'ecommerce-seo-recovery fashion-ecommerce-growth' },
    { t: 'On-page SEO and content: keyword research, topic clusters, page structure, internal links', cases: 'fintech-content-strategy saas-brand-authority' },
    { t: 'Local SEO: Google Business Profile, citations, reviews and location pages', cases: 'local-service-maps-ranking bangladesh-retail-local-seo' },
    { t: 'Link building: digital PR, guest posting, broken link reclamation, HARO outreach', cases: 'ecommerce-seo-recovery saas-brand-authority' },
  ],
};

export const marks = [
  ['m-sel', 'Flagship work'], ['m-gen', 'Technical SEO'], ['m-typ', 'Content and on-page'], ['m-brd', 'Links and authority'], ['m-loc', 'Local SEO'], ['m-3d', 'E-commerce'],
];

type Chart = { title: string; alt: string } & (
  | { kind: 'bars'; groups: { name: string; a: number; b: number; la: string; lb: string }[] }
  | { kind: 'scale'; max: number; a: number; b: number }
  | { kind: 'rating'; a: number; b: number }
  | { kind: 'ladder' }
);
export type CaseStudy = {
  slug: string; ref: string; ink: string; inkName: string; mark: string; flagship: boolean;
  name: string; h: string[]; kicker: string; res: string; cat: string; time: string; fact: string;
  seo: { title: string; description: string; about: string[] };
  intro: string; spec: [string, string][]; challenge: string; approach: string; result: string;
  did: string[]; nums: [string, string][];
  art: { big: string; count: { to: number; pre: string; suf: string } | { list: string[] }; label: string; sub: string; chart: Chart; steps: string[] };
};

export const cases: CaseStudy[] = [
  {
    slug: 'ecommerce-seo-recovery', ref: 'ECM-RC', ink: '#1F3F7A', inkName: 'NAVY', mark: 'm-3d', flagship: true,
    name: 'E-Commerce SEO Recovery', h: ['E-Commerce', 'SEO Recovery'], kicker: 'E-COMMERCE SEO · TRAFFIC RECOVERY',
    res: '+320% organic traffic in 8 months', cat: 'E-COMMERCE · 8 MONTHS', time: '8 months', fact: 'AFTER A GOOGLE UPDATE',
    seo: { title: 'E-Commerce SEO Case Study: +320% Traffic in 8 Months', description: 'An online store lost 40% of its organic traffic after a Google update. See the audit, pruning and links behind a 320% rise and $45K more a month.', about: ['E-commerce SEO', 'Google algorithm update recovery', 'Content pruning', 'E-E-A-T'] },
    intro: 'An online store lost 40% of its organic traffic after a Google algorithm update. Eight months later organic traffic was up 320%, and SEO was adding $45,000 a month in revenue.',
    spec: [['CLIENT', 'E-COMMERCE BRAND'], ['SCOPE', 'TECHNICAL SEO · CONTENT · LINKS'], ['TIME', '8 MONTHS'], ['START', 'TRAFFIC DOWN 40%']],
    challenge: 'Organic traffic had dropped 40% after a Google algorithm update. The store needed to know what the update had marked down before anyone spent money on new pages.',
    approach: 'I started with a full technical audit, then pruned the content: weak pages were removed or merged so the useful ones could carry the site. After that came E-E-A-T work on the pages that stayed, and links from high-authority sites.',
    result: 'Organic traffic rose 320% in eight months. Another 180 keywords reached Google’s top 10, and monthly revenue from SEO grew by $45,000.',
    did: ['Ran a full technical audit', 'Pruned weak content', 'Improved E-E-A-T: experience, expertise, authoritativeness and trust', 'Built links from high-authority sites'],
    nums: [['+320%', 'ORGANIC TRAFFIC · 8 MONTHS'], ['+180', 'KEYWORDS IN THE TOP 10'], ['+$45K', 'MONTHLY REVENUE FROM SEO']],
    art: { big: '+320%', count: { to: 320, pre: '+', suf: '%' }, label: 'ORGANIC TRAFFIC', sub: '8 MONTHS',
      chart: { kind: 'bars', title: 'ORGANIC TRAFFIC · START = 100', groups: [{ name: '', a: 100, b: 420, la: '100', lb: '420' }], alt: 'Bar chart: organic traffic from an index of 100 at the start to 420 after eight months' },
      steps: ['AUDIT', 'PRUNE', 'E-E-A-T', 'LINKS'] },
  },
  {
    slug: 'saas-brand-authority', ref: 'SAS-AU', ink: '#446B00', inkName: 'OLIVE', mark: 'm-brd', flagship: true,
    name: 'SaaS Brand Authority', h: ['SaaS Brand', 'Authority'], kicker: 'SAAS SEO · NEW WEBSITE',
    res: 'Domain Authority from 0 to 42 in 12 months', cat: 'SAAS · 12 MONTHS', time: '12 months', fact: '34 FEATURED SNIPPETS',
    seo: { title: 'SaaS SEO Case Study: Domain Authority 0 to 42 in a Year', description: 'How a brand-new SaaS website went from Domain Authority 0 to 42 in twelve months, with 890% more organic sign-ups and 34 featured snippets won.', about: ['SaaS SEO', 'Topic clusters', 'Programmatic SEO', 'Digital PR'] },
    intro: 'A new SaaS website with no Domain Authority, in a crowded niche. Twelve months later its Domain Authority was 42, organic sign-ups were up 890% and the site had won 34 featured snippets.',
    spec: [['CLIENT', 'SAAS COMPANY'], ['SCOPE', 'CONTENT STRATEGY · DIGITAL PR'], ['TIME', '12 MONTHS'], ['START', 'BRAND-NEW WEBSITE']],
    challenge: 'The website was brand new, with zero Domain Authority and a niche full of established names. It had to earn trust and traffic at the same time.',
    approach: 'A topic cluster plan gave each section of the site one clear subject. Programmatic SEO covered the many specific searches around it, digital PR earned the links, and landing pages were written to turn visits into sign-ups.',
    result: 'Domain Authority went from 0 to 42 in twelve months and organic sign-ups rose 890%. The site also won 34 featured snippets, which reward the same short, direct answers that AI engines quote.',
    did: ['Planned topic clusters', 'Built out programmatic SEO pages', 'Earned links through digital PR', 'Wrote landing pages around conversion'],
    nums: [['0 → 42', 'DOMAIN AUTHORITY · 12 MONTHS'], ['+890%', 'ORGANIC SIGN-UPS'], ['34', 'FEATURED SNIPPETS WON']],
    art: { big: '0>42', count: { to: 42, pre: '', suf: '' }, label: 'DOMAIN AUTHORITY', sub: '12 MONTHS, FROM 0',
      chart: { kind: 'scale', title: 'DOMAIN AUTHORITY · SCALE 0 TO 100', max: 100, a: 0, b: 42, alt: 'Scale from 0 to 100: Domain Authority moved from 0 to 42 in twelve months' },
      steps: ['CLUSTERS', 'PAGES', 'DIGITAL PR', 'LANDING'] },
  },
  {
    slug: 'local-service-maps-ranking', ref: 'LOC-MP', ink: '#1E5A44', inkName: 'BOTTLE GREEN', mark: 'm-loc', flagship: false,
    name: 'Local Service Maps Ranking', h: ['Local Service', 'Maps Ranking'], kicker: 'LOCAL SEO · GOOGLE MAPS',
    res: 'Google Maps: from page 3 to #1 in 3 months', cat: 'LOCAL · 3 MONTHS', time: '3 months', fact: '+560% CALLS',
    seo: { title: 'Local SEO Case Study: Google Maps Page 3 to #1', description: 'A home services company moved from page 3 to #1 on Google Maps in three months. See the profile, citation and review work behind 560% more calls.', about: ['Local SEO', 'Google Maps', 'Google Business Profile', 'Local citations'] },
    intro: 'A home services company that nobody could find on Google Maps. Three months of local SEO took it from page 3 to the #1 position, and phone calls from its Google profile rose 560%.',
    spec: [['CLIENT', 'LOCAL HOME SERVICES'], ['SCOPE', 'GOOGLE BUSINESS PROFILE · CITATIONS'], ['TIME', '3 MONTHS'], ['START', 'PAGE 3 ON GOOGLE MAPS']],
    challenge: 'The business was invisible in local search while competitors held the top of Google Maps. People who need a repair usually call one of the first names they see.',
    approach: 'I optimized the Google Business Profile and built local citations, so the name, address and phone number match wherever the business is listed. A review strategy and local content did the rest.',
    result: 'The company moved from page 3 to #1 on Google Maps in three months. Phone calls from the profile grew 560%, and 94 more local keywords started to rank.',
    did: ['Optimized the Google Business Profile', 'Built local citations', 'Set up a review strategy', 'Published local content'],
    nums: [['P3 → #1', 'GOOGLE MAPS · 3 MONTHS'], ['+560%', 'PHONE CALLS FROM THE PROFILE'], ['+94', 'LOCAL KEYWORDS RANKING']],
    art: { big: '#1', count: { list: ['PAGE 3', 'PAGE 2', '#1'] }, label: 'GOOGLE MAPS', sub: '3 MONTHS, FROM PAGE 3',
      chart: { kind: 'ladder', title: 'GOOGLE MAPS POSITION', alt: 'Diagram: the business moved from page 3 of Google Maps to the first position on page 1' },
      steps: ['PROFILE', 'CITATIONS', 'REVIEWS', 'CONTENT'] },
  },
  {
    slug: 'fintech-content-strategy', ref: 'FIN-CT', ink: '#5B3A8C', inkName: 'VIOLET', mark: 'm-typ', flagship: false,
    name: 'Fintech Content Strategy', h: ['Fintech', 'Content Strategy'], kicker: 'SAAS SEO · FINANCE',
    res: '+445% organic sessions in 10 months', cat: 'FINTECH · 10 MONTHS', time: '10 months', fact: '+890% SIGN-UPS',
    seo: { title: 'Fintech SEO Case Study: +445% Sessions in 10 Months', description: 'How a fintech startup with a Domain Rating of 12 grew organic sessions 445% and sign-ups 890% in ten months with expert content and E-E-A-T work.', about: ['Fintech SEO', 'Content strategy', 'Topical authority', 'E-E-A-T'] },
    intro: 'A fintech startup up against established financial brands. Ten months of content work brought 445% more organic sessions and 890% more organic sign-ups.',
    spec: [['CLIENT', 'FINTECH STARTUP'], ['SCOPE', 'CONTENT STRATEGY · E-E-A-T'], ['TIME', '10 MONTHS'], ['START', 'DOMAIN RATING 12']],
    challenge: 'Organic visibility was low, and the competition was made up of established financial brands. Google also looks harder at financial content, because bad advice there can cost people money.',
    approach: 'I mapped the topics the brand needed to cover to be seen as an authority. The long-form articles were written by experts, and the site was reworked to show that expertise clearly.',
    result: 'Organic sessions grew 445% in ten months and organic sign-ups 890%. Domain Rating went from 12 to 38.',
    did: ['Mapped the topics behind topical authority', 'Planned long-form content written by experts', 'Optimized the site for E-E-A-T'],
    nums: [['+445%', 'ORGANIC SESSIONS · 10 MONTHS'], ['+890%', 'ORGANIC SIGN-UPS'], ['12 → 38', 'DOMAIN RATING']],
    art: { big: '+445%', count: { to: 445, pre: '+', suf: '%' }, label: 'ORGANIC SESSIONS', sub: '10 MONTHS',
      chart: { kind: 'scale', title: 'DOMAIN RATING · SCALE 0 TO 100', max: 100, a: 12, b: 38, alt: 'Scale from 0 to 100: Domain Rating moved from 12 to 38' },
      steps: ['TOPIC MAP', 'EXPERTS', 'E-E-A-T'] },
  },
  {
    slug: 'bangladesh-retail-local-seo', ref: 'RTL-LC', ink: '#94390A', inkName: 'RUST', mark: 'm-loc', flagship: false,
    name: 'Retail Chain Local SEO', h: ['Retail Chain', 'Local SEO'], kicker: 'LOCAL SEO · BANGLADESH',
    res: '+380% Local Pack appearances in 4 months', cat: 'RETAIL · 4 MONTHS', time: '4 months', fact: 'REVIEWS 3.2 TO 4.7',
    seo: { title: 'Local SEO in Bangladesh: Retail Chain Case Study', description: 'A retail chain in Bangladesh raised its Local Pack appearances 380% in four months. See the profile, NAP, review and schema work for every branch.', about: ['Local SEO', 'Bangladesh', 'Google Business Profile', 'NAP consistency', 'Local schema markup'] },
    intro: 'A retail chain in Bangladesh with a strong brand and several branches missing from Google’s Local Pack. In four months Local Pack appearances rose 380%, and store visits from Maps rose 215%.',
    spec: [['CLIENT', 'MULTI-LOCATION RETAIL CHAIN'], ['SCOPE', 'GOOGLE BUSINESS PROFILE · SCHEMA'], ['TIME', '4 MONTHS'], ['START', 'REVIEW SCORE 3.2']],
    challenge: 'People knew the brand, but many of its branches did not appear in the Local Pack, the map results Google shows for searches like “shop near me”.',
    approach: 'Every branch got a managed Google Business Profile. I audited NAP consistency (name, address and phone number), ran review campaigns and added local schema markup to the website.',
    result: 'Local Pack appearances rose 380% in four months and store visits from Maps 215%. The average review score went from 3.2 to 4.7.',
    did: ['Managed Google Business Profiles for every location', 'Audited NAP consistency', 'Ran review campaigns', 'Added local schema markup'],
    nums: [['+380%', 'LOCAL PACK APPEARANCES'], ['+215%', 'STORE VISITS FROM MAPS'], ['3.2 → 4.7', 'REVIEW SCORE']],
    art: { big: '+380%', count: { to: 380, pre: '+', suf: '%' }, label: 'LOCAL PACK', sub: '4 MONTHS',
      chart: { kind: 'rating', title: 'REVIEW SCORE · OUT OF 5', a: 3.2, b: 4.7, alt: 'Review score out of five: 3.2 before, 4.7 after' },
      steps: ['PROFILES', 'NAP', 'REVIEWS', 'SCHEMA'] },
  },
  {
    slug: 'fashion-ecommerce-growth', ref: 'FSH-GR', ink: '#94194C', inkName: 'BERRY', mark: 'm-gen', flagship: false,
    name: 'Fashion E-Commerce Growth', h: ['Fashion', 'E-Commerce Growth'], kicker: 'E-COMMERCE SEO · CORE WEB VITALS',
    res: '+267% organic revenue in 6 months', cat: 'FASHION · 6 MONTHS', time: '6 months', fact: 'BOUNCE RATE DOWN 35%',
    seo: { title: 'Fashion E-Commerce SEO Case Study: +267% Revenue', description: 'How a fashion store raised organic revenue 267% in six months and cut its bounce rate 35% with Core Web Vitals fixes and category page optimization.', about: ['E-commerce SEO', 'Core Web Vitals', 'Category page SEO', 'Product structured data'] },
    intro: 'A fashion store whose search visitors left quickly and seldom bought. Six months of technical and category page work raised organic revenue by 267% and cut the bounce rate by 35%.',
    spec: [['CLIENT', 'FASHION E-COMMERCE BRAND'], ['SCOPE', 'TECHNICAL SEO · CATEGORY PAGES'], ['TIME', '6 MONTHS'], ['START', 'HIGH BOUNCE, LOW CONVERSION']],
    challenge: 'Organic visitors were arriving, but the bounce rate was high and few of them bought anything. More traffic would only have sent more people to pages that lost them.',
    approach: 'A technical UX audit showed where visitors dropped out. I improved Core Web Vitals, optimized the category pages and added structured data for products.',
    result: 'Organic revenue rose 267% in six months and the bounce rate fell 35%. Another 180 keywords reached the top 10.',
    did: ['Ran a technical UX audit', 'Improved Core Web Vitals', 'Optimized category pages', 'Added structured data for products'],
    nums: [['+267%', 'ORGANIC REVENUE · 6 MONTHS'], ['−35%', 'BOUNCE RATE'], ['+180', 'KEYWORDS IN THE TOP 10']],
    art: { big: '+267%', count: { to: 267, pre: '+', suf: '%' }, label: 'ORGANIC REVENUE', sub: '6 MONTHS',
      chart: { kind: 'bars', title: 'BEFORE AND AFTER · START = 100', groups: [{ name: 'REVENUE', a: 100, b: 367, la: '100', lb: '367' }, { name: 'BOUNCE RATE', a: 100, b: 65, la: '100', lb: '65' }], alt: 'Bar chart with the start at 100: organic revenue rises to 367 and bounce rate falls to 65' },
      steps: ['UX AUDIT', 'SPEED', 'CATEGORIES', 'SCHEMA'] },
  },
];

export const credentials = {
  rows: [
    { n: '2025', t: 'SEO Team Lead at Algomindz, current', d: 'Dhaka, remote · since February 2025', mark: 'm-sel' },
    { n: '2024', t: '80+ SEO projects, delivered', d: 'Across 10+ industries', mark: 'm-awd' },
    { n: '2022', t: 'Semrush SEO Toolkit, certified', d: 'Advanced level', mark: 'm-awd' },
    { n: '2021', t: 'Google Analytics Individual Qualification, certified', d: 'GAIQ · Google', mark: 'm-awd' },
    { n: 'CERT', t: 'Foundations of Digital Marketing and E-commerce, certified', d: 'Google, through Coursera', mark: 'm-awd' },
    { n: 'CERT', t: 'Introduction to Search Engine Optimization, certified', d: 'Coursera', mark: 'm-awd' },
  ],
  stamps: ['GOOGLE ×1', 'SEMRUSH ×1', 'COURSERA ×2'],
  // name, and its logo in public/media/brands
  trusted: [
    ['Mir Group', 'mir-group.svg'], ['Banglalink', 'banglalink.png'], ['Greendelta Insurance', 'greendelta.png'], ['United Hospital', 'united-hospital.png'],
    ['Haier', 'haier.webp'], ['Shanta Holdings', 'shanta-holdings.webp'], ['Concord Real Estate', 'concord.svg'], ['Anwar Landmark', 'anwar-landmark.svg'],
    ['Rangs eMart', 'rangs-emart.png'], ['Truck Lagbe', 'truck-lagbe.png'], ['PFEC Global', 'pfec.webp'], ['Ventura Properties', 'ventura.png'],
    ['Usha', 'usha.png'], ['Shomvob', 'shomvob.png'], ['Union Limited', 'union-limited.png'], ['Cubic', 'cubic.png'],
    ['JCX', 'jcx.png'], ['GMQ Global', 'gmq.png'], ['Skillup Education', 'skillup.png'], ['RITZ', 'ritz.png'],
    ['Nova Care', 'nova-care.png'], ['Nilas Property', 'nilas-property.png'], ['Norman', 'norman.png'], ['Accousource', 'accousource.png'],
    ['Tripbooking', 'tripbooking.png'], ['Citymash', 'citymash.png'], ['Dr. Lubna Mariam', 'dr-lubna-mariam.png'], ['Dubai Buggy Adventure', 'dubai-buggy.png'],
    ['Juteque', 'juteque.png'], ['KHL', 'khl.png'], ['Little Squify', 'little-squify.png'], ['Lazeez Bazar', 'lazeez-bazar.png'],
    ['Meteors', 'meteors.png'], ['Seraphic', 'seraphic.png'], ['Shaggy Bedding', 'shaggy-bedding.png'], ['Vape Dream Hub', 'vape-dream-hub.png'],
    ['All Basic Care', 'all-basic-care.png'], ['Khanakber', 'khanakber.png'], ['Welkin Aviation', 'welkin-aviation.png'], ['NuMi Aesthetics', 'numi-aesthetics.webp'],
  ],
};

// Word for word from sawonsaha.com/about-me
export const recommendations = [
  { who: 'Shariful Islam', role: 'Sr. Brand & Communication Executive, Crown Cement PLC', q: 'I’ve closely collaborated with Sawon Saha on Mir Group’s SEO projects. His profound expertise in SEO, SEM, SEO Copywriting, and SEO Audits has consistently driven outstanding success in our Google search results. Beyond his technical skills, his cooperative nature and professionalism highlight his excellence.' },
  { who: 'Parveen Abedin', role: 'Digital Strategy & Research Specialist', q: 'Sawon is a hardworking professional who has a very strong understanding of how SEO works for businesses. Through his expert skills, he has improved the search engine rankings for many brands. I would recommend him as a great SEO expert due to his passion and consistent efficiency.' },
  { who: 'Arindam Saha', role: 'Brand, Advertising, Digital Marketing', q: 'Sawon was part of my team from the very beginning. He quickly became renowned among his colleagues for his stunning learning ability and impeccable execution of his duties, especially in the field of SEO. I can confidently say that he was the fastest learner I have ever worked with.' },
  { who: 'Pujan Kumar Saha', role: 'SEO, AEO, GEO Growth Specialist', q: 'Sawon Saha is a motivated, forward thinking and intelligent SEO specialist who has lots of knowledge in his field. Proactive, energetic and totally organized. Brilliant SEO specialist. He showed a high level of SEO audit, on-site SEO, off-site SEO, link building, content strategy and other technical skills.' },
];

export const about = {
  lead: 'I make websites easy to find and easy to quote.',
  body: 'I’m an SEO Team Lead and AEO specialist in Dhaka, Bangladesh. I have worked in search since January 2022, first as an SEO Executive at Dcastalia Limited and then as an SEO Specialist at Digitomark, where I ran client projects from strategy to reporting. Since February 2025 I have led the SEO team at Algomindz. My clients have come from e-commerce, SaaS, local services, real estate, healthcare, legal and B2B, in Bangladesh and in the US, UK, Canada, Australia and the UAE.',
  how: [
    'Audit first. I want to know what is broken before anyone writes a new page.',
    'One roadmap for each site. A store and a law firm need different things from search.',
    'A review every month. When the numbers change, the plan changes too.',
  ],
  cv: [['NAME', 'SAWON SAHA'], ['ROLE', 'SEO TEAM LEAD, ALGOMINDZ'], ['EXP', 'SINCE 2022 · DCASTALIA, DIGITOMARK, ALGOMINDZ'], ['WORK', '80+ PROJECTS · 10+ INDUSTRIES'], ['CERT', 'GOOGLE · SEMRUSH · COURSERA'], ['BASE', 'DHAKA · GMT+6 · REMOTE']],
};

export const process = {
  lead: ['Four stages.', 'The first one is always an audit.'],
  body: 'Every project starts with an audit and comes back to the numbers each month. The tools stay the same. The plan depends on the site and the industry it works in.',
  stages: [
    { tab: 'AUDIT', t: 'Audit and competitors', mark: 'm-loc', d: 'A technical audit of 200+ points and a competitor analysis. It covers technical health, on-page factors, off-page signals and content gaps.', g: 'A list of what to fix, in order of priority, with an action plan.', s: ['ecommerce-seo-recovery', 'fashion-ecommerce-growth'] },
    { tab: 'ROADMAP', t: 'Roadmap', mark: 'm-typ', d: 'Keyword research mapped to the buyer journey, then one plan for technical fixes, on-page work, content and links.', g: 'A custom roadmap for your site and your industry.', s: ['fintech-content-strategy', 'saas-brand-authority'] },
    { tab: 'BUILD', t: 'Fixes, content and links', mark: 'm-gen', d: 'Technical fixes, on-page optimization, new content, schema markup and link building. Key answers go near the top of the page, where readers and AI engines can find them.', g: 'Fixes, pages and links going live against the roadmap.', s: ['local-service-maps-ranking', 'bangladesh-retail-local-seo'] },
    { tab: 'REVIEW', t: 'Monthly review', mark: 'm-sel', d: 'A monthly performance review built from Google Search Console, Google Analytics 4 and Looker Studio. The next month’s work follows from what the numbers show.', g: 'A monthly report and a call to go through it.', s: null },
  ],
  timing: 'TECHNICAL FIXES: WEEKS · RANKINGS: 3 TO 6 MONTHS · STRONG GROWTH: 6 TO 12',
  tools: 'AHREFS · SEMRUSH · SEARCH CONSOLE · SCREAMING FROG · MOZ PRO · GA4 · LOOKER STUDIO',
};

export const answers = {
  lead: 'SEO and AEO, answered.',
  intro: 'SEO helps a page rank in search results. AEO helps the same page get quoted when an AI tool answers the question itself. Most sites need both, and they share most of the groundwork.',
  table: {
    head: ['', 'SEO', 'AEO'],
    rows: [
      ['Goal', 'Rank a page in search results', 'Get a page cited in an AI answer'],
      ['Where it shows', 'Google Search, Google Maps, Bing', 'Google AI Overviews, ChatGPT, Perplexity'],
      ['What gets picked', 'A whole page', 'A passage that answers one question'],
      ['Main work', 'Crawling, page speed, content, links', 'Direct answers, clear names and facts, structured data'],
      ['How to measure', 'Rankings, organic clicks, revenue', 'Citations in answers, visits from AI tools'],
    ],
  },
  faq: [
    { q: 'What is answer engine optimization (AEO)?', a: 'Answer engine optimization is the practice of preparing content so that AI answers can find it, understand it and cite it. It covers Google AI Overviews, ChatGPT, Perplexity and similar tools. AEO works alongside SEO, because an answer engine still has to find a page and trust it before it quotes it.' },
    { q: 'How long does SEO take to show results?', a: 'Technical fixes can show an effect within weeks. Most campaigns see meaningful ranking improvements in three to six months, and strong organic growth usually becomes visible between month six and month twelve. The starting point matters too: a new website normally needs longer than an established one.' },
    { q: 'What does your SEO process look like?', a: 'I start with a technical audit and a competitor analysis. From those I build a roadmap that covers technical fixes, on-page optimization, content and link building. Every month I review the results in Google Search Console, Google Analytics 4 and Looker Studio, then adjust the plan to what they show.' },
    { q: 'Do you work with clients outside Bangladesh?', a: 'Yes. I’m based in Dhaka and work remotely with clients in the United States, the United Kingdom, Canada, Australia and the United Arab Emirates. Calls happen on Zoom, and everything between calls goes through Slack or email, so each project has one place where decisions are written down.' },
    { q: 'Which industries do you work with?', a: 'E-commerce, SaaS, local services, real estate, healthcare, legal and B2B. Each one needs its own approach. A store depends on its category and product pages, a local business on Google Maps and reviews, and a healthcare or legal site on showing real expertise.' },
  ],
};

export const contact = {
  lead: 'Have an SEO project in mind? Let’s talk.',
  body: 'Send me your website address and what you want from search. WhatsApp and email both come straight to me.',
  take: ['SEO audit with a prioritized action plan', 'Ongoing SEO: technical, content, links and local', 'AEO for Google AI Overviews, ChatGPT and Perplexity'],
};

export const facts = {
  title: 'About Sawon Saha: SEO Team Lead & AEO Specialist',
  description: 'Who Sawon Saha is: SEO Team Lead at Algomindz in Dhaka, with work history, certifications, case results, services and contact details on one page.',
  intro: 'Sawon Saha is an SEO Team Lead and AEO specialist based in Dhaka, Bangladesh. He leads the SEO team at Algomindz and works remotely with clients in Bangladesh, the US, the UK, Canada, Australia and the UAE. His work covers technical SEO, content, link building, local SEO and answer engine optimization.',
};

export const pages = {
  portfolio: {
    title: 'SEO Case Studies and Portfolio: Sawon Saha',
    description: 'Six SEO case studies by Sawon Saha: e-commerce, SaaS, local, fintech, retail and fashion. Each one shows the start, the work and the numbers after it.',
    h: 'Six cases, with the numbers',
    intro: 'E-commerce, SaaS, local services, fintech, retail and fashion. Every case shows where the site started, what I did and what changed.',
  },
  contact: {
    title: 'Contact Sawon Saha: SEO & AEO Specialist in Dhaka',
    description: 'Write to Sawon Saha about an SEO audit, ongoing SEO or answer engine optimization. WhatsApp, email, phone and a short project brief on one page.',
    h: 'Let’s talk about your site',
  },
  blog: {
    title: 'SEO & AEO Blog: Sawon Saha',
    description: 'SEO and AEO reading from Sawon Saha: six case studies written out from start to result, and plain answers to common questions about search.',
    h: 'SEO & AEO blog',
    intro: 'New articles are coming soon. Follow me on Medium for SEO insights, or start with the case studies and answers below.',
  },
};
