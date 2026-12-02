import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Gift,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/siteContent';
import { trackEvent } from '../utils/tracking';

interface HeroSlideshowProps {
  onRequestQuote: (origin: string) => void;
}

export function HeroSlideshow({ onRequestQuote }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    if (mediaQuery.matches) {
      setIsPaused(true);
    }
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setIsPaused(true);
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(nextSlide, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="inicio"
      aria-roledescription="carousel"
      aria-label="Destinos em destaque RR Agência de Viagem"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#031B3D] min-h-[580px] sm:min-h-[640px] lg:min-h-[690px] flex items-center"
    >
      {/* Faixa lateral de slides (transição suave + efeito Ken Burns no slide ativo) */}
      <div
        className="absolute inset-0 flex will-change-transform"
        style={{
          transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
          transition: prefersReducedMotion
            ? 'none'
            : 'transform 800ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden">
            {!failedImages[slide.id] ? (
              <img
                src={slide.image}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority={idx === 0 ? 'high' : 'low'}
                decoding="async"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                }
                className={`w-full h-full object-cover object-center ${
                  currentIndex === idx && !isPaused && !prefersReducedMotion
                    ? 'animate-ken-burns'
                    : ''
                }`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#052858] via-[#0B3C7D] to-[#1255A6]" />
            )}
          </div>
        ))}
      </div>

      {/* Overlay equilibrado: preserva cores naturais das fotos e garante leitura WCAG AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#031B3D]/80 via-[#052858]/46 to-[#052858]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#031B3D]/70 via-transparent to-[#031B3D]/20"
      />

      {/* Segundo avião sincronizado: surge mais abaixo à direita e cruza subindo para a esquerda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
      >
        <svg
          className="absolute inset-0 w-full h-full text-white/10"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M 1440 570 Q 740 420 0 110"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="6 8"
          />
        </svg>

        {!isPaused && !prefersReducedMotion && (
          <div className="absolute inset-0 will-change-transform animate-hero-plane2-flight">
            <div className="inline-flex items-center shrink-0 origin-left animate-hero-plane2-pitch">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-6 h-6 sm:w-7 sm:h-7 -mr-1 shrink-0 drop-shadow-[0_0_10px_rgba(255,149,0,0.55)]"
              >
                <g transform="translate(32, 0) scale(-1, 1)">
                  <circle cx="4" cy="16" r="2.4" fill="#FF9500" fillOpacity="0.9" />
                  <path
                    d="M30 16c0-1.15-2.6-2-6.2-2h-5.8L11.5 4.2H8.8l3.7 9.8H6.8L4 10.6H2.2L3.8 16l-1.6 5.4H4l2.8-3.4h5.7l-3.7 9.8h2.7L18 18h5.8c3.6 0 6.2-.85 6.2-2z"
                    fill="#FFFFFF"
                  />
                </g>
              </svg>

              <div className="relative w-32 sm:w-48 h-6 flex items-center justify-start pl-0.5">
                <span className="absolute left-0 w-full h-[5px] rounded-full bg-gradient-to-l from-transparent via-[#FF9500]/35 to-white/60 blur-[2px]" />
                <span className="relative w-full h-[2px] rounded-full bg-gradient-to-l from-transparent via-[#FF9500]/80 to-white" />
                <span className="absolute left-1.5 -translate-y-2 w-20 sm:w-32 h-[1px] rounded-full bg-gradient-to-l from-transparent to-white/50" />
                <span className="absolute left-1.5 translate-y-2 w-20 sm:w-32 h-[1px] rounded-full bg-gradient-to-l from-transparent to-white/50" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Traçado e avião reposicionados exclusivamente na faixa superior acima da headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1 sm:top-2 z-[5] h-[118px] sm:h-[130px] overflow-hidden"
      >
        <svg
          className="absolute inset-0 w-full h-full text-white/15"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M 0 90 Q 720 -10 1440 88"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        </svg>

        {!isPaused && !prefersReducedMotion && (
          <div className="absolute inset-x-0 top-0 flex items-start will-change-transform animate-hero-plane-flight">
            <div className="-ml-[290px] inline-flex items-center shrink-0 origin-right animate-hero-plane-pitch">
              <div className="relative w-40 sm:w-56 h-6 flex items-center justify-end pr-0.5">
                <span className="absolute right-0 w-full h-[5px] rounded-full bg-gradient-to-r from-transparent via-[#FF9500]/35 to-white/60 blur-[2px]" />
                <span className="relative w-full h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#FF9500]/85 to-white" />
                <span className="absolute right-1.5 -translate-y-2 w-24 sm:w-40 h-[1px] rounded-full bg-gradient-to-r from-transparent to-white/55" />
                <span className="absolute right-1.5 translate-y-2 w-24 sm:w-40 h-[1px] rounded-full bg-gradient-to-r from-transparent to-white/55" />
              </div>

              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-7 h-7 sm:w-8 sm:h-8 -ml-1 shrink-0 drop-shadow-[0_0_10px_rgba(255,149,0,0.65)]"
              >
                <circle cx="4" cy="16" r="2.4" fill="#FF9500" fillOpacity="0.9" />
                <path
                  d="M30 16c0-1.15-2.6-2-6.2-2h-5.8L11.5 4.2H8.8l3.7 9.8H6.8L4 10.6H2.2L3.8 16l-1.6 5.4H4l2.8-3.4h5.7l-3.7 9.8h2.7L18 18h5.8c3.6 0 6.2-.85 6.2-2z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Conteúdo principal abaixo da faixa de trajetória do avião */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 pb-24 sm:pt-28 sm:pb-32 lg:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/95 mb-3.5 drop-shadow-xs">
              <MapPin className="w-4 h-4 text-[#FF9500] shrink-0" aria-hidden="true" />
              <span className="font-semibold">{activeSlide.destination}</span>
              <span aria-hidden="true" className="text-white/50">·</span>
              <span className="text-white/85">{activeSlide.location}</span>
            </div>

            <h1
              className="font-display font-bold text-white leading-[1.1] tracking-tight mb-4 drop-shadow-sm"
              style={{
                fontSize: 'clamp(1.95rem, 4.2vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              Tudo para sua viagem em um só lugar.{' '}
              <span className="text-[#FF9500]">Planeje com a RR!</span>
            </h1>

            <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-xl mb-7 font-normal drop-shadow-xs">
              Encontre oportunidades para economizar em passagens aéreas,
              hospedagens e pacotes, com atendimento personalizado e suporte de
              verdade.
            </p>

            {/* CTA único de destaque + texto complementar conciso */}
            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { origin: 'hero_primary_cta' });
                  onRequestQuote('hero');
                }}
                className="group w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-7 py-4 min-h-[54px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-bold text-[14px] sm:text-base leading-snug tracking-tight shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer sm:whitespace-nowrap text-center"
              >
                <span className="block w-full text-center">
                  <span>SOLICITE SUA COTAÇÃO GRATUITA</span>
                  <ArrowRight
                    className="inline-block align-middle w-4 h-4 ml-2 -mt-0.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>

              <p className="text-xs sm:text-sm font-medium text-white/90">
                Sem compromisso. Atendimento humano pelo WhatsApp.
              </p>
            </div>

            {/* Destaque direto para os 5 bônus exclusivos desenvolvidos para clientes RR */}
            <a
              href="#beneficios"
              onClick={() =>
                trackEvent('benefit_click', { origin: 'hero_itinerary_callout' })
              }
              className="group mt-6 inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-[#031B3D]/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#031B3D]/80 transition-all duration-200 max-w-full"
            >
              <span className="w-8 h-8 rounded-lg bg-[#FF9500] text-[#052858] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Gift className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-medium leading-snug">
                Emita com a RR e ganhe <strong className="text-[#FF9500]">5 bônus exclusivos gratuitos</strong> — incluindo roteiro personalizado e auxílio completo no embarque.
              </span>
            </a>

            {/* Controles móveis posicionados no fluxo abaixo do card para nunca sobrepor o texto */}
            <div className="mt-5 flex items-center justify-between gap-3 lg:hidden">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Selecionar destino"
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={currentIndex === idx}
                    aria-label={`Ver ${slide.destination}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx
                        ? 'w-7 bg-[#FF9500]'
                        : 'w-2.5 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
                title={isPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#031B3D]/60 hover:bg-[#052858] border border-white/25 text-white transition-colors cursor-pointer shrink-0"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Seletor simplificado de destinos do slideshow no desktop */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-end">
            <div className="w-full max-w-[270px] rounded-2xl bg-[#031B3D]/55 backdrop-blur-md border border-white/20 p-2.5 shadow-xl">
              <div className="space-y-1">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Ver destino ${idx + 1}: ${slide.destination}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-white/18 text-white'
                          : 'text-white/75 hover:text-white hover:bg-white/8'
                      }`}
                    >
                      <span className="font-display text-xs font-semibold truncate">
                        {slide.destination}
                      </span>
                      <span
                        className={`font-tabular text-[11px] shrink-0 ${
                          isActive ? 'text-[#FF9500] font-bold' : 'text-white/50'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Setas laterais do slideshow no desktop */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Destino anterior"
        className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-[#031B3D]/45 hover:bg-[#052858] border border-white/25 text-white absolute left-5 top-1/2 -translate-y-1/2 z-20 transition-all duration-200 hover:scale-105 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Próximo destino"
        className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-[#031B3D]/45 hover:bg-[#052858] border border-white/25 text-white absolute right-5 top-1/2 -translate-y-1/2 z-20 transition-all duration-200 hover:scale-105 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Controle de pausa no desktop */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
        title={isPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
        className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#031B3D]/55 hover:bg-[#052858] border border-white/25 text-white transition-colors cursor-pointer absolute bottom-28 right-8 z-20"
      >
        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}
