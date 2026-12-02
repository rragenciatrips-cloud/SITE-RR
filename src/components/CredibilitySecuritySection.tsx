import { useState } from 'react';
import {
  ShieldCheck,
  LockKeyhole,
  FileText,
  UserCheck,
  Copy,
  Check,
  ExternalLink,
  FileCheck2,
  ArrowRight,
  Building2,
  FileBadge2,
  MapPin,
  Clock,
  CreditCard,
  Instagram,
  Mail,
  AlertTriangle,
  Newspaper,
} from 'lucide-react';
import {
  FRAUD_ALERT_SIGNS,
  NEWS_REFERENCES,
  SITE_CONFIG,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import { trackEvent } from '../utils/tracking';

interface CredibilitySecuritySectionProps {
  onRequestQuote: (origin: string) => void;
}

const TRUST_PRACTICES = [
  {
    icon: LockKeyhole,
    title: 'Zero dados sensíveis para cotar',
    description:
      'Nunca solicitamos CPF, fotos de documentos ou dados de cartão nesta etapa apenas para pesquisar sua viagem.',
  },
  {
    icon: FileText,
    title: 'Regras claras antes da emissão',
    description:
      'Apresentamos valor total, franquia de bagagem, formas de pagamento e regras de alteração antes de você decidir.',
  },
  {
    icon: UserCheck,
    title: 'Responsáveis identificáveis',
    description:
      'Você sabe com quem fala: Vinícius Moura, Nara Soares Rocha e equipe no WhatsApp oficial (62) 98401-7847.',
  },
] as const;

export function CredibilitySecuritySection({
  onRequestQuote,
}: CredibilitySecuritySectionProps) {
  const { company, officialDocs } = SITE_CONFIG;
  const [cnpjCopied, setCnpjCopied] = useState(false);

  const handleCopyCnpj = async () => {
    try {
      await navigator.clipboard.writeText(company.cnpj);
      setCnpjCopied(true);
      window.setTimeout(() => setCnpjCopied(false), 2500);
    } catch {
      setCnpjCopied(false);
    }
  };

  return (
    <section
      id="credibilidade"
      aria-labelledby="credibility-security-heading"
      className="py-16 sm:py-22 px-4 sm:px-6 bg-[#F3F5F6] scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto space-y-10">
        {/* Cabeçalho principal de segurança e procedência */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Transparência e compra consciente
              </p>
              <h2
                id="credibility-security-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Economize na sua passagem, não na sua segurança!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Antes de fechar qualquer viagem online, avalie mais do que o preço.
                Confira nossos registros públicos, canais oficiais e formas de
                pagamento com total transparência.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { origin: 'credibility_security_cta' });
                onRequestQuote('credibilidade_seguranca');
              }}
              className="group w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 cursor-pointer lg:whitespace-nowrap text-center shrink-0 shadow-sm"
            >
              <span>SOLICITAR COTAÇÃO TRANSPARENTE</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        {/* Bloco 1: Registros oficiais + Práticas de transparência */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Esquerda (7 cols): Registros oficiais consolidados */}
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#052858] text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-[#FF9500]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9E4F00]">
                        Dados públicos verificáveis
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#052858] leading-snug">
                        Conheça e verifique nossos registros oficiais.
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCnpj}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F3F5F6] hover:bg-slate-200/70 text-xs font-semibold text-[#052858] transition-colors cursor-pointer"
                  >
                    {cnpjCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        <span>CNPJ copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar CNPJ</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <Building2 className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Empresa formalizada</span>
                    </div>
                    <p className="font-display text-base font-bold text-[#052858]">
                      {company.tradeName}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Razão social: {company.legalName}
                    </p>
                    <p className="font-mono font-tabular text-sm font-bold text-[#052858]">
                      CNPJ: {company.cnpj}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Situação: <strong className="text-emerald-800">{company.status}</strong> · Abertura:{' '}
                      <span className="font-tabular">{company.openingDate}</span>
                    </p>
                    <p className="text-xs text-slate-600">
                      CNAE: {company.mainActivity}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <FileBadge2 className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Cadastro no Ministério do Turismo</span>
                    </div>
                    <p className="font-display text-base font-bold text-[#052858]">
                      Cadastur: {company.cadasturCategory}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Vigência no certificado:{' '}
                      <span className="font-tabular font-semibold text-[#052858]">
                        {company.cadasturPeriod}
                      </span>
                    </p>

                    <div className="pt-2 flex flex-col gap-1.5">
                      <a
                        href={SITE_CONFIG.cadasturUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#052858] hover:text-[#9E4F00] underline underline-offset-4"
                      >
                        <span>Consultar no portal oficial do Cadastur</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                      </a>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-0.5">
                        <a
                          href={officialDocs.cadasturPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#052858] hover:text-[#9E4F00] underline underline-offset-4"
                        >
                          <FileCheck2 className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                          <span>Cadastur (PDF)</span>
                        </a>
                        <a
                          href={officialDocs.cnpjPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#052858] hover:text-[#9E4F00] underline underline-offset-4"
                        >
                          <FileCheck2 className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                          <span>Comprovante CNPJ (PDF)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Endereço, horário, pagamento e canais */}
              <div className="mt-6 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      <MapPin className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Endereço oficial</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {company.address}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      <Clock className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Horário comercial</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      {company.businessHours}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      <CreditCard className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Formas de pagamento</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {company.paymentMethods.join(' · ')}. Parcelamento e eventuais
                      taxas informados antes do fechamento.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      <Mail className="w-4 h-4 text-[#FF9500]" aria-hidden="true" />
                      <span>Canais oficiais</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`mailto:${company.email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F6] hover:bg-slate-200/70 text-xs font-semibold text-[#052858] transition-colors break-all"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#FF9500] shrink-0" aria-hidden="true" />
                        <span>{company.email}</span>
                      </a>
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F6] hover:bg-slate-200/70 text-xs font-semibold text-[#052858] transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                        <span>{SITE_CONFIG.instagramHandle}</span>
                      </a>
                      <a
                        href={SITE_CONFIG.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F6] hover:bg-slate-200/70 text-xs font-semibold text-[#052858] transition-colors"
                      >
                        <span>Google Negócios</span>
                        <ExternalLink className="w-3 h-3 text-[#FF9500]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Direita (5 cols): Práticas de atendimento transparente + Alerta conciso sobre golpes */}
          <Reveal delayMs={80} className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-[#052858] text-white p-6 sm:p-7 flex flex-col justify-between shadow-lg">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9500]">
                  Critérios de transparência
                </p>

                <div className="space-y-3">
                  {TRUST_PRACTICES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-2xl bg-white/[0.06] border border-white/12 p-4"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#FF9500]/15 text-[#FF9500] flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-bold text-white leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Alerta conciso sobre sinais de golpe */}
              <div className="mt-5 pt-5 border-t border-white/15">
                <h3 className="font-display text-sm font-bold text-white flex items-center gap-2 mb-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#FF9500] shrink-0" aria-hidden="true" />
                  <span>O que observar antes de comprar passagens online</span>
                </h3>
                <ul className="space-y-1.5">
                  {FRAUD_ALERT_SIGNS.map((sign) => (
                    <li
                      key={sign}
                      className="flex items-start gap-2 text-xs text-white/80 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#FF9500] mt-1.5 shrink-0"
                      />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bloco 2: Referências jornalísticas verificáveis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {NEWS_REFERENCES.map((article, idx) => (
            <Reveal key={article.id} delayMs={idx * 60}>
              <article className="h-full rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-600 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#052858] uppercase tracking-wider">
                      <Newspaper className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                      <span>{article.source}</span>
                    </span>
                    <span>{article.topic}</span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-[#052858] leading-snug">
                    {article.headline}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#052858] hover:text-[#9E4F00] transition-colors"
                  >
                    <span>Ler matéria completa na fonte original</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
