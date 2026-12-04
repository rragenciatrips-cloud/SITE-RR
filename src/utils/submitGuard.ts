/**
 * Limite de envios do formulário no navegador (anti-spam leve).
 * A proteção real fica no banco (veja supabase/limite_envios.sql); aqui só evitamos
 * cliques repetidos e abusos simples. Falhas de localStorage nunca bloqueiam o envio.
 */
const STORAGE_KEY = 'rr_quote_submits';
const WINDOW_MS = 60 * 60 * 1000; // 1 hora
const MAX_PER_WINDOW = 3;
const MIN_GAP_MS = 30 * 1000; // 30 s entre envios

function readTimestamps(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed.filter((t): t is number => typeof t === 'number' && now - t < WINDOW_MS);
  } catch {
    return [];
  }
}

export function checkSubmitAllowed(): { ok: true } | { ok: false; message: string } {
  const stamps = readTimestamps();
  const now = Date.now();
  const last = stamps.length ? Math.max(...stamps) : 0;
  if (last && now - last < MIN_GAP_MS) {
    return {
      ok: false,
      message: 'Sua solicitação acabou de ser enviada. Aguarde alguns segundos antes de enviar outra.',
    };
  }
  if (stamps.length >= MAX_PER_WINDOW) {
    return {
      ok: false,
      message:
        'Você já enviou algumas solicitações nesta hora. Para falar com a equipe agora, use o WhatsApp.',
    };
  }
  return { ok: true };
}

export function registerSubmit(): void {
  try {
    const stamps = readTimestamps();
    stamps.push(Date.now());
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamps));
  } catch {
    // sem localStorage: segue sem limite no navegador
  }
}

export const OPEN_LEGAL_EVENT = 'rr:open-legal';
export function openLegalDoc(doc: 'privacidade' | 'termos' | 'comerciais'): void {
  window.dispatchEvent(new CustomEvent(OPEN_LEGAL_EVENT, { detail: doc }));
}
