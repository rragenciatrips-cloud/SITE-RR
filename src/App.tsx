import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { QuoteFormCard } from './components/QuoteFormCard';
import { CredibilityStrip } from './components/CredibilityStrip';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ExclusiveBonusesSection } from './components/ExclusiveBonusesSection';
import { ProvenSavingsSection } from './components/ProvenSavingsSection';
import { DestinationsSection } from './components/DestinationsSection';
import { ServicesSection } from './components/ServicesSection';
import { SmartSearchDifferentialsSection } from './components/SmartSearchDifferentialsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CredibilitySecuritySection } from './components/CredibilitySecuritySection';
import { FoundersSection } from './components/FoundersSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileStickyBar } from './components/MobileStickyBar';
import { RecentQuoteToast } from './components/RecentQuoteToast';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { initAnalyticsIntegrations } from './utils/tracking';

export default function App() {
  const [selectedService, setSelectedService] = useState(
    'Cotação personalizada (Passagem e viagem)'
  );
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [prefillDestination, setPrefillDestination] = useState<{
    name: string;
    trigger: number;
  } | null>(null);

  useEffect(() => {
    initAnalyticsIntegrations();
  }, []);

  const scrollToQuoteForm = useCallback((_origin?: string) => {
    const formEl = document.getElementById('cotacao');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      setFocusTrigger((prev) => prev + 1);
    }, 350);
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToQuoteForm('service_card');
    },
    [scrollToQuoteForm]
  );

  const handleSelectDestination = useCallback(
    (destinationName: string, defaultService: string) => {
      setSelectedService(defaultService);
      setPrefillDestination((prev) => ({
        name: destinationName,
        trigger: (prev?.trigger ?? 0) + 1,
      }));
      scrollToQuoteForm('destination_card');
    },
    [scrollToQuoteForm]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F6] text-[#052858] overflow-x-clip">
      <ScrollProgressBar />
      <Header onRequestQuote={scrollToQuoteForm} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSlideshow onRequestQuote={scrollToQuoteForm} />
        <QuoteFormCard
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          focusTrigger={focusTrigger}
          prefillDestination={prefillDestination}
        />
        <CredibilityStrip />
        <ProvenSavingsSection onRequestQuote={scrollToQuoteForm} />
        <ExclusiveBonusesSection onRequestQuote={scrollToQuoteForm} />
        <TestimonialsSection />
        <DestinationsSection onSelectDestination={handleSelectDestination} />
        <ServicesSection onSelectService={handleSelectService} />
        <SmartSearchDifferentialsSection onRequestQuote={scrollToQuoteForm} />
        <HowItWorksSection onRequestQuote={scrollToQuoteForm} />
        <CredibilitySecuritySection onRequestQuote={scrollToQuoteForm} />
        <FoundersSection />
        <FaqSection />
        <FinalCtaSection onRequestQuote={scrollToQuoteForm} />
      </main>

      <Footer />
      <RecentQuoteToast onSelectDestination={handleSelectDestination} />
      <MobileStickyBar onRequestQuote={scrollToQuoteForm} />
      <FloatingWhatsApp />
    </div>
  );
}
