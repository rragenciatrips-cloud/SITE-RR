import { ArrowRight, MapPin } from 'lucide-react';
import { FEATURED_DESTINATIONS } from '../data/siteContent';
import { Reveal } from './Reveal';
import { DestinationCardSkeleton, SkeletonImage } from './Skeleton';
import { trackEvent } from '../utils/tracking';

interface DestinationsSectionProps {
  onSelectDestination: (destinationName: string, defaultService: string) => void;
  isLoading?: boolean;
}

export function DestinationsSection({
  onSelectDestination,
  isLoading = false,
}: DestinationsSectionProps) {
  const showSkeletonCards = isLoading;

  return (
    <section
      id="destinos"
      aria-labelledby="destinations-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-[#F3F5F6] scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-5 mb-6 sm:mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Inspiração para a próxima viagem
              </p>
              <h2
                id="destinations-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                O mundo está esperando por você.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Escolha um dos destinos mais procurados para iniciar sua cotação
              gratuita ou informe qualquer outro lugar do Brasil e do mundo.
            </p>
          </div>
        </Reveal>

        {showSkeletonCards ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Carregando destinos em destaque"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {FEATURED_DESTINATIONS.map((dest) => (
              <DestinationCardSkeleton key={`skeleton-${dest.id}`} />
            ))}
          </div>
        ) : (
          // Celular: carrossel horizontal (arrastar). A partir de sm: grade normal.
          <div
            role="region"
            aria-label="Destinos mais procurados"
            tabIndex={0}
            className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858] rounded-xl"
          >
            {FEATURED_DESTINATIONS.map((dest, idx) => (
              <Reveal
                key={dest.id}
                delayMs={idx * 55}
                className="snap-start shrink-0 w-[74%] min-[480px]:w-[46%] sm:w-auto"
              >
                <article className="group h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#052858]/10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                      <SkeletonImage
                        src={dest.image}
                        alt={dest.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#031B3D]/70 via-[#031B3D]/10 to-transparent z-20 pointer-events-none"
                      />
                      <div className="absolute inset-x-4 bottom-3 text-white z-20">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF9500]">
                          {dest.scope}
                        </p>
                        <h3 className="font-display text-xl font-bold text-white leading-tight">
                          {dest.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-[#FF9500] shrink-0" aria-hidden="true" />
                        <span>{dest.region}</span>
                      </p>
                      <p className="text-sm text-slate-700 mt-1.5 leading-snug line-clamp-3">
                        {dest.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('destination_click', {
                          destination: dest.name,
                          scope: dest.scope,
                        });
                        onSelectDestination(dest.name, dest.defaultService);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#052858] hover:bg-[#FF9500] text-white hover:text-[#052858] font-display font-bold text-xs sm:text-sm tracking-tight transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <span>Cotar {dest.name}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
