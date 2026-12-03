import { ArrowRight, CheckCircle2, Clock, Gift } from 'lucide-react';
import { BONUS_PROGRAM_CONFIG, EXCLUSIVE_BONUSES } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

const formatBrl = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

interface ExclusiveBonusesSectionProps {
  onRequestQuote: (origin: string) => void;
}

/**
 * Versão compacta dos benefícios: um cartão curto por bônus, em vez de
 * cartões grandes com ilustração, "benefício principal", formato e rodapé.
 */
export function ExclusiveBonusesSection({
  onRequestQuote,
}: ExclusiveBonusesSectionProps) {
  const totalCount = EXCLUSIVE_BONUSES.length;
  const showPrices = BONUS_PROGRAM_CONFIG.showMonetaryAnchoring;
  // O total soma só o que já pode ser entregue hoje. Itens "em breve" ficam de fora.
  const availableBonuses = EXCLUSIVE_BONUSES.filter((b) => b.available);
  const upcomingBonuses = EXCLUSIVE_BONUSES.filter((b) => !b.available);
  const totalReference = availableBonuses.reduce((sum, b) => sum + b.referencePriceBrl, 0);

  return (
    <section
      id="beneficios"
      aria-labelledby="bonuses-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 bg-[#052858] text-white overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,149,0,0.14),transparent_55%)]"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF9500] mb-2">
                <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Exclusivo para clientes RR</span>
              </div>
              <h2
                id="bonuses-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Sua passagem vale mais com a RR.
              </h2>
              <p className="text-sm sm:text-base text-white/85 mt-2.5 leading-relaxed">
                Ao emitir sua passagem aérea com a gente, você recebe{' '}
                <strong className="font-bold text-[#FF9500]">
                  {totalCount} benefícios sem custo adicional
                </strong>
                , conforme as condições confirmadas na cotação.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                trackEvent('benefit_click', { origin: 'bonuses_section_cta' });
                onRequestQuote('beneficios');
              }}
              className="group w-full lg:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[50px] rounded-xl bg-[#FF9500] hover:bg-[#EA8600] text-[#052858] font-display font-bold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer shadow-lg"
            >
              <span>Quero esses benefícios</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-4">
          {EXCLUSIVE_BONUSES.map((bonus, idx) => (
            <li
              key={bonus.id}
              className={bonus.isFeaturedApp ? 'col-span-2 lg:col-span-1' : ''}
            >
              <Reveal delayMs={idx * 45} className="h-full">
                <article
                  className={`h-full rounded-2xl bg-white text-[#052858] p-3.5 sm:p-4 flex gap-3 shadow-md ${
                    bonus.isFeaturedApp
                      ? 'flex-row items-center lg:flex-col lg:items-start'
                      : 'flex-col items-start'
                  }`}
                >
                  <img
                    src={bonus.imageUrl}
                    alt={bonus.imageAlt}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] object-contain shrink-0 drop-shadow-[0_8px_12px_rgba(5,40,88,0.12)]"
                  />

                  <div className="min-w-0">
                    <p className="font-tabular font-display text-[11px] font-bold uppercase tracking-wider text-[#9E4F00]">
                      {bonus.numberLabel}
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#052858] leading-snug mt-0.5">
                      {bonus.title}
                    </h3>
                    <p
                      className={`text-xs text-slate-600 mt-1 leading-snug ${
                        bonus.isFeaturedApp ? '' : 'hidden sm:block'
                      }`}
                    >
                      {bonus.mainBenefit}
                    </p>

                    {showPrices && (
                      <p className="mt-2 flex items-baseline gap-1.5">
                        <span className="sr-only">Valor de referência </span>
                        <s className="text-xs font-medium text-slate-500 decoration-red-500/80 font-tabular">
                          {formatBrl(bonus.referencePriceBrl)}
                        </s>
                        <span className="sr-only"> por </span>
                        <span aria-hidden="true" className="text-slate-400 text-xs">
                          →
                        </span>
                        <strong className="font-display text-base font-extrabold text-emerald-700 font-tabular">
                          R$ 0
                        </strong>
                      </p>
                    )}

                    {bonus.available ? (
                      <span className="mt-1.5 hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                        Sem custo adicional
                      </span>
                    ) : (
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#9E4F00]">
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Em desenvolvimento · em breve
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {showPrices && (
          <Reveal delayMs={120}>
            <div className="mt-5 rounded-2xl border border-[#FF9500]/40 bg-white/[0.07] p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm sm:text-base font-semibold text-white">
                  Valor total dos {availableBonuses.length} bônus
                  <span className="block text-xs font-normal text-white/70 mt-0.5">
                    Valor estimado de referência
                  </span>
                </p>
                <p className="flex items-baseline gap-3">
                  <s className="text-base sm:text-lg font-semibold text-white/60 decoration-red-400 font-tabular">
                    {formatBrl(totalReference)}
                  </s>
                  <span aria-hidden="true" className="text-white/50">→</span>
                  <strong className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF9500] font-tabular">
                    R$ 0
                  </strong>
                  <span className="text-xs text-white/75">para clientes RR</span>
                </p>
              </div>

              {upcomingBonuses.length > 0 && (
                <p className="mt-3 pt-3 border-t border-white/15 text-xs text-white/75 leading-relaxed">
                  Em breve, também sem custo:{' '}
                  {upcomingBonuses.map((b, i) => (
                    <span key={b.id}>
                      {i > 0 && ', '}
                      <strong className="text-white font-semibold">{b.title}</strong>{' '}
                      (valor de referência {formatBrl(b.referencePriceBrl)})
                    </span>
                  ))}
                  . O valor será somado ao total no lançamento.
                </p>
              )}
            </div>
          </Reveal>
        )}

        <p className="mt-3 text-[11px] text-white/60 leading-relaxed">
          Benefícios incluídos ao emitir passagem aérea com a RR, conforme as
          condições confirmadas na cotação. Valores de referência estimados
          pela RR para conteúdos e serviços equivalentes.
        </p>
      </div>
    </section>
  );
}
