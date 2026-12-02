import { useEffect, useRef, useState } from 'react';
import { PlaneTakeoff, X } from 'lucide-react';
import {
  RECENT_QUOTE_NOTIFICATIONS,
  type RecentQuoteNotification,
} from '../data/siteContent';
import { trackEvent } from '../utils/tracking';

interface RecentQuoteToastProps {
  onSelectDestination?: (destinationName: string, defaultService: string) => void;
}

const INITIAL_DELAY_MS = 14000;
const DISPLAY_DURATION_MS = 6500;
const MIN_PAUSE_MS = 45000;
const MAX_PAUSE_MS = 65000;

const TIME_SEQUENCE = [
  'Realizado há 1 hora',
  'Realizado há 30 minutos',
  'Realizado há 5 minutos',
  'Realizada agora',
] as const;

const GOIANIA_ITEMS = RECENT_QUOTE_NOTIFICATIONS.filter(
  (item) => item.originCity === 'Goiânia'
);
const OTHER_ORIGIN_ITEMS = RECENT_QUOTE_NOTIFICATIONS.filter(
  (item) => item.originCity !== 'Goiânia'
);

function pickNextNotification(
  previousItem: RecentQuoteNotification | null
): RecentQuoteNotification {
  const previousWasNonGoiania =
    previousItem !== null && previousItem.originCity !== 'Goiânia';

  // Mantém Goiânia como origem principal (~75% das exibições) e evita duas origens externas seguidas
  const shouldUseOtherOrigin =
    OTHER_ORIGIN_ITEMS.length > 0 &&
    previousItem !== null &&
    !previousWasNonGoiania &&
    Math.random() < 0.28;

  const pool =
    shouldUseOtherOrigin || GOIANIA_ITEMS.length === 0
      ? OTHER_ORIGIN_ITEMS
      : GOIANIA_ITEMS;

  const candidates =
    pool.length > 1 && previousItem
      ? pool.filter((item) => item.id !== previousItem.id)
      : pool;

  const chosenIndex = Math.floor(Math.random() * candidates.length);
  return candidates[chosenIndex] ?? RECENT_QUOTE_NOTIFICATIONS[0];
}

export function RecentQuoteToast({ onSelectDestination }: RecentQuoteToastProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [currentItem, setCurrentItem] = useState<{
    notification: RecentQuoteNotification;
    timeLabel: string;
  } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isQuoteFormActive, setIsQuoteFormActive] = useState(false);
  const lastItemRef = useRef<RecentQuoteNotification | null>(null);
  const timeStepRef = useRef<number>(0);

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
    if (dismissed || RECENT_QUOTE_NOTIFICATIONS.length === 0) return;

    let showTimer: number | undefined;
    let hideTimer: number | undefined;
    let cancelled = false;

    const scheduleNext = (delayMs: number) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;

        const nextNotification = pickNextNotification(lastItemRef.current);
        lastItemRef.current = nextNotification;

        const timeLabel =
          TIME_SEQUENCE[timeStepRef.current % TIME_SEQUENCE.length];
        timeStepRef.current = (timeStepRef.current + 1) % TIME_SEQUENCE.length;

        setCurrentItem({
          notification: nextNotification,
          timeLabel,
        });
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
  }, [dismissed]);

  if (dismissed || !currentItem || isQuoteFormActive) {
    return null;
  }

  const { notification, timeLabel } = currentItem;

  return (
    <aside
      aria-live="polite"
      aria-label="Movimentação recente de cotações"
      className={`fixed bottom-[4.75rem] left-3 right-3 sm:right-auto md:bottom-6 md:left-6 z-30 max-w-[342px] pointer-events-none ${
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
              destination: notification.destination,
              origin: 'recent_quote_toast',
            });
            onSelectDestination(
              notification.destination,
              notification.defaultService
            );
          }}
          className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052858] rounded-md"
        >
          <p className="text-xs font-medium text-[#052858] leading-snug group-hover:text-[#9E4F00] transition-colors">
            {notification.message}
          </p>
          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
            <span>{timeLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#9E4F00] group-hover:underline">
              Cotar {notification.destination}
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
