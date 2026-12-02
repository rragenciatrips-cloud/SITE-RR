import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-22 px-4 sm:px-6 bg-[#F3F5F6] scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
              Dúvidas frequentes
            </p>
            <h2
              id="faq-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#052858] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Perguntas respondidas com total transparência.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Reunimos aqui os principais pontos sobre cotações, pagamentos,
              emissão com milhas, benefícios e acompanhamento pós-compra.
            </p>

            <div className="mt-6 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <p className="text-sm font-semibold text-[#052858]">
                Ainda ficou com alguma dúvida específica?
              </p>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { origin: 'faq_sidebar_link' })
                }
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#052858] hover:text-[#9E4F00] mt-2.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#FF9500] shrink-0" />
                <span>Conversar pelo WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <Reveal key={item.id} delayMs={Math.min(idx * 35, 240)}>
                <div
                  className={`rounded-2xl border overflow-hidden transition-colors duration-200 bg-white ${
                    isOpen
                      ? 'border-[#052858]/25 shadow-sm'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-[#052858] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#FF9500] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="px-5 sm:px-6 pb-5 pt-3 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-100"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
