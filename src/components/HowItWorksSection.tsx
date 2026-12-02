import {
  MessageSquareText,
  SlidersHorizontal,
  PlaneTakeoff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_STEPS, SUPPORT_STAGES } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface HowItWorksSectionProps {
  onRequestQuote: (origin: string) => void;
}

const STEP_ICONS = [
  MessageSquareText,
  SlidersHorizontal,
  PlaneTakeoff,
];

export function HowItWorksSection({ onRequestQuote }: HowItWorksSectionProps) {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-it-works-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Processo simples e transparente
              </p>
              <h2
                id="how-it-works-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Sua próxima viagem em 3 etapas.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Da primeira mensagem ao acompanhamento pós-compra, tudo acontece
              com clareza e atendimento humano.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[21px] top-6 bottom-6 w-[2px] border-l-2 border-dashed border-slate-200"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || PlaneTakeoff;
              const isLast = idx === PROCESS_STEPS.length - 1;

              return (
                <Reveal key={item.step} delayMs={idx * 60}>
                  <div className="relative flex md:block gap-4 group">
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="hidden md:block absolute top-[22px] left-[56px] right-[-24px] h-[2px] border-t-2 border-dashed border-slate-200"
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3 shrink-0 md:mb-5">
                      <span className="w-11 h-11 rounded-full bg-[#052858] group-hover:bg-[#FF9500] text-white group-hover:text-[#052858] flex items-center justify-center shadow-sm transition-colors duration-200">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="hidden md:inline-block font-tabular font-display text-xs font-bold text-[#9E4F00] bg-white pr-2">
                        ETAPA {item.step}
                      </span>
                    </div>

                    <div className="pt-1 md:pt-0">
                      <span className="md:hidden font-tabular text-xs font-bold text-[#9E4F00] uppercase tracking-wider">
                        Etapa {item.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#052858] leading-snug mt-0.5 md:mt-0">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Acompanhamento da RR em 3 momentos (separado dos 5 bônus entregáveis) */}
        <Reveal delayMs={120}>
          <div className="mt-8 rounded-2xl bg-[#F3F5F6] border border-slate-200/80 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-4">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Acompanhamento completo da sua jornada</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SUPPORT_STAGES.map((stageObj, idx) => (
                <div
                  key={stageObj.stage}
                  className="md:border-r md:last:border-r-0 border-slate-200/90 md:pr-5 last:pr-0"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-tabular text-xs font-bold text-[#9E4F00]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#052858]">
                      {stageObj.stage}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-snug">
                    {stageObj.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#FF9500] mt-1.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={140}>
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Pronto para dar o primeiro passo? Nossa equipe responde direto no WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { origin: 'how_it_works_cta' });
                onRequestQuote('como_funciona');
              }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-xl bg-[#052858] hover:bg-[#073676] text-white font-display font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 cursor-pointer sm:whitespace-nowrap text-center shrink-0 shadow-sm"
            >
              <span>SOLICITAR COTAÇÃO GRATUITA</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 text-[#FF9500] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
