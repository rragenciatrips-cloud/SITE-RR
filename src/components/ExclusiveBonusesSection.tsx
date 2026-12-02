import {
  Gift,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  FileCheck2,
} from 'lucide-react';
import {
  EXCLUSIVE_BONUSES,
  BONUS_PROGRAM_CONFIG,
  ExclusiveBonusItem,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface ExclusiveBonusesSectionProps {
  onRequestQuote: (origin: string) => void;
}

const formatBrl = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

function BonusValueFooter({
  item,
  showMonetaryAnchoring,
  darkSurface = false,
}: {
  item: ExclusiveBonusItem;
  showMonetaryAnchoring: boolean;
  darkSurface?: boolean;
}) {
  if (!item.available) {
    return (
      <div
        className={`pt-4 border-t flex flex-wrap items-center justify-between gap-2 ${
          darkSurface ? 'border-white/15' : 'border-slate-200/80'
        }`}
      >
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
            darkSurface ? 'text-amber-300' : 'text-[#9E4F00]'
          }`}
        >
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Em desenvolvimento · Previsto sem custo adicional</span>
        </span>
        <span
          className={`text-xs font-display font-bold px-2.5 py-1 rounded-lg border ${
            darkSurface
              ? 'bg-amber-400/15 text-amber-200 border-amber-300/35'
              : 'bg-amber-50 text-[#9E4F00] border-amber-200'
          }`}
        >
          {item.availabilityLabel || 'EM BREVE'}
        </span>
      </div>
    );
  }

  if (showMonetaryAnchoring) {
    return (
      <div
        className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
          darkSurface ? 'border-white/15' : 'border-slate-200/80'
        }`}
      >
        <div className="text-xs">
          <span className={darkSurface ? 'text-white/70' : 'text-slate-500'}>
            Valor individual:{' '}
          </span>
          <span
            className={`font-tabular line-through font-medium ${
              darkSurface ? 'text-white/60' : 'text-slate-500'
            }`}
          >
            {formatBrl(item.referencePriceBrl)}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
          <span className="text-xs font-semibold">Para clientes RR:</span>
          <span className="font-tabular text-sm font-bold">
            {formatBrl(item.clientPriceBrl)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`pt-4 border-t flex items-center justify-between gap-2 ${
        darkSurface ? 'border-white/15' : 'border-slate-200/80'
      }`}
    >
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-display font-bold border ${
          darkSurface
            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35'
            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{item.availabilityLabel || 'INCLUÍDO SEM CUSTO ADICIONAL'}</span>
      </span>
    </div>
  );
}

export function ExclusiveBonusesSection({
  onRequestQuote,
}: ExclusiveBonusesSectionProps) {
  const { showMonetaryAnchoring } = BONUS_PROGRAM_CONFIG;
  const standardBonuses = EXCLUSIVE_BONUSES.filter((b) => !b.isFeaturedApp);
  const featuredAppBonus = EXCLUSIVE_BONUSES.find((b) => b.isFeaturedApp);

  const availableBonuses = EXCLUSIVE_BONUSES.filter((b) => b.available);
  const availableCount = availableBonuses.length;
  const totalCount = EXCLUSIVE_BONUSES.length;
  const allBonusesAvailable = availableCount === totalCount;

  const totalProposedValue = EXCLUSIVE_BONUSES.reduce(
    (sum, item) => sum + item.referencePriceBrl,
    0
  );

  return (
    <section
      id="beneficios"
      aria-labelledby="bonuses-heading"
      className="relative py-16 sm:py-22 px-4 sm:px-6 bg-[#052858] text-white overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,149,0,0.14),transparent_55%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] text-white/[0.04]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="170"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="8 8"
        />
        <circle cx="200" cy="200" r="115" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-[1140px] mx-auto">
        {/* Cabeçalho da seção */}
        <Reveal>
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF9500] mb-2.5">
              <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>EXCLUSIVIDADE PARA CLIENTES RR</span>
            </div>

            <h2
              id="bonuses-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Sua passagem aérea vale muito mais com a RR!
            </h2>

            <p className="text-sm sm:text-base text-white/90 mt-3 leading-relaxed">
              Ao adquirir sua passagem aérea com a RR, você recebe{' '}
              <strong className="font-bold text-[#FF9500] underline decoration-[#FF9500]/50 underline-offset-4">
                5 bônus exclusivos
              </strong>{' '}
              para planejar, economizar e aproveitar melhor cada momento da sua
              viagem.
            </p>
          </div>
        </Reveal>

        {/* Grade 2x2 dos 4 primeiros bônus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standardBonuses.map((bonus, idx) => (
            <Reveal key={bonus.id} delayMs={idx * 60}>
              <article className="group h-full rounded-3xl bg-white text-[#052858] p-6 sm:p-7 shadow-lg border border-white/15 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:hover:translate-y-0">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <span className="font-tabular font-display text-xs font-bold uppercase tracking-wider text-[#9E4F00]">
                      {bonus.numberLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Para clientes RR</span>
                    </span>
                  </div>

                  {/* Ilustração 3D WebP centralizada sem cortes */}
                  <div className="my-5 flex items-center justify-center h-[176px] sm:h-[196px]">
                    <img
                      src={bonus.imageUrl}
                      alt={bonus.imageAlt}
                      width={200}
                      height={200}
                      loading="lazy"
                      decoding="async"
                      className="w-[168px] h-[168px] sm:w-[194px] sm:h-[194px] object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100 drop-shadow-[0_14px_22px_rgba(5,40,88,0.12)]"
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#052858] leading-snug">
                    {bonus.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {bonus.description}
                  </p>

                  <div className="mt-4 space-y-2 rounded-2xl bg-[#F3F5F6] border border-slate-200/70 p-4">
                    <p className="text-xs sm:text-sm text-[#052858] leading-snug">
                      <strong className="font-semibold text-[#9E4F00]">
                        Benefício principal:{' '}
                      </strong>
                      {bonus.mainBenefit}
                    </p>
                    <p className="text-xs text-slate-600 flex items-start gap-1.5 leading-snug">
                      <FileCheck2
                        className="w-3.5 h-3.5 text-[#052858] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[#052858]">
                          Formato:{' '}
                        </strong>
                        {bonus.format}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <BonusValueFooter
                    item={bonus}
                    showMonetaryAnchoring={showMonetaryAnchoring}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Card horizontal destacado: BÔNUS 05 — RR Travel Control */}
        {featuredAppBonus && (
          <Reveal delayMs={180}>
            <article className="group mt-6 rounded-3xl bg-gradient-to-br from-[#0A3672] via-[#062C60] to-[#031B3D] text-white border border-[#FF9500]/45 p-6 sm:p-8 shadow-2xl transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                {/* Coluna esquerda: identificação + render 3D do app */}
                <div className="lg:col-span-4 flex flex-col items-center text-center">
                  <div className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#FF9500] mb-3">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {featuredAppBonus.numberLabel} ·{' '}
                      {featuredAppBonus.specialTag}
                    </span>
                  </div>

                  <div className="w-full flex items-center justify-center py-2">
                    <img
                      src={featuredAppBonus.imageUrl}
                      alt={featuredAppBonus.imageAlt}
                      width={216}
                      height={216}
                      loading="lazy"
                      decoding="async"
                      className="w-[184px] h-[184px] sm:w-[216px] sm:h-[216px] object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100 drop-shadow-[0_18px_28px_rgba(0,0,0,0.38)]"
                    />
                  </div>
                </div>

                {/* Coluna direita: detalhes, funcionalidades previstas e disponibilidade */}
                <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {featuredAppBonus.title}
                        </h3>
                        {featuredAppBonus.subtitle && (
                          <p className="text-sm sm:text-base font-medium text-[#FF9500] mt-0.5">
                            {featuredAppBonus.subtitle}
                          </p>
                        )}
                      </div>

                      {!featuredAppBonus.available && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-400/15 border border-amber-300/35 text-amber-200 text-xs font-display font-bold">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Em desenvolvimento</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                      {featuredAppBonus.description}
                    </p>

                    {featuredAppBonus.features &&
                      featuredAppBonus.features.length > 0 && (
                        <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/12 p-4">
                          <p className="text-xs font-display font-bold uppercase tracking-wider text-[#FF9500] mb-2.5">
                            Funcionalidades previstas:
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                            {featuredAppBonus.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs sm:text-sm text-white/90"
                              >
                                <CheckCircle2
                                  className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <p className="rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-white/90">
                        <strong className="text-[#FF9500]">
                          Benefício principal:{' '}
                        </strong>
                        {featuredAppBonus.mainBenefit}
                      </p>
                      <p className="rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-white/90">
                        <strong className="text-[#FF9500]">Formato: </strong>
                        {featuredAppBonus.format}
                      </p>
                    </div>
                  </div>

                  <BonusValueFooter
                    item={featuredAppBonus}
                    showMonetaryAnchoring={showMonetaryAnchoring}
                    darkSurface
                  />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Bloco de Valor Total + CTA Principal */}
        <Reveal delayMs={220}>
          <div className="mt-8 rounded-3xl bg-[#031B3D] border border-[#FF9500]/35 p-6 sm:p-8 lg:p-9 shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="max-w-2xl">
                <h3
                  className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Tudo isso pode ser seu, sem pagar nada a mais!
                </h3>

                {showMonetaryAnchoring && allBonusesAvailable ? (
                  <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                        VALOR TOTAL DOS {totalCount} BÔNUS
                      </p>
                      <p className="font-tabular text-lg sm:text-xl font-bold text-white/60 line-through mt-0.5">
                        {formatBrl(totalProposedValue)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                        VOCÊ PAGA APENAS
                      </p>
                      <p className="font-tabular text-2xl sm:text-3xl font-bold text-emerald-300 leading-tight">
                        R$ 0,00
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 px-4 py-3 text-center sm:text-left">
                    <span className="font-tabular font-display text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                      {totalCount} BENEFÍCIOS EXCLUSIVOS
                    </span>
                    <span className="text-white/40 hidden min-[360px]:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-emerald-300 uppercase tracking-wide">
                      SEM CUSTO ADICIONAL
                    </span>
                  </div>
                )}

                <p className="text-sm text-white/85 mt-3.5 leading-relaxed">
                  Adquira sua passagem aérea com a RR e receba os{' '}
                  <strong className="font-semibold text-white">
                    {totalCount} benefícios exclusivos
                  </strong>
                  {!allBonusesAvailable && featuredAppBonus ? (
                    <>
                      {' '}
                      — contando com o aplicativo{' '}
                      <strong className="font-semibold text-[#FF9500]">
                        {featuredAppBonus.title}
                      </strong>{' '}
                      (atualmente em fase de desenvolvimento para futura liberação aos clientes RR) — sem custo adicional, conforme as condições da oferta.
                    </>
                  ) : (
                    ' sem custo adicional, conforme as condições da oferta.'
                  )}
                </p>
              </div>

              <div className="flex flex-col items-stretch lg:items-end shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('benefit_click', { origin: 'bonuses_section_cta' });
                    onRequestQuote('beneficios');
                  }}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 min-h-[54px] rounded-xl bg-[#FF9500] hover:bg-[#EA8600] text-[#052858] font-display font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer shadow-lg text-center"
                >
                  <span>QUERO MINHA PASSAGEM COM TODOS ESSES BENEFÍCIOS</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <p className="text-xs text-white/75 mt-2.5 text-center lg:text-right">
                  Cotação gratuita, sem compromisso e com atendimento humanizado.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
