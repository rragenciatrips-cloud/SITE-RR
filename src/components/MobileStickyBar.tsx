import { ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE_CONFIG } from '../data/siteContent';
import { trackEvent } from '../utils/tracking';

interface MobileStickyBarProps {
  onRequestQuote: (origin: string) => void;
}

export function MobileStickyBar({ onRequestQuote }: MobileStickyBarProps) {
  return (
    <div
      aria-label="Atalhos rápidos de cotação no celular"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/96 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-6px_20px_rgba(5,40,88,0.12)] px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="max-w-[540px] mx-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            trackEvent('cta_click', { origin: 'mobile_sticky_bar_quote' });
            onRequestQuote('mobile_sticky_bar');
          }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-[#FF9500] active:scale-[0.98] text-[#052858] font-display font-bold text-xs tracking-tight shadow-sm cursor-pointer whitespace-nowrap"
        >
          <span>Cotação gratuita</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>

        <a
          href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
            'Olá! Vim pela Landing Page da RR Agência de Viagem e gostaria de falar com o atendimento.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Atalho para WhatsApp da RR Agência de Viagem"
          onClick={() =>
            trackEvent('whatsapp_click', { origin: 'mobile_sticky_bar_whatsapp' })
          }
          className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-[#25D366] active:scale-[0.98] text-[#052858] font-display font-bold text-xs shadow-sm whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
