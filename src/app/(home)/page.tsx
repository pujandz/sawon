import { CaseSheet } from '@/components/case-study';
import { Ammo, CursorTool, GoLayer, Hud, PreviewTag, QcTicket, Seal, SymbolDefs, Target } from '@/components/drawings';
import { About, Answers, Contact, Credentials, Footer, Header, Hero, Legend, Preloader, Process, Recommendations, Rule, Services, stageData, VisitorCheck, Work } from '@/components/home-sections';
import { SheetMotion } from '@/components/sheet-motion';
import { JsonLd } from '@/components/ui';
import { cases, site } from '@/content';
import { homeData, pageMeta } from '@/lib/seo';

export const dynamic = 'force-static';
export const metadata = pageMeta(site);

export default function Home() {
  return (
    <>
      <JsonLd graph={homeData} />
      <SymbolDefs />
      <Preloader />
      <Header />
      <main id="top">
        <Hero /><Rule />
        <Legend /><Rule />
        <Services />
        <Work />
        <Credentials /><Rule />
        <Recommendations />
        <About /><Rule />
        <Process /><Rule />
        <Answers /><Rule />
        <VisitorCheck /><Rule />
        <Contact />
        <Footer />
      </main>
      <Seal /><Target /><Ammo /><Hud /><QcTicket /><GoLayer />
      {cases.map((c, i) => <CaseSheet c={c} i={i} key={c.slug} />)}
      <CursorTool /><PreviewTag />
      <SheetMotion stages={stageData} />
    </>
  );
}
