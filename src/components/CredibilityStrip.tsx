import {
  HeartHandshake,
  Sparkles,
  Gift,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { CREDIBILITY_PILLARS, SITE_CONFIG } from '../data/siteContent';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [
  HeartHandshake,
  Sparkles,
  Gift,
  Compass,
  ShieldCheck,
];

export function CredibilityStrip() {
  return (
    <section
      aria-label="Pilares de confiança da RR Agência de Viagem"
      className="py-6 sm:py-10 px-4 sm:px-6"
    >
      <div className="max-w-[1140px] mx-auto">
        <Reveal>
        {/* Faixa unificada com divisórias finas — contraste visual com as grades abaixo */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200/75">
            {CREDIBILITY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || ShieldCheck;
              return (
                <div
                  key={pillar.id}
                  className="bg-white p-3.5 sm:p-5 flex items-start gap-2.5 sm:gap-3 transition-colors duration-200 hover:bg-[#F3F5F6] last:col-span-2 lg:last:col-span-1"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#052858]/6 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#052858] leading-snug">
                      {pillar.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {SITE_CONFIG.publicationFlags.showRegistryDetails && (
            <div className="bg-[#052858]/[0.03] border-t border-slate-200/70 px-5 py-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600 text-center">
              <span className="font-semibold text-[#052858]">
                {SITE_CONFIG.company.tradeName}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-tabular">
                CNPJ {SITE_CONFIG.company.cnpj}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href={SITE_CONFIG.cadasturUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#052858] underline underline-offset-4 decoration-[#FF9500]/80 transition-colors"
              >
                Cadastur: {SITE_CONFIG.company.cadasturCategory} (Validade{' '}
                <span className="font-tabular">{SITE_CONFIG.company.cadasturValidity}</span>)
              </a>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href="#credibilidade"
                className="font-semibold text-[#052858] hover:text-[#9E4F00] underline underline-offset-4 transition-colors"
              >
                Conheça e verifique nossos registros oficiais
              </a>
            </div>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
