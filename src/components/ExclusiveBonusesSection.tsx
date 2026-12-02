import { ArrowRight, CheckCircle2, Clock, Gift } from 'lucide-react';
import { EXCLUSIVE_BONUSES } from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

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

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {EXCLUSIVE_BONUSES.map((bonus, idx) => (
            <li key={bonus.id}>
              <Reveal delayMs={idx * 45} className="h-full">
                <article className="h-full rounded-2xl bg-white text-[#052858] p-4 flex lg:flex-col items-center lg:items-start gap-3.5 lg:gap-3 shadow-md">
                  <img
                    src={bonus.imageUrl}
                    alt={bonus.imageAlt}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-16 lg:w-[72px] lg:h-[72px] object-contain shrink-0 drop-shadow-[0_8px_12px_rgba(5,40,88,0.12)]"
                  />

                  <div className="min-w-0">
                    <p className="font-tabular font-display text-[11px] font-bold uppercase tracking-wider text-[#9E4F00]">
                      {bonus.numberLabel}
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#052858] leading-snug mt-0.5">
                      {bonus.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {bonus.mainBenefit}
                    </p>

                    {bonus.available ? (
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                        Sem custo adicional
                      </span>
                    ) : (
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#9E4F00]">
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
      </div>
    </section>
  );
}
