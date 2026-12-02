import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE_CONFIG } from '../data/siteContent';
import { trackEvent } from '../utils/tracking';

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [showExtras, setShowExtras] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setReducedMotion(true);
      setIsVisible(true);
      setShowExtras(true);
      return;
    }

    let extrasTimer: number | undefined;
    const popTimer = window.setTimeout(() => {
      setIsVisible(true);
      extrasTimer = window.setTimeout(() => {
        setShowExtras(true);
      }, 550);
    }, 3000);

    return () => {
      window.clearTimeout(popTimer);
      if (extrasTimer !== undefined) {
        window.clearTimeout(extrasTimer);
      }
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2 pointer-events-none">
      {showExtras && (
        <div
          aria-hidden="true"
          className={`relative rounded-lg bg-[#052858] text-white text-[11px] font-display font-semibold px-2.5 py-1 shadow-md border border-white/15 tracking-tight ${
            reducedMotion ? '' : 'animate-whatsapp-tooltip-in'
          }`}
        >
          <span>Dúvidas?</span>
          <span className="absolute -bottom-1 right-5 w-2 h-2 bg-[#052858] rotate-45 border-r border-b border-white/15" />
        </div>
      )}

      <div className="relative pointer-events-auto">
        {showExtras && !reducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-whatsapp-pulse -z-10"
          />
        )}

        <a
          href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
            'Olá! Vim pela Landing Page da RR Agência de Viagem e gostaria de falar com o atendimento.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a RR Agência de Viagem pelo WhatsApp"
          onClick={() =>
            trackEvent('whatsapp_click', { origin: 'floating_whatsapp_button' })
          }
          className={`relative inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#052858] font-display font-bold text-xs sm:text-sm shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858] ${
            reducedMotion ? '' : 'animate-whatsapp-pop-in'
          }`}
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#052858]" />
          <span className="sm:hidden whitespace-nowrap">WhatsApp</span>
          <span className="hidden sm:inline whitespace-nowrap">Falar no WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
