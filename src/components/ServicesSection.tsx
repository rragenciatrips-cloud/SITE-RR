import { useState, useRef } from 'react';
import {
  Plane,
  Building2,
  Briefcase,
  Car,
  Compass,
  Ship,
  Award,
  ShieldPlus,
  ArrowUpRight,
  CarTaxiFront,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const CATEGORIES = [
  'Todos',
  'Aéreo',
  'Hospedagem & Pacotes',
  'Experiências & Mobilidade',
  'Consultoria & Proteção',
] as const;

function getServiceIcon(id: string) {
  switch (id) {
    case 'passagens-nacionais':
    case 'passagens-internacionais':
      return Plane;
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

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('Todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const photoServices = SERVICES.filter((s) => Boolean(s.image));
  const specialtyServices = SERVICES.filter((s) => !s.image);

  const filteredServices: ServiceItem[] =
    activeCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const scrollCarousel = (dir: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = 320;
    el.scrollBy({
      left: dir === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="py-16 sm:py-22 px-4 sm:px-6 bg-white border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Soluções completas
              </p>
              <h2
                id="services-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Tudo o que você precisa para sua próxima viagem.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar serviços"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F5F6] rounded-xl border border-slate-200/80"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#052858] text-white'
                        : 'text-slate-700 hover:text-[#052858] hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {activeCategory === 'Todos' ? (
          <div className="space-y-8">
            {/* Trio fotográfico dedicado sem repetição das fotos do banner ou destinos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {photoServices.map((service, idx) => {
                const hasPhoto = !failedImages[service.id];
                return (
                  <Reveal key={service.id} delayMs={idx * 55}>
                    <article className="group h-full bg-[#F3F5F6] rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#052858]/8 flex flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#052858]">
                        {hasPhoto ? (
                          <img
                            src={service.image}
                            alt={service.imageAlt || service.name}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#052858] to-[#0B3C7D]" />
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#031B3D]/55 via-transparent to-transparent"
                        />
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#9E4F00] mb-1">
                            {service.category}
                          </p>
                          <h3 className="font-display text-lg font-bold text-[#052858] leading-snug">
                            {service.name}
                          </h3>
                          <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                            {service.shortDesc}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-200/80">
                          <button
                            type="button"
                            onClick={() => {
                              trackEvent('service_click', { service: service.name });
                              onSelectService(service.name);
                            }}
                            className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors cursor-pointer"
                          >
                            <span>Cotar este serviço</span>
                            <ArrowUpRight className="w-4 h-4 text-[#FF9500] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Demais serviços e consultoria em carrossel horizontal fluido */}
            <Reveal delayMs={80}>
              <div className="pt-2">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#052858]">
                      Mais serviços e consultoria para completar sua viagem
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Selecione qualquer serviço para preencher o formulário automaticamente
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollCarousel('prev')}
                      aria-label="Serviços anteriores"
                      className="w-10 h-10 rounded-xl bg-[#F3F5F6] border border-slate-200 text-[#052858] hover:bg-[#052858] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCarousel('next')}
                      aria-label="Próximos serviços"
                      className="w-10 h-10 rounded-xl bg-[#F3F5F6] border border-slate-200 text-[#052858] hover:bg-[#052858] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={carouselRef}
                  role="region"
                  aria-label="Demais serviços e consultoria especializada"
                  tabIndex={0}
                  className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858] rounded-xl"
                >
                  {specialtyServices.map((service) => {
                    const Icon = getServiceIcon(service.id);
                    return (
                      <article
                        key={service.id}
                        className="group snap-start shrink-0 w-[275px] sm:w-[300px] bg-[#F3F5F6] rounded-2xl border border-slate-200/80 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span className="w-10 h-10 rounded-xl bg-[#052858] text-white flex items-center justify-center">
                              <Icon className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                            </span>
                            <span className="text-xs font-medium text-slate-600">
                              {service.category}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-bold text-[#052858] leading-snug">
                            {service.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                            {service.shortDesc}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-200/80">
                          <button
                            type="button"
                            onClick={() => {
                              trackEvent('service_click', { service: service.name });
                              onSelectService(service.name);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors cursor-pointer"
                          >
                            <span>Cotar este serviço</span>
                            <ArrowUpRight className="w-4 h-4 text-[#FF9500]" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredServices.map((service, idx) => {
              const Icon = getServiceIcon(service.id);
              const hasPhoto = Boolean(service.image) && !failedImages[service.id];

              return (
                <Reveal key={service.id} delayMs={idx * 40}>
                  <article className="group h-full bg-[#F3F5F6] rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col">
                    {hasPhoto ? (
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#052858]">
                        <img
                          src={service.image}
                          alt={service.imageAlt || service.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="px-6 pt-6 flex items-center justify-between">
                        <span className="w-11 h-11 rounded-xl bg-[#052858] text-white flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#FF9500]" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          {service.category}
                        </span>
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {hasPhoto && (
                          <p className="text-xs font-semibold text-[#9E4F00] mb-1">
                            {service.category}
                          </p>
                        )}
                        <h3 className="font-display text-lg font-bold text-[#052858] leading-snug">
                          {service.name}
                        </h3>
                        <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                          {service.shortDesc}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200/80">
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent('service_click', { service: service.name });
                            onSelectService(service.name);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors cursor-pointer"
                        >
                          <span>Cotar este serviço</span>
                          <ArrowUpRight className="w-4 h-4 text-[#FF9500]" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
