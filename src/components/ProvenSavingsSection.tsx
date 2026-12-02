import { useState, useEffect, useCallback, useRef } from 'react';
import {
  TrendingDown,
  Calendar,
  ExternalLink,
  CheckCircle2,
  ArrowRightLeft,
  Plane,
  Eye,
  X,
  ArrowRight,
  Info,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import {
  SAVINGS_CASES,
  SavingsCase,
  SavingsEvidenceImage,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import { SkeletonImage } from './Skeleton';
import { trackEvent } from '../utils/tracking';

interface ProvenSavingsSectionProps {
  onRequestQuote?: (origin?: string) => void;
}

interface ActiveEvidenceState {
  caseItem: SavingsCase;
  activeIndex: number;
}

const AUTO_SLIDE_INTERVAL_MS = 8500;

export function ProvenSavingsSection({
  onRequestQuote,
}: ProvenSavingsSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeEvidence, setActiveEvidence] =
    useState<ActiveEvidenceState | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [viewportHeight, setViewportHeight] = useState<number | undefined>(
    undefined
  );
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const totalSlides = SAVINGS_CASES.length;
  const hasMultipleSlides = totalSlides > 1;

  const goToSlide = useCallback(
    (index: number) => {
      if (totalSlides === 0) return;
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveSlide(normalized);
    },
    [totalSlides]
  );

  // Avança automaticamente entre os comparativos de companhias aéreas
  useEffect(() => {
    if (!hasMultipleSlides || isPaused || isHovered || activeEvidence) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused, isHovered, activeEvidence, totalSlides]);

  useEffect(() => {
    if (!activeEvidence) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveEvidence(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeEvidence]);

  // Ajusta a altura do viewport ao slide ativo para evitar espaço em branco abaixo dos voos da Azul e LATAM
  useEffect(() => {
    const activeEl = slideRefs.current[activeSlide];
    if (!activeEl) return;

    const updateHeight = () => {
      const nextHeight = Math.ceil(activeEl.getBoundingClientRect().height);
      if (nextHeight > 0) {
        setViewportHeight(nextHeight);
      }
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [activeSlide, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null ||
      touchStartY.current === null ||
      touchEndY.current === null
    ) {
      return;
    }
    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = touchStartY.current - touchEndY.current;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) goToSlide(activeSlide + 1);
      else goToSlide(activeSlide - 1);
    }
    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  if (totalSlides === 0) {
    return null;
  }

  const currentCase = SAVINGS_CASES[activeSlide] ?? SAVINGS_CASES[0];
  const activeImages: SavingsEvidenceImage[] =
    activeEvidence?.caseItem.evidenceImages ?? [];
  const currentModalImage = activeImages[activeEvidence?.activeIndex ?? 0];

  return (
    <section
      id="economia-comprovada"
      aria-labelledby="proven-savings-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Comparativos reais registrados pela RR
              </p>
              <h2
                id="proven-savings-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Veja como uma pesquisa inteligente pode fazer a diferença.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Exemplos reais comparando a tarifa direta no site da companhia
                aérea com nossa pesquisa estratégica em milhas nas mesmas datas,
                horários e voos diretos.
              </p>
            </div>

            {hasMultipleSlides && (
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-tabular text-xs font-semibold text-slate-600 mr-1">
                  {activeSlide + 1} / {totalSlides}
                </span>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={
                    isPaused
                      ? 'Retomar troca automática dos comparativos'
                      : 'Pausar troca automática dos comparativos'
                  }
                  title={isPaused ? 'Retomar slide' : 'Pausar slide'}
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Comparativo anterior"
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Próximo comparativo"
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-[#F3F5F6] text-[#052858] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Seletor rápido de companhias / rotas */}
        {hasMultipleSlides && (
          <div
            role="tablist"
            aria-label="Selecionar comparativo por companhia aérea"
            className="flex flex-wrap items-center gap-2 mb-5"
          >
            {SAVINGS_CASES.map((item, idx) => {
              const isSelected = idx === activeSlide;
              const routeShort = `${item.origin.split(' (')[0]} ⇄ ${item.destination.split(' (')[0]}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => goToSlide(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-display font-semibold border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                      : 'bg-[#F3F5F6] text-[#052858] border-slate-200/90 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span>
                    {item.airlineName ? `${item.airlineName} · ` : ''}
                    {routeShort}
                  </span>
                  <span
                    className={`font-tabular text-xs font-bold px-1.5 py-0.5 rounded ${
                      isSelected
                        ? 'bg-[#FF9500] text-[#052858]'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    -{item.savingsPercent}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Viewport do carrossel deslizante suave */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Comparativos reais de passagens por companhia aérea"
          className="relative overflow-hidden rounded-3xl transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] touch-pan-y"
          style={viewportHeight ? { height: `${viewportHeight}px` } : undefined}
        >
          <div
            className="flex items-start transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
          >
            {SAVINGS_CASES.map((item, slideIdx) => {
              const isCurrent = slideIdx === activeSlide;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[slideIdx] = el;
                  }}
                  aria-hidden={!isCurrent}
                  className="w-full shrink-0"
                >
                  <article
                    className={`rounded-3xl bg-[#F3F5F6] border border-slate-200/90 p-5 sm:p-7 lg:p-8 shadow-xs transition-all duration-700 ease-out ${
                      isCurrent
                        ? 'opacity-100 scale-100'
                        : 'opacity-45 scale-[0.985]'
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
                      {/* Coluna esquerda: dados, cálculo transparente e benefícios */}
                      <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold mb-3">
                            <span className="inline-flex items-center gap-1.5 text-[#9E4F00]">
                              <Calendar
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span className="font-tabular">
                                {item.airlineName ? `${item.airlineName} · ` : ''}
                                Pesquisa em {item.searchDate}
                              </span>
                            </span>
                            <span className="font-tabular font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                              -{item.savingsPercent} de economia
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#052858] flex items-center gap-2.5 flex-wrap">
                            <span>{item.origin}</span>
                            <ArrowRightLeft
                              className="w-4 h-4 text-[#FF9500] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.destination}</span>
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1.5">
                            {item.travelConditions}
                          </p>

                          {item.airlineSummary && (
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-center gap-1.5">
                              <Plane
                                className="w-3.5 h-3.5 text-[#052858] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item.airlineSummary}</span>
                            </p>
                          )}

                          {/* Card comparativo transparente */}
                          <div className="mt-5 rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-3.5">
                            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
                              <div>
                                <p className="text-xs sm:text-sm font-medium text-slate-700">
                                  {item.referenceLabel || 'Tarifa de referência'}
                                </p>
                                {item.referenceBreakdown && (
                                  <p className="text-xs text-slate-500 mt-0.5 font-tabular">
                                    {item.referenceBreakdown}
                                  </p>
                                )}
                              </div>
                              <span className="font-tabular text-sm sm:text-base font-semibold line-through text-slate-500 shrink-0">
                                {item.referenceFare}
                              </span>
                            </div>

                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-sm sm:text-base font-bold text-[#052858]">
                                  {item.rrLabel || 'Tarifa encontrada pela RR'}
                                </p>
                                {item.rrBreakdown && (
                                  <p className="text-xs text-slate-600 mt-0.5 font-tabular">
                                    {item.rrBreakdown}
                                  </p>
                                )}
                              </div>
                              <span className="font-tabular text-lg sm:text-xl font-bold text-[#052858] shrink-0">
                                {item.rrFare}
                              </span>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-emerald-50/80 border border-emerald-200/70 rounded-xl px-3.5 py-2.5">
                              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-900">
                                <TrendingDown
                                  className="w-4 h-4 text-emerald-700"
                                  aria-hidden="true"
                                />
                                <span>Economia real comprovada</span>
                              </span>
                              <span className="font-tabular text-sm sm:text-base font-bold text-emerald-900">
                                {item.savingsAmountBrl} ({item.savingsPercent})
                              </span>
                            </div>
                          </div>

                          {item.insightNote && (
                            <div className="mt-4 rounded-xl bg-white/80 border border-slate-200/80 p-3.5 flex items-start gap-2.5">
                              <Info
                                className="w-4 h-4 text-[#9E4F00] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {item.insightNote}
                              </p>
                            </div>
                          )}

                          {item.transparencyNote && (
                            <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200/80 p-3.5 flex items-start gap-2.5">
                              <Info
                                className="w-4 h-4 text-[#9E4F00] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                                {item.transparencyNote}
                              </p>
                            </div>
                          )}

                          {item.applicableBenefits.length > 0 && (
                            <div className="mt-4">
                              <p className="text-xs font-semibold text-[#052858] mb-2">
                                Benefícios incluídos ao emitir com a RR:
                              </p>
                              <ul className="space-y-1.5">
                                {item.applicableBenefits.map((benefit) => (
                                  <li
                                    key={benefit}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                                  >
                                    <CheckCircle2
                                      className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <span>{benefit}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        <div className="pt-1 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            tabIndex={isCurrent ? 0 : -1}
                            onClick={() => {
                              trackEvent('cta_click', {
                                origin: `proven_savings_cta_${item.id}`,
                              });
                              onRequestQuote?.(`proven_savings_${item.id}`);
                            }}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 min-h-[48px] rounded-xl bg-[#FF9500] hover:bg-[#EA8600] text-[#052858] font-display font-bold text-xs sm:text-sm tracking-tight shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-center"
                          >
                            <span>
                              COTAR MINHA VIAGEM COM PESQUISA INTELIGENTE
                            </span>
                            <ArrowRight
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>

                      {/* Coluna direita: prints reais completos sem cortes com zoom */}
                      {item.evidenceImages && item.evidenceImages.length > 0 && (
                        <div className="lg:col-span-6 space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#052858]">
                              Capturas reais da mesma pesquisa
                            </p>
                            <span className="text-xs text-slate-600">
                              Clique para ampliar
                            </span>
                          </div>

                          <div
                            className={
                              item.evidenceImages.length >= 3
                                ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
                                : 'space-y-4'
                            }
                          >
                            {item.evidenceImages.map((img, idx) => {
                              const isFeaturedBottom =
                                item.evidenceImages &&
                                item.evidenceImages.length >= 3 &&
                                idx === item.evidenceImages.length - 1;
                              const isWinningMilesCard =
                                idx === (item.evidenceImages?.length ?? 0) - 1;

                              return (
                                <button
                                  key={img.id}
                                  type="button"
                                  tabIndex={isCurrent ? 0 : -1}
                                  onClick={() => {
                                    setActiveEvidence({
                                      caseItem: item,
                                      activeIndex: idx,
                                    });
                                    trackEvent('cta_click', {
                                      origin: `savings_evidence_${img.id}`,
                                    });
                                  }}
                                  aria-label={`Ampliar comprovante: ${img.label}`}
                                  className={`group w-full text-left rounded-2xl bg-white border border-slate-200/90 hover:border-[#052858]/40 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                                    isFeaturedBottom ? 'sm:col-span-2' : ''
                                  }`}
                                >
                                  <div className="px-3.5 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70">
                                    <span
                                      className={`text-xs font-display font-bold ${
                                        isWinningMilesCard
                                          ? 'text-emerald-800'
                                          : 'text-[#052858]'
                                      }`}
                                    >
                                      {img.label}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E4F00] group-hover:text-[#052858] transition-colors shrink-0">
                                      <Eye
                                        className="w-3.5 h-3.5"
                                        aria-hidden="true"
                                      />
                                      <span>Ampliar</span>
                                    </span>
                                  </div>

                                  <div className="relative bg-white overflow-hidden p-2 min-h-[140px] flex items-center justify-center flex-1">
                                    <SkeletonImage
                                      src={img.src}
                                      alt={img.alt}
                                      loading="eager"
                                      className="w-full h-auto object-contain block rounded-lg transition-transform duration-300 group-hover:scale-[1.01]"
                                    />
                                  </div>

                                  <div className="px-3.5 py-2.5 border-t border-slate-100 bg-white">
                                    <p className="text-xs text-slate-700 font-tabular leading-snug">
                                      {img.summary}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {item.evidenceUrl && (
                        <div className="lg:col-span-12 pt-3.5 border-t border-slate-200/80">
                          <a
                            href={item.evidenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00]"
                          >
                            <span>
                              {item.evidenceLabel ||
                                'Ver evidência da comparação'}
                            </span>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-[#FF9500]"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Indicadores inferiores de navegação suave */}
        {hasMultipleSlides && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {SAVINGS_CASES.map((item, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Ver comparativo ${idx + 1}: ${item.airlineName ?? ''} ${item.origin} para ${item.destination}`}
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
              {isPaused
                ? 'Troca automática pausada'
                : isHovered
                  ? 'Slide pausado enquanto você analisa'
                  : 'Deslize para o lado ou acompanhe a troca automática'}
            </span>
          </div>
        )}

        <p className="text-xs text-slate-600 mt-5 leading-relaxed">
          Valores referentes exclusivamente à pesquisa documentada em{' '}
          <span className="font-tabular font-medium">
            {currentCase.searchDate}
          </span>{' '}
          (considerando o valor final com milhas, taxas de embarque, emissão e
          assessoria RR já incluídas). Tarifas aéreas e disponibilidade em
          pontos são dinâmicas e variam conforme demanda da companhia no momento
          da sua cotação.
        </p>
      </div>

      {/* Modal lightbox para inspecionar as duas capturas originais do comparativo ativo */}
      {activeEvidence && currentModalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveEvidence(null);
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-4xl w-full p-5 sm:p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setActiveEvidence(null)}
              aria-label="Fechar visualização do comparativo"
              className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 absolute right-4 top-4 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00]">
                Evidência da pesquisa{' '}
                {activeEvidence.caseItem.airlineName
                  ? `· ${activeEvidence.caseItem.airlineName}`
                  : ''}{' '}
                · {activeEvidence.caseItem.searchDate}
              </p>
              <h3
                id="evidence-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-[#052858] mt-0.5"
              >
                {activeEvidence.caseItem.origin} ⇄{' '}
                {activeEvidence.caseItem.destination} ·{' '}
                {currentModalImage.label}
              </h3>
            </div>

            {activeImages.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {activeImages.map((img, index) => {
                  const isSelected = index === activeEvidence.activeIndex;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() =>
                        setActiveEvidence((prev) =>
                          prev ? { ...prev, activeIndex: index } : null
                        )
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-display font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#052858] text-white border-[#052858]'
                          : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {img.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="relative mt-4 rounded-xl overflow-hidden border border-slate-200 bg-[#F3F5F6] min-h-[240px] flex items-center justify-center">
              <SkeletonImage
                src={currentModalImage.src}
                alt={currentModalImage.alt}
                loading="eager"
                className="w-full h-auto max-h-[65vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-700 font-tabular">
                {currentModalImage.summary}
              </p>

              <button
                type="button"
                onClick={() => setActiveEvidence(null)}
                className="px-5 py-2.5 rounded-xl bg-[#052858] text-white text-xs sm:text-sm font-semibold hover:bg-[#073676] transition-colors cursor-pointer shrink-0"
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
