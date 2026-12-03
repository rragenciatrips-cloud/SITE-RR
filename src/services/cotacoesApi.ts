export interface CotacaoInsertPayload {
  id: number;
  criado_em: number;
  status: 'aguardando';
  origem_formulario: true;
  cliente: {
    nome: string;
    wa: string;
    obs: string;
  };
  voo: {
    origem: string;
    destino: string;
    cia: string;
    dataIda: string;
    horaIda: string;
    dataVolta: string;
    horaVolta: string;
    conn: boolean;
    connIdaAerp: string;
    connIdaTempo: string;
    connVoltaAerp: string;
    connVoltaTempo: string;
  };
  passageiros: {
    adultos: number;
    criancas: number;
    bebes: number;
    idadesCriancas: number[];
  };
  calculo: {
    milhas: number;
    milheiro: number;
    taxa: number;
  };
  extras: unknown[];
  lucro: {
    tipo: 'pct';
    pct: number;
    fix: number;
  };
  pagamento: {
    avista: number;
    parcelVal: number;
    parcelas: string;
    cond: string;
  };
  final: number;
  lucro_val: number;
  msg: string;
}

export interface CotacaoSubmitResult {
  ok: boolean;
  errorMessage?: string;
}

const DEFAULT_SUPABASE_URL = 'https://bvrgmyrrevkzatfetzoh.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_E-BhORD-XsHsuSEYjFuXpw_Avq5Fv7Q';

export function getSupabaseConfig() {
  const envUrl = import.meta.env?.VITE_SUPABASE_URL?.trim();
  const envKey = import.meta.env?.VITE_SUPABASE_ANON_KEY?.trim();

  return {
    url: (envUrl || DEFAULT_SUPABASE_URL).replace(/\/+$/, ''),
    key: envKey || DEFAULT_SUPABASE_KEY,
  };
}

export async function submitCotacaoToSystem(
  payload: CotacaoInsertPayload
): Promise<CotacaoSubmitResult> {
  const { url, key } = getSupabaseConfig();

  try {
    const response = await fetch(`${url}/rest/v1/cotacoes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const errBody = await response.json();
        if (errBody?.message) detail = errBody.message;
      } catch {
        // Ignora parse caso o corpo venha vazio
      }
      return { ok: false, errorMessage: detail };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error ? err.message : 'Falha de conexão ao registrar cotação.',
    };
  }
}
