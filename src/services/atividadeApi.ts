import type { PublicActivityRow } from '../data/atividade';
import { getSupabaseConfig } from './cotacoesApi';

/**
 * Lê a "visão" pública `atividade_publica` do Supabase.
 * Essa visão expõe SÓ: tipo (cotacao/venda), IATA de origem e IATA de destino.
 * Nenhum nome, telefone, valor ou data. Veja supabase/atividade_publica.sql.
 *
 * Em qualquer falha (visão inexistente, rede, resposta estranha) devolve lista vazia:
 * o site simplesmente não mostra o aviso. Nunca inventa conteúdo.
 */
export async function fetchPublicActivity(): Promise<PublicActivityRow[]> {
  const { url, key } = getSupabaseConfig();
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(
      `${url}/rest/v1/atividade_publica?select=tipo,origem_iata,destino_iata&limit=80`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: controller.signal,
      }
    );
    if (!response.ok) return [];
    const data: unknown = await response.json();
    if (!Array.isArray(data)) return [];
    return data.filter(
      (row): row is PublicActivityRow =>
        typeof row === 'object' &&
        row !== null &&
        typeof (row as PublicActivityRow).tipo === 'string'
    );
  } catch {
    return [];
  } finally {
    window.clearTimeout(timeout);
  }
}
