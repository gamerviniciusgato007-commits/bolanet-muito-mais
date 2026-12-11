import { Header, WhatsAppFloat } from "./Header";
import { BenefitsBar, BenefitsMosaic, Hero } from "./HeroBenefits";
import { Clube, Medicos, TV } from "./Campaigns";
import { Cobertura, FAQ, Planos, ProvaSocial } from "./PlansSupport";
import { Indicacao, IndicacaoDestaque } from "./Indicacao";
import { Footer } from "./Footer";
import { HighlightsCarousel } from "./HighlightsCarousel";

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HighlightsCarousel />
        <IndicacaoDestaque />
        <Hero />
        <BenefitsBar />
        <BenefitsMosaic />
        <Medicos />
        <TV />
        <Clube />
        <Planos />
        <Cobertura />
        <ProvaSocial />
        <Indicacao />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}