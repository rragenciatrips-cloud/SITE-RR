import { useState, useEffect } from 'react';
import {
  Instagram,
  ExternalLink,
  Mail,
  FileCheck2,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/siteContent';
import { trackEvent } from '../utils/tracking';
import { OPEN_LEGAL_EVENT } from '../utils/submitGuard';

type LegalDocKey = 'privacidade' | 'termos' | 'comerciais' | null;

export function Footer() {
  const [activeDoc, setActiveDoc] = useState<LegalDocKey>(null);
  const { company, officialDocs } = SITE_CONFIG;

  // Permite abrir os documentos legais a partir de outros pontos do site (ex.: formulário)
  useEffect(() => {
    const onOpen = (e: Event) => {
      const doc = (e as CustomEvent<LegalDocKey>).detail;
      if (doc === 'privacidade' || doc === 'termos' || doc === 'comerciais') setActiveDoc(doc);
    };
    window.addEventListener(OPEN_LEGAL_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_LEGAL_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc]);

  return (
    <footer className="bg-[#031B3D] text-white/85 pt-14 pb-24 md:pb-10 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-[1140px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3">
            <BrandMark variant="light" />
            <p className="text-xs text-white/75 leading-relaxed pt-1">
              {company.legalName}
              <br />
              CNPJ: <span className="font-tabular">{company.cnpj}</span> (
              {company.status})
              <br />
              Cadastur: {company.cadasturCategory} (Validade{' '}
              <span className="font-tabular">{company.cadasturValidity}</span>)
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
              <a
                href={officialDocs.cadasturPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-[#FF9500] underline underline-offset-4"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                <span>Certificado Cadastur (PDF)</span>
              </a>
              <a
                href={officialDocs.cnpjPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-[#FF9500] underline underline-offset-4"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#FF9500]" aria-hidden="true" />
                <span>Comprovante CNPJ (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs sm:text-sm">
            <h3 className="font-display text-sm font-bold text-white">
              Atendimento e canais oficiais
            </h3>
            <div className="space-y-2 text-xs text-white/75">
              <p>
                <strong className="text-white">Horário comercial:</strong>{' '}
                {company.businessHours}
              </p>
              <p>
                <strong className="text-white">Endereço:</strong>{' '}
                {company.address}
              </p>
              <p>
                <strong className="text-white">E-mail:</strong>{' '}
                <a
                  href={`mailto:${company.email}`}
                  className="text-white/85 hover:text-[#FF9500] underline underline-offset-4"
                >
                  {company.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { origin: 'footer_whatsapp' })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9500] hover:underline"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp (62) 98401-7847</span>
              </a>

              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF9500]"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>E-mail</span>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF9500]"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>

              <a
                href={SITE_CONFIG.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF9500]"
              >
                <span>Google Negócios</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-white">
              Pagamento e informações legais
            </h3>
            <p className="text-xs text-white/75 leading-relaxed">
              Formas de pagamento: {company.paymentMethods.join(', ')}. Condições
              de parcelamento e eventuais taxas são informadas na cotação.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveDoc('privacidade')}
                className="text-white/85 hover:text-[#FF9500] underline underline-offset-4 cursor-pointer"
              >
                Política de privacidade
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc('termos')}
                className="text-white/85 hover:text-[#FF9500] underline underline-offset-4 cursor-pointer"
              >
                Termos de uso
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc('comerciais')}
                className="text-white/85 hover:text-[#FF9500] underline underline-offset-4 cursor-pointer"
              >
                Condições comerciais
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-[11px] text-white/65 leading-relaxed">
          <p>
            <strong className="text-white/85">Aviso de transparência:</strong>{' '}
            Tarifas aéreas, hospedagens, cruzeiros e demais serviços estão
            sujeitos à disponibilidade no momento da emissão e podem sofrer
            variação até a efetiva confirmação da compra.
          </p>
          <p>
            Alterações, remarcações, cancelamentos, reembolsos e eventuais
            cobranças de terceiros (como taxas de embarque, excesso de bagagem ou
            multas contratuais de companhias aéreas, hotéis e fornecedores)
            seguem integralmente as regras da tarifa contratada, apresentadas
            previamente ao cliente.
          </p>
          <p className="pt-2 text-white/55">
            © {new Date().getFullYear()} {company.tradeName} — Todos os direitos reservados.
          </p>
        </div>
      </div>

      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveDoc(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white text-[#052858] rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setActiveDoc(null)}
              aria-label="Fechar janela"
              className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 absolute right-4 top-4 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="legal-modal-title"
              className="font-display text-lg font-bold text-[#052858] pr-10"
            >
              {activeDoc === 'privacidade' && 'Política de Privacidade (LGPD)'}
              {activeDoc === 'termos' && 'Termos de Uso'}
              {activeDoc === 'comerciais' && 'Informações sobre Condições Comerciais'}
            </h3>

            <div className="mt-4 text-sm text-slate-600 space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              {activeDoc === 'privacidade' && (
                <>
                  <p>
                    A {company.tradeName} ({company.legalName}, CNPJ {company.cnpj}) é a
                    responsável (controladora) pelos dados tratados neste site, em
                    conformidade com a Lei Geral de Proteção de Dados (Lei nº
                    13.709/2018).
                  </p>
                  <p>
                    <strong>Quais dados coletamos:</strong> nome, WhatsApp, e-mail
                    (quando informado), origem, destino, datas, número e idade dos
                    passageiros e observações que você escrever no formulário de
                    cotação.
                  </p>
                  <p>
                    <strong>Para que usamos:</strong> preparar sua cotação
                    personalizada e falar com você pelo WhatsApp ou e-mail. A base
                    legal é o seu pedido de cotação (procedimento preliminar a um
                    contrato) e o seu consentimento ao enviar o formulário.
                  </p>
                  <p>
                    <strong>O que não pedimos:</strong> CPF, documentos pessoais ou
                    dados bancários nesta etapa. Esses dados só são solicitados
                    depois, se você aprovar a proposta, e apenas o necessário para
                    a emissão.
                  </p>
                  <p>
                    <strong>Com quem compartilhamos:</strong> não vendemos seus
                    dados e não os enviamos a ferramentas de publicidade. Eles ficam
                    em um sistema de atendimento hospedado em provedor de nuvem
                    (Supabase). Se você abrir o WhatsApp pelo site, a conversa
                    passa a seguir as regras do WhatsApp. Companhias aéreas e
                    fornecedores só recebem os dados dos passageiros no momento da
                    emissão, quando você contrata.
                  </p>
                  <p>
                    <strong>Avisos de atividade no site:</strong> mostramos
                    avisos anônimos de cotações e vendas reais da RR, apenas com
                    cidade de origem e destino. Nenhum nome, telefone ou valor
                    aparece.
                  </p>
                  <p>
                    <strong>Medição de visitas:</strong> podemos usar ferramentas de
                    medição para entender quais páginas funcionam melhor. Nome,
                    telefone, e-mail e observações nunca são enviados a elas.
                  </p>
                  <p>
                    <strong>Por quanto tempo:</strong> guardamos os dados pelo tempo
                    necessário ao atendimento e às obrigações legais e fiscais.
                  </p>
                  <p>
                    <strong>Seus direitos:</strong> você pode pedir confirmação de
                    que tratamos seus dados, acesso, correção, exclusão, portabilidade
                    e a retirada do consentimento, conforme o art. 18 da LGPD. Escreva
                    para{' '}
                    <a
                      className="underline text-[#052858]"
                      href={`mailto:${company.email}`}
                    >
                      {company.email}
                    </a>{' '}
                    e respondemos em prazo razoável.
                  </p>
                  <p className="text-xs text-slate-500">
                    Última atualização: 4 de dezembro de 2026.
                  </p>
                </>
              )}

              {activeDoc === 'termos' && (
                <>
                  <p>
                    Esta página tem caráter comercial e informativo, destinada
                    a facilitar o envio de solicitações de cotação à equipe da{' '}
                    {company.tradeName}.
                  </p>
                  <p>
                    O envio do formulário não gera reserva imediata nem obrigação
                    de compra. A contratação só se concretiza após aprovação da
                    proposta enviada pelo atendimento e confirmação do pagamento.
                  </p>
                </>
              )}

              {activeDoc === 'comerciais' && (
                <>
                  <p>
                    <strong>Disponibilidade e tarifas:</strong> Os valores de
                    passagens aéreas, hospedagens, pacotes e cruzeiros são
                    dinâmicos e podem variar até o momento da emissão.
                  </p>
                  <p>
                    <strong>Alterações e cancelamentos:</strong> Seguem as regras
                    específicas da companhia aérea, hotel ou fornecedor,
                    podendo incidir multas e diferenças tarifárias cobradas por
                    terceiros.
                  </p>
                  <p>
                    <strong>Atendimento e suporte:</strong> Realizado em horário
                    comercial ({company.businessHours}). Encaminhamentos
                    jurídicos ocorrem por meio de parceiro especializado quando
                    aplicável ao caso.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="px-5 py-2.5 rounded-xl bg-[#052858] text-white text-xs font-semibold hover:bg-[#073676] transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
