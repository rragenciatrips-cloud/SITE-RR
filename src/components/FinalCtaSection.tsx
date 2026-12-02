import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface FinalCtaSectionProps {
  onRequestQuote: (origin: string) => void;
}

export function FinalCtaSection({ onRequestQuote }: FinalCtaSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#052858] text-white overflow-hidden"
    >
      {!imgError && (
        <img
          src={SITE_CONFIG.finalCtaBackdrop}
          alt="Asa de aeronave sobrevoando litoral ensolarado ao entardecer"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Overlay moderado para preservar as cores cinematográficas mantendo leitura nítida */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#031B3D]/68 via-[#052858]/58 to-[#031B3D]/78"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight drop-shadow-sm"
            style={{ textWrap: 'balance' }}
          >
            Sua próxima viagem pode começar com uma simples cotação.
          </h2>

          <p className="text-base sm:text-lg text-white/95 mt-4 leading-relaxed max-w-2xl mx-auto drop-shadow-xs">
            Conte com a RR para pesquisar oportunidades, economizar quando
            possível e planejar sua viagem com atendimento personalizado.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { origin: 'final_cta_section' });
                onRequestQuote('final_cta');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-8 py-4 min-h-[54px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-bold text-[13px] sm:text-base tracking-tight shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-center"
            >
              <span>QUERO RECEBER MINHA COTAÇÃO GRATUITA</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <p className="text-xs sm:text-sm text-white/90 font-medium">
              Sem compromisso. Atendimento direto pelo WhatsApp.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
