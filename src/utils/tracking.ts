export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export type TrackingEventName =
  | 'whatsapp_click'
  | 'form_start'
  | 'form_field_progress'
  | 'quote_submitted'
  | 'destination_click'
  | 'service_click'
  | 'benefit_click'
  | 'cta_click';

const UTM_STORAGE_KEY = 'rr_viagem_utm_params';
const UTM_KEYS: Array<keyof UtmParams> = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

const GTM_ID_REGEX = /^GTM-[A-Z0-9]{4,14}$/;
const GA4_ID_REGEX = /^G-[A-Z0-9]{6,16}$/;
const META_PIXEL_REGEX = /^\d{8,20}$/;

function sanitizeTrackingValue(raw: string): string {
  return raw
    .replace(/[<>"'`\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, 100);
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Captura parâmetros UTM da URL na chegada, sanitiza valores e preserva
 * na sessão para atribuição de origem sem enviar dados pessoais (LGPD).
 */
export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const searchParams = new URLSearchParams(window.location.search);
  const captured: UtmParams = {};
  let hasNew = false;

  for (const key of UTM_KEYS) {
    const raw = searchParams.get(key);
    if (raw) {
      const clean = sanitizeTrackingValue(raw);
      if (clean) {
        captured[key] = clean;
        hasNew = true;
      }
    }
  }

  try {
    if (hasNew) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored) as UtmParams;
    const sanitizedStored: UtmParams = {};
    for (const key of UTM_KEYS) {
      if (typeof parsed[key] === 'string' && parsed[key]) {
        sanitizedStored[key] = sanitizeTrackingValue(parsed[key]!);
      }
    }
    return sanitizedStored;
  } catch {
    return captured;
  }
}

export function getUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored) as UtmParams;
    const sanitized: UtmParams = {};
    for (const key of UTM_KEYS) {
      if (typeof parsed[key] === 'string' && parsed[key]) {
        sanitized[key] = sanitizeTrackingValue(parsed[key]!);
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

/**
 * Inicializa integrações opcionais de GTM, GA4 e Meta Pixel somente quando
 * os respectivos IDs reais em formato válido forem configurados via env.
 */
export function initAnalyticsIntegrations(): void {
  if (typeof window === 'undefined') return;

  captureUtmParams();

  const gtmId = (import.meta.env.VITE_GTM_ID as string | undefined)?.trim();
  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim();
  const pixelId = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim();

  window.dataLayer = window.dataLayer || [];

  if (gtmId && GTM_ID_REGEX.test(gtmId) && !document.querySelector(`script[data-rr-gtm="${gtmId}"]`)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    s.setAttribute('data-rr-gtm', gtmId);
    document.head.appendChild(s);
  }

  if (ga4Id && GA4_ID_REGEX.test(ga4Id) && !document.querySelector(`script[data-rr-ga4="${ga4Id}"]`)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    s.setAttribute('data-rr-ga4', ga4Id);
    document.head.appendChild(s);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { anonymize_ip: true });
  }

  if (pixelId && META_PIXEL_REGEX.test(pixelId) && typeof window.fbq !== 'function') {
    const n = function (...args: unknown[]) {
      (n as unknown as { queue: unknown[] }).queue.push(args);
    } as unknown as {
      (...args: unknown[]): void;
      queue: unknown[];
      loaded: boolean;
      version: string;
    };
    n.queue = [];
    n.loaded = true;
    n.version = '2.0';
    window.fbq = n;

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    s.setAttribute('data-rr-pixel', pixelId);
    document.head.appendChild(s);

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }
}

/**
 * Registra eventos de funil comercial em dataLayer / GA4 / Meta Pixel.
 * Regra LGPD: nunca envia nomes, telefones ou observações pessoais para ferramentas de mídia.
 * Diferencia claramente:
 * - whatsapp_click: clique simples no botão/link de WhatsApp
 * - quote_submitted: solicitação estruturada enviada pelo formulário
 * - (venda concluída deve ser enviada apenas pelo CRM/servidor após fechamento confirmado)
 */
export function trackEvent(
  eventName: TrackingEventName,
  metadata: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  const utms = getUtmParams();
  const payload = {
    event: eventName,
    ...metadata,
    ...utms,
    timestamp: new Date().toISOString(),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, { ...metadata, ...utms });
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'quote_submitted') {
      window.fbq('track', 'Lead', {
        content_name: String(metadata.service || 'Cotacao Landing Page'),
        content_category: String(metadata.stage || 'qualificacao'),
      });
    } else if (eventName === 'whatsapp_click') {
      window.fbq('track', 'Contact', {
        content_name: String(metadata.origin || 'whatsapp_button'),
      });
    } else {
      window.fbq('trackCustom', eventName, metadata);
    }
  }
}
