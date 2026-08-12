import { LanguageProvider, useLanguage } from './context/LanguageContext';
import useReveal from './hooks/useReveal';

import Nav from './components/Nav';
import Hero from './components/Hero';
import PriceBand from './components/PriceBand';
import Incluso from './components/Incluso';
import Precos from './components/Precos';
import Modelos from './components/Modelos';
import ComoFunciona from './components/ComoFunciona';
import Faq from './components/Faq';
import CtaFinal from './components/CtaFinal';
import FloatCta from './components/FloatCta';
import SocialRail from './components/SocialRail';
import Footer from './components/Footer';

function Page() {
  const { lang } = useLanguage();

  // re-run the reveal-on-scroll effect whenever the language changes,
  // since switching languages re-renders all sections with new .reveal nodes
  useReveal([lang]);

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <PriceBand />
        <Incluso />
        <Precos />
        <Modelos />
        <ComoFunciona />
        <Faq />
        <CtaFinal />
      </main>
      <FloatCta />
      <SocialRail />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
