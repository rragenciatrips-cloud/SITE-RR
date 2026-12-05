import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Star,
  ExternalLink,
  MessageSquareQuote,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Camera,
  Pause,
  Play,
} from 'lucide-react';
import {
  GOOGLE_REVIEWS,
  REAL_TESTIMONIALS,
  SITE_CONFIG,
  RealTestimonial,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import {
  FeaturedTestimonialSkeleton,
  Skeleton,
  SkeletonImage,
  TestimonialCardSkeleton,
} from './Skeleton';
import { trackEvent } from '../utils/tracking';

interface TestimonialsSectionProps {
  isLoading?: boolean;
}

const FEATURED_SLIDE_INTERVAL_MS = 7500;

export function TestimonialsSection({
  isLoading = false,
}: TestimonialsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hydrating] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [featuredSlide, setFeaturedSlide] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  const [isFeaturedHovered, setIsFeaturedHovered] = useState(false);
  const [selectedReview, setSelectedReview] = useState<RealTestimonial | null>(null);
  const featuredSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [featuredViewportHeight, setFeaturedViewportHeight] = useState<number | undefined>(
    undefined
  );
  const featuredTouchStartX = useRef<number | null>(null);
  const featuredTouchStartY = useRef<number | null>(null);
  const featuredTouchEndX = useRef<number | null>(null);
  const featuredTouchEndY = useRef<number | null>(null);

  const featuredReviews = REAL_TESTIMONIALS.filter((item) => Boolean(item.photoUrl));
  const carouselReviews = REAL_TESTIMONIALS.filter((item) => !item.photoUrl);
  const featuredTotal = featuredReviews.length;
  const carouselTotal = carouselReviews.length;
  const showSkeletons = isLoading || hydrating;

  const goToFeaturedSlide = useCallback(
    (index: number) => {
      if (featuredTotal === 0) return;
      const normalized = ((index % featuredTotal) + featuredTotal) % featuredTotal;
      setFeaturedSlide(normalized);
    },
    [featuredTotal]
  );

  useEffect(() => {
    if (
      featuredTotal <= 1 ||
      isFeaturedPaused ||
      isFeaturedHovered ||
      selectedReview
    ) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setFeaturedSlide((prev) => (prev + 1) % featuredTotal);
    }, FEATURED_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [featuredTotal, isFeaturedPaused, isFeaturedHovered, selectedReview]);

  useEffect(() => {
    if (!selectedReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedReview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedReview]);

  useEffect(() => {
    if (showSkeletons) return;
    const activeEl = featuredSlideRefs.current[featuredSlide];
    if (!activeEl) return;

    const updateHeight = () => {
      const nextHeight = Math.ceil(activeEl.getBoundingClientRect().height);
      if (nextHeight > 0) {
        setFeaturedViewportHeight(nextHeight);
      }
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [featuredSlide, featuredTotal, showSkeletons]);

  const handleFeaturedTouchStart = (e: React.TouchEvent) => {
    featuredTouchStartX.current = e.touches[0].clientX;
    featuredTouchStartY.current = e.touches[0].clientY;
    featuredTouchEndX.current = null;
    featuredTouchEndY.current = null;
  };

  const handleFeaturedTouchMove = (e: React.TouchEvent) => {
    featuredTouchEndX.current = e.touches[0].clientX;
    featuredTouchEndY.current = e.touches[0].clientY;
  };

  const handleFeaturedTouchEnd = () => {
    if (
      featuredTouchStartX.current === null ||
      featuredTouchEndX.current === null ||
      featuredTouchStartY.current === null ||
      featuredTouchEndY.current === null
    ) {
      return;
    }
    const deltaX = featuredTouchStartX.current - featuredTouchEndX.current;
    const deltaY = featuredTouchStartY.current - featuredTouchEndY.current;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) goToFeaturedSlide(featuredSlide + 1);
      else goToFeaturedSlide(featuredSlide - 1);
    }
    featuredTouchStartX.current = null;
    featuredTouchStartY.current = null;
    featuredTouchEndX.current = null;
    featuredTouchEndY.current = null;
  };

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>('[data-review-card]');
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : 360;
    const step = direction === 'next' ? cardWidth : -cardWidth;

    container.scrollBy({ left: step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const container = trackRef.current;
    if (!container) return;
    const firstCard = container.querySelector<HTMLElement>('[data-review-card]');
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth + 20;
    const idx = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(idx, carouselTotal - 1)));
  };

  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Experiências reais
              </p>
              <h2
                id="testimonials-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Quem viaja com a gente, recomenda!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Avaliações públicas registradas no Google por viajantes atendidos
                por Vinícius Moura e equipe — incluindo registros da fase anterior
                sob os nomes <em>Rocha Passagens Aéreas</em> e <em>Rocha Milhas</em>,
                que originaram a RR Agência de Viagem.
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-2 shrink-0">
              <div className="inline-flex items-center justify-center md:justify-end gap-2 text-xs font-semibold text-[#052858]">
                <span className="inline-flex items-center gap-0.5 text-[#FF9500]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </span>
                <span className="font-tabular">
                  {GOOGLE_REVIEWS.score} no Google · {GOOGLE_REVIEWS.totalReviews} avaliações
                </span>
              </div>

              <a
                href={SITE_CONFIG.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('cta_click', { origin: 'google_reviews_button' })
                }
                className="group w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-xl bg-[#052858] hover:bg-[#073676] text-white font-display font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 md:whitespace-nowrap text-center shrink-0 shadow-sm"
              >
                <span>CONFIRA NOSSAS AVALIAÇÕES NO GOOGLE</span>
                <ExternalLink
                  className="w-4 h-4 shrink-0 text-[#FF9500] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>

        {showSkeletons ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Carregando depoimentos reais de clientes"
          >
            <FeaturedTestimonialSkeleton />

            <div className="flex items-center justify-between gap-4 mb-5">
              <Skeleton className="h-5 w-64 rounded-md" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-12 rounded-md" />
                <Skeleton className="w-10 h-10 rounded-xl" />
                <Skeleton className="w-10 h-10 rounded-xl" />
              </div>
            </div>

            <div className="flex gap-5 overflow-hidden pb-4">
              <TestimonialCardSkeleton />
              <TestimonialCardSkeleton />
              <TestimonialCardSkeleton />
            </div>
          </div>
        ) : (
          <>
            {/* Destaque em slide suave para depoimentos com foto real dos viajantes */}
            {featuredTotal > 0 && (
              <Reveal delayMs={40}>
                <div className="mb-10">
                  {featuredTotal > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div
                        role="tablist"
                        aria-label="Selecionar depoimento com foto de cliente"
                        className="flex flex-wrap items-center gap-2"
                      >
                        {featuredReviews.map((item, idx) => {
                          const isSelected = idx === featuredSlide;
                          const shortName = item.author
                            .split(' ')
                            .slice(0, 2)
                            .join(' ');
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => goToFeaturedSlide(idx)}
                              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-display font-semibold border transition-all duration-300 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                                  : 'bg-[#F3F5F6] text-[#052858] border-slate-200/90 hover:border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              <Camera
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isSelected ? 'text-[#FF9500]' : 'text-[#9E4F00]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{shortName}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-tabular text-xs font-semibold text-slate-600 mr-1">
                          {featuredSlide + 1} / {featuredTotal}
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsFeaturedPaused((prev) => !prev)}
                          aria-label={
                            isFeaturedPaused
                              ? 'Retomar troca automática dos depoimentos com foto'
                              : 'Pausar troca automática dos depoimentos com foto'
                          }
                          title={isFeaturedPaused ? 'Retomar slide' : 'Pausar slide'}
                          className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          {isFeaturedPaused ? (
                            <Play className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Pause className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => goToFeaturedSlide(featuredSlide - 1)}
                          aria-label="Depoimento com foto anterior"
                          className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => goToFeaturedSlide(featuredSlide + 1)}
                          aria-label="Próximo depoimento com foto"
                          className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div
                    onMouseEnter={() => setIsFeaturedHovered(true)}
                    onMouseLeave={() => setIsFeaturedHovered(false)}
                    onFocusCapture={() => setIsFeaturedHovered(true)}
                    onBlurCapture={() => setIsFeaturedHovered(false)}
                    onTouchStart={handleFeaturedTouchStart}
                    onTouchMove={handleFeaturedTouchMove}
                    onTouchEnd={handleFeaturedTouchEnd}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Depoimentos em destaque de clientes com fotos reais"
                    className="relative overflow-hidden rounded-3xl transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] touch-pan-y"
                    style={
                      featuredViewportHeight
                        ? { height: `${featuredViewportHeight}px` }
                        : undefined
                    }
                  >
                    <div
                      className="flex items-start transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      style={{
                        transform: `translate3d(-${featuredSlide * 100}%, 0, 0)`,
                      }}
                    >
                      {featuredReviews.map((review, idx) => {
                        const isCurrent = idx === featuredSlide;
                        const positionClass =
                          review.photoPosition === 'top'
                            ? 'object-[center_18%]'
                            : 'object-center';

                        return (
                          <div
                            key={review.id}
                            ref={(el) => {
                              featuredSlideRefs.current[idx] = el;
                            }}
                            aria-hidden={!isCurrent}
                            className="w-full shrink-0"
                          >
                            <article
                              className={`rounded-3xl bg-[#F3F5F6] border border-slate-200/80 p-5 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center shadow-xs transition-all duration-700 ease-out ${
                                isCurrent
                                  ? 'opacity-100 scale-100'
                                  : 'opacity-45 scale-[0.985]'
                              }`}
                            >
                              <div className="lg:col-span-5">
                                <div className="relative rounded-2xl overflow-hidden border-2 border-white bg-slate-200 shadow-md aspect-[4/3]">
                                  <SkeletonImage
                                    src={review.photoUrl ?? ''}
                                    alt={
                                      review.photoAlt ??
                                      `Foto real de ${review.author}`
                                    }
                                    loading="eager"
                                    className={`w-full h-full object-cover ${positionClass}`}
                                  />
                                </div>
                                <p className="text-xs font-medium text-slate-600 mt-2.5 flex items-center gap-1.5">
                                  <Camera
                                    className="w-3.5 h-3.5 text-[#9E4F00] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {review.photoCaption ||
                                      'Registro real autorizado de cliente atendido pela equipe RR.'}
                                  </span>
                                </p>
                              </div>

                              <div className="lg:col-span-7 flex flex-col justify-between">
                                <div>
                                  <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-1">
                                        Cliente real verificado · {review.origin}
                                      </p>
                                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#052858]">
                                        {review.author}
                                      </h3>
                                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                                        {review.timeframe} ·{' '}
                                        {review.highlightLabel}
                                      </p>
                                    </div>

                                    <div
                                      className="flex items-center gap-0.5 text-[#FF9500] shrink-0 pt-1"
                                      aria-label={`${review.stars} de 5 estrelas`}
                                    >
                                      {Array.from({ length: review.stars }).map(
                                        (_, starIdx) => (
                                          <Star
                                            key={starIdx}
                                            className="w-4 h-4 fill-current"
                                            aria-hidden="true"
                                          />
                                        )
                                      )}
                                    </div>
                                  </div>

                                  <blockquote className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                                    “{review.quote}”
                                  </blockquote>
                                </div>

                                <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                                  <span className="text-xs sm:text-sm font-medium text-slate-600">
                                    Depoimento público conferível no Google Negócios
                                  </span>

                                  <button
                                    type="button"
                                    tabIndex={isCurrent ? 0 : -1}
                                    onClick={() => {
                                      setSelectedReview(review);
                                      trackEvent('cta_click', {
                                        origin: `review_screenshot_${review.id}`,
                                      });
                                    }}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <Eye
                                      className="w-4 h-4 text-[#FF9500]"
                                      aria-hidden="true"
                                    />
                                    <span>Ver registro original no Google</span>
                                  </button>
                                </div>
                              </div>
                            </article>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {featuredTotal > 1 && (
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {featuredReviews.map((review, idx) => {
                          const isSelected = idx === featuredSlide;
                          return (
                            <button
                              key={review.id}
                              type="button"
                              onClick={() => goToFeaturedSlide(idx)}
                              aria-label={`Ver depoimento com foto de ${review.author}`}
                              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                                isSelected
                                  ? 'w-8 bg-[#FF9500]'
                                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                              }`}
                            />
                          );
                        })}
                      </div>

                      <span className="text-xs text-slate-500">
                        {isFeaturedPaused
                          ? 'Troca automática pausada'
                          : isFeaturedHovered
                            ? 'Slide pausado para leitura'
                            : 'Alternância automática entre viajantes com foto'}
                      </span>
                    </div>
                  )}
                </div>
              </Reveal>
            )}

            <Reveal delayMs={80}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#052858]">
                  <MessageSquareQuote
                    className="w-4 h-4 text-[#FF9500] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Mais {carouselTotal} avaliações selecionadas · {GOOGLE_REVIEWS.totalReviews} no total no Google
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-tabular text-xs font-medium text-slate-600 mr-1">
                    {activeIndex + 1} / {carouselTotal}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollByDirection('prev')}
                    aria-label="Ver avaliações anteriores"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByDirection('next')}
                    aria-label="Ver próximas avaliações"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                ref={trackRef}
                onScroll={handleScroll}
                role="region"
                aria-label="Carrossel de avaliações reais de clientes no Google"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') scrollByDirection('next');
                  if (e.key === 'ArrowLeft') scrollByDirection('prev');
                }}
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 focus:outline-none"
              >
                {carouselReviews.map((item) => (
                  <article
                    key={item.id}
                    data-review-card
                    className="w-[88%] sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start rounded-2xl bg-[#F3F5F6] border border-slate-200/80 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-bold text-[#052858] capitalize">
                            {item.author}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {item.origin} · {item.timeframe}
                          </p>
                        </div>

                        <div
                          className="flex items-center gap-0.5 text-[#FF9500] shrink-0 pt-0.5"
                          aria-label={`${item.stars} de 5 estrelas`}
                        >
                          {Array.from({ length: item.stars }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-current"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <blockquote className="mt-4 text-sm text-slate-700 leading-relaxed">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#9E4F00]">
                        {item.highlightLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedReview(item);
                          trackEvent('cta_click', {
                            origin: `review_screenshot_${item.id}`,
                          });
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                        <span>Ver registro original</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
                <p>
                  Todos os textos reproduzem fielmente comentários publicados no
                  Google Negócios. Clique em <strong>Ver registro original</strong>{' '}
                  para conferir a captura completa.
                </p>
                <a
                  href={SITE_CONFIG.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('cta_click', { origin: 'google_reviews_footer_link' })
                  }
                  className="inline-flex items-center gap-1.5 font-display font-semibold text-[#052858] hover:text-[#9E4F00] whitespace-nowrap shrink-0"
                >
                  <span>Abrir perfil oficial no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </>
        )}
      </div>

      {selectedReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedReview(null);
          }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelectedReview(null)}
              aria-label="Fechar visualização do depoimento"
              className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 absolute right-4 top-4 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00]">
                Registro original no Google Negócios
              </p>
              <h3
                id="review-modal-title"
                className="font-display text-lg font-bold text-[#052858] capitalize mt-0.5"
              >
                {selectedReview.author} · {selectedReview.timeframe}
              </h3>
            </div>

            <div className="relative mt-4 rounded-xl overflow-hidden border border-slate-200 bg-[#F3F5F6] min-h-[240px] flex items-center justify-center">
              <SkeletonImage
                src={selectedReview.screenshotUrl}
                alt={`Captura original da avaliação de ${selectedReview.author} no Google`}
                loading="eager"
                className="w-full h-auto max-h-[65vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <a
                href={SITE_CONFIG.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00]"
              >
                <span>Ver perfil oficial no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="px-5 py-2.5 rounded-xl bg-[#052858] text-white text-xs sm:text-sm font-semibold hover:bg-[#073676] transition-colors cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
