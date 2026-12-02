import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Car,
  CarTaxiFront,
  Compass,
  CreditCard,
  Layers,
  Plane,
  SearchCheck,
  Ship,
  ShieldPlus,
  UserCheck,
} from 'lucide-react';
import { DIFFERENTIALS, SERVICES } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface WhyRRSectionProps {
  onRequestQuote: (origin: string) => void;
  onSelectService: (serviceName: string) => void;
}

const DIFFERENTIAL_ICONS = [SearchCheck, UserCheck, Layers, CreditCard];

function getServiceIcon(id: string) {
  switch (id) {
    case 'hospedagens':
      return Building2;
    case 'pacotes-completos':
      return Briefcase;
    case 'transfers':
      return CarTaxiFront;
    case 'passeios-experiencias':
      return Compass;
    case 'cruzeiros':
      return Ship;
    case 'aluguel-veiculos':
      return Car;
    case 'gestao-milhas':
      return Award;
    case 'seguro-viagem':
      return ShieldPlus;
    default:
      return Plane;
  }
}

/**
 * Seção única que une "Pesquisa inteligente", "Diferenciais" e "Serviços".
 * Antes eram três blocos separados (~4.500 px no celular) com mensagens sobrepostas.
 */
export function WhyRRSection({ onRequestQuote, onSelectService }: WhyRRSectionProps) {
  return (
    <section
      id="diferenciais"
      aria-labelledby="why-rr-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 bg-[#052858] text-white overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,149,0,0.10),transparent_50%)]"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9500] mb-2">
              Por que planejar com a RR
            </p>
            <h2
              id="why-rr-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Não buscamos apenas passagens. Buscamos oportunidades.
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-3 leading-relaxed">
              Quem pesquisa só em um site comum vê parte das tarifas. Na RR,
              comparamos fornecedores oficiais, consolidadoras e estratégias com
              milhas quando aplicáveis — com a experiência de{' '}
              <strong className="font-semibold text-white">Vinícius Moura</strong>{' '}
              no{' '}
              <strong className="font-semibold text-[#FF9500]">
                Método Passagem 90
              </strong>{' '}
              para equilibrar preço, horários e bagagem.
            </p>
          </div>
        </Reveal>

        {/* 4 diferenciais práticos em grade compacta */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = DIFFERENTIAL_ICONS[idx] || SearchCheck;
            return (
              <Reveal key={item.number} delayMs={idx * 45}>
                <article className="h-full rounded-2xl bg-white/[0.06] border border-white/12 p-4 sm:p-5">
                  <span className="w-9 h-9 rounded-xl bg-[#FF9500]/15 text-[#FF9500] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Serviços em chips: tocar em um deles já preenche o formulário */}
        <div id="servicos" className="mt-10 pt-8 border-t border-white/15 scroll-mt-20">
          <Reveal>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              Tudo em um só atendimento
            </h3>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Toque em um serviço para já preencher a sua cotação.
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {SERVICES.map((service) => {
                const Icon = getServiceIcon(service.id);
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      title={service.shortDesc}
                      onClick={() => {
                        trackEvent('service_click', { service: service.name });
                        onSelectService(service.name);
                      }}
                      className="group inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white/[0.07] hover:bg-[#FF9500] border border-white/15 hover:border-[#FF9500] text-xs sm:text-sm font-semibold text-white hover:text-[#052858] transition-colors duration-200 cursor-pointer"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#FF9500] group-hover:text-[#052858]" aria-hidden="true" />
                      <span>{service.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { origin: 'why_rr_cta' });
                  onRequestQuote('why_rr');
                }}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[50px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-bold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-lg"
              >
                <span>Quero planejar e economizar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <p className="text-xs text-white/70 leading-relaxed sm:max-w-xs">
                Sem promessas artificiais: os valores finais refletem a
                disponibilidade real das companhias no momento da pesquisa.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
