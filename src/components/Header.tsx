import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { trackEvent } from '../utils/tracking';

interface HeaderProps {
  onRequestQuote: (origin: string) => void;
}

const NAV_LINKS = [
  { label: 'Economia', href: '#economia-comprovada' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Destinos', href: '#destinos' },
  { label: 'Segurança', href: '#credibilidade' },
  { label: 'Sobre nós', href: '#sobre-nos' },
];

export function Header({ onRequestQuote }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleQuoteClick = () => {
    setMobileOpen(false);
    trackEvent('cta_click', { origin: 'header_cta' });
    onRequestQuote('header');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      {/* Link de acessibilidade para navegação por teclado */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#052858] focus:text-white focus:text-xs focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        <a
          href="#inicio"
          aria-label="RR Agência de Viagem - Ir para o início"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9500] rounded-lg min-w-0 shrink"
        >
          <BrandMark variant="dark" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-[13px] lg:text-sm font-medium text-[#052858]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#052858] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FF9500] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9500] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="inline-flex items-center justify-center px-3 sm:px-5 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[42px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] text-[#052858] font-display font-semibold text-xs sm:text-sm tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858]"
          >
            <span className="sm:hidden">Cotação</span>
            <span className="hidden sm:inline">Solicitar Cotação</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-[#052858] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu móvel"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-[#052858] hover:bg-[#F3F5F6] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="w-full min-h-[46px] rounded-xl bg-[#052858] text-white font-display font-semibold text-sm flex items-center justify-center hover:bg-[#073676] transition-colors cursor-pointer"
            >
              Solicitar Cotação Gratuita
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
