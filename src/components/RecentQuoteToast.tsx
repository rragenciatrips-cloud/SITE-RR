import { useEffect, useRef, useState } from 'react';
import { PlaneTakeoff, X } from 'lucide-react';
import { buildActivityEvents, type ActivityEvent } from '../data/atividade';
import { fetchPublicActivity } from '../services/atividadeApi';
import { trackEvent } from '../utils/tracking';

interface RecentQuoteToastProps {
  onSelectDestination?: (destinationName: string, defaultService: string) => void;
}

const INITIAL_DELAY_MS = 12000;
const DISPLAY_DURATION_MS = 6000;
const MIN_PAUSE_MS = 50000;
const MAX_PAUSE_MS = 70000;

/** Ritmo: 2 cotações para cada venda fechada. */
const PATTERN: Array<'cotacao' | 'venda'> = ['cotacao', 'cotacao', 'venda'];

function shuffle<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function RecentQuoteToast({ onSelectDestination }: RecentQuoteToastProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [currentItem, setCurrentItem] = useState<ActivityEvent | null>(null);
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isQuoteFormActive, setIsQuoteFormActive] = useState(false);
  const stepRef = useRef<number>(0);
  const queuesRef = useRef<{ cotacao: ActivityEvent[]; venda: ActivityEvent[] }>({
    cotacao: [],
    venda: [],
  });

  // Busca os registros reais (visão pública, sem dados pessoais). Falhou ou vazio: não mostra nada.
  useEffect(() => {
    let cancelled = false;
    fetchPublicActivity().then((rows) => {
      if (!cancelled) setEvents(buildActivityEvents(rows));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const pickNext = (): ActivityEvent | null => {
    const queues = queuesRef.current;
    const hasQuotes = events.some((e) => e.kind === 'cotacao');
    const hasSales = events.some((e) => e.kind === 'venda');
    if (!hasQuotes && !hasSales) return null;

    let kind = PATTERN[stepRef.current % PATTERN.length];
    stepRef.current += 1;
    if (kind === 'venda' && !hasSales) kind = 'cotacao';
    if (kind === 'cotacao' && !hasQuotes) kind = 'venda';

    if (queues[kind].length === 0) {
      queues[kind] = shuffle(events.filter((e) => e.kind === kind));
    }
    return queues[kind].pop() ?? null;
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const formEl = document.getElementById('cotacao');
    if (!formEl) return;

    let isIntersecting = false;
    let isFocused = formEl.contains(document.activeElement);

    const syncState = () => {
      setIsQuoteFormActive(isIntersecting || isFocused);
    };

    const handleFocusIn = () => {
      isFocused = true;
      syncState();
    };
    const handleFocusOut = (e: FocusEvent) => {
      const nextTarget = e.relatedTarget as Node | null;
      if (!nextTarget || !formEl.contains(nextTarget)) {
        isFocused = false;
        syncState();
      }
    };

    formEl.addEventListener('focusin', handleFocusIn);
    formEl.addEventListener('focusout', handleFocusOut);

    if (typeof IntersectionObserver === 'undefined') {
      return () => {
        formEl.removeEventListener('focusin', handleFocusIn);
        formEl.removeEventListener('focusout', handleFocusOut);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        isFocused = formEl.contains(document.activeElement);
        syncState();
      },
      { threshold: [0.18] }
    );

    observer.observe(formEl);

    return () => {
      observer.disconnect();
      formEl.removeEventListener('focusin', handleFocusIn);
      formEl.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setReducedMotion(
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    );
  }, []);

  useEffect(() => {
    if (dismissed || events.length === 0) return;

    let showTimer: number | undefined;
    let hideTimer: number | undefined;
    let cancelled = false;

    const scheduleNext = (delayMs: number) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;

        const next = pickNext();
        if (!next) return;

        setCurrentItem(next);
        setVisible(true);

        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setVisible(false);
          const nextPause =
            MIN_PAUSE_MS +
            Math.floor(Math.random() * (MAX_PAUSE_MS - MIN_PAUSE_MS));
          scheduleNext(nextPause);
        }, DISPLAY_DURATION_MS);
      }, delayMs);
    };

    scheduleNext(INITIAL_DELAY_MS);

    return () => {
      cancelled = true;
      if (showTimer !== undefined) window.clearTimeout(showTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dismissed, events]);

  if (dismissed || !currentItem || isQuoteFormActive) {
    return null;
  }

  const isSale = currentItem.kind === 'venda';
  const message = isSale
    ? `Venda fechada: passagem de ${currentItem.originCity} para ${currentItem.destinationCity}.`
    : `Um viajante solicitou cotação de ${currentItem.originCity} para ${currentItem.destinationCity}.`;
  const defaultService = currentItem.domestic
    ? 'Passagens aéreas nacionais'
    : 'Passagens aéreas internacionais';

  return (
    <aside
      aria-live="polite"
      aria-label="Movimentação de cotações da RR"
      className={`hidden md:block fixed md:bottom-6 md:left-6 z-30 max-w-[342px] pointer-events-none ${
        reducedMotion
          ? visible
            ? 'opacity-100'
            : 'opacity-0'
          : `transition-all duration-300 ease-out ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3'
            }`
      }`}
    >
      <div
        className={`relative flex items-start gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg shadow-[#052858]/10 p-3 pr-8 ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <span className="w-9 h-9 rounded-xl bg-[#052858] text-[#FF9500] flex items-center justify-center shrink-0 mt-0.5">
          <PlaneTakeoff className="w-4 h-4" aria-hidden="true" />
        </span>

        <button
          type="button"
          onClick={() => {
            if (!onSelectDestination) return;
            trackEvent('destination_click', {
              destination: currentItem.destinationCity,
              origin: 'recent_quote_toast',
            });
            onSelectDestination(currentItem.destinationCity, defaultService);
          }}
          className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858] rounded-md"
        >
          <p className="text-xs font-medium text-[#052858] leading-snug group-hover:text-[#9E4F00] transition-colors">
            {message}
          </p>
          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
            <span>{isSale ? 'Venda concluída' : 'Cotação solicitada'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#9E4F00] group-hover:underline">
              Cotar {currentItem.destinationCity}
            </span>
          </p>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVisible(false);
            setDismissed(true);
          }}
          aria-label="Dispensar notificações de cotações recentes"
          className="absolute top-2 right-2 w-6 h-6 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
