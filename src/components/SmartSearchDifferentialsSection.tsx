import { useState } from 'react';
import {
  Compass,
  Award,
  ArrowRightLeft,
  Building,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  SearchCheck,
  UserCheck,
  Layers,
  CreditCard,
} from 'lucide-react';
import { DIFFERENTIALS } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface SmartSearchDifferentialsSectionProps {
  onRequestQuote: (origin: string) => void;
}

const EXPERTISE_PILLARS = [
  { icon: Award, label: 'Programas de fidelidade' },
  { icon: Sparkles, label: 'Pontos e milhas aéreas' },
  { icon: Building, label: 'Consolidadoras e tarifas oficiais' },
  { icon: ArrowRightLeft, label: 'Transferências de pontos' },
];

const DIFFERENTIAL_ICONS = [SearchCheck, UserCheck, Layers, CreditCard];

export function SmartSearchDifferentialsSection({
  onRequestQuote,
}: SmartSearchDifferentialsSectionProps) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section
      id="diferenciais"
      aria-labelledby="smart-search-differentials-heading"
      className="relative py-16 sm:py-22 px-4 sm:px-6 bg-[#052858] text-white overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,149,0,0.10),transparent_50%)]"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna esquerda: Estratégia + Pesquisa inteligente */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9500] mb-2">
                Pesquisa inteligente e diferenciais RR
              </p>
              <h2
                id="smart-search-differentials-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Não buscamos apenas passagens. Buscamos oportunidades.
              </h2>

              <p className="text-sm sm:text-base text-white/85 mt-4 leading-relaxed">
                Quem pesquisa apenas em um site comum vê só uma parte das tarifas.
                Na RR, comparamos fornecedores oficiais, consolidadoras e
                estratégias com milhas quando aplicáveis — unindo a experiência
                prática de{' '}
                <strong className="font-semibold text-white">Vinícius Moura</strong>{' '}
                no{' '}
                <strong className="font-semibold text-[#FF9500]">
                  Método Passagem 90
                </strong>{' '}
                para equilibrar preço, horários e bagagem.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXPERTISE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.06] border border-white/12"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#FF9500]/15 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {pillar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Coluna direita: Checklist transparente do que analisamos */}
          <div className="lg:col-span-6">
            <Reveal delayMs={80}>
              <div className="relative">
                <div className="relative w-full sm:w-[90%] ml-auto aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#031B3D]">
                  {!imgErr ? (
                    <img
                      src="/assets/images/service_air_travel_1795831272376.webp"
                      alt="Vista da janela do avião sobre as nuvens ao amanhecer"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErr(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0B3C7D] to-[#031B3D]" />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#031B3D]/55 via-transparent to-transparent"
                  />
                </div>

                <div className="relative -mt-12 sm:-mt-16 w-full sm:w-[90%] rounded-2xl bg-white text-[#052858] p-6 sm:p-7 shadow-2xl border border-slate-200/80 z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                    <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Como garantimos uma pesquisa justa</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#052858] leading-snug">
                    O que analisamos antes de enviar sua cotação
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Confronto entre tarifas oficiais, consolidadoras e emissão com milhas.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Avaliação de conexões, horários de embarque e franquia de bagagem.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Sugestão de datas ou aeroportos próximos quando há flexibilidade.
                      </span>
                    </li>
                  </ul>

                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    Sem promessas artificiais: os valores finais refletem a
                    disponibilidade real das companhias no momento da pesquisa.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Faixa unificada dos 4 diferenciais práticos + CTA */}
        <div className="mt-12 pt-10 border-t border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIFFERENTIALS.map((item, idx) => {
              const Icon = DIFFERENTIAL_ICONS[idx] || SearchCheck;
              return (
                <Reveal key={item.number} delayMs={idx * 45}>
                  <article className="h-full rounded-2xl bg-white/[0.06] border border-white/12 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="w-9 h-9 rounded-xl bg-[#FF9500]/15 text-[#FF9500] flex items-center justify-center">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-tabular text-xs font-bold text-white/40">
                          {item.number}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { origin: 'smart_search_differentials_cta' });
                  onRequestQuote('estrategias_diferenciais');
                }}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-bold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-lg"
              >
                <span>QUERO PLANEJAR E ECONOMIZAR NA MINHA VIAGEM</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
