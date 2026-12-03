/**
 * Dicionário IATA -> cidade, usado só para transformar o código do aeroporto vindo da base
 * em texto amigável. Se o código não estiver aqui, o registro NÃO é exibido (nunca chutamos).
 */
export interface AirportInfo {
  city: string;
  domestic: boolean;
}

const br = (city: string): AirportInfo => ({ city, domestic: true });
const intl = (city: string): AirportInfo => ({ city, domestic: false });

export const AIRPORTS: Record<string, AirportInfo> = {
  // Brasil
  GYN: br('Goiânia'),
  BSB: br('Brasília'),
  GRU: br('São Paulo'),
  CGH: br('São Paulo'),
  VCP: br('Campinas'),
  GIG: br('Rio de Janeiro'),
  SDU: br('Rio de Janeiro'),
  CNF: br('Belo Horizonte'),
  PLU: br('Belo Horizonte'),
  SSA: br('Salvador'),
  REC: br('Recife'),
  FOR: br('Fortaleza'),
  MCZ: br('Maceió'),
  NAT: br('Natal'),
  BPS: br('Porto Seguro'),
  FLN: br('Florianópolis'),
  NVT: br('Navegantes'),
  POA: br('Porto Alegre'),
  CWB: br('Curitiba'),
  BEL: br('Belém'),
  MAO: br('Manaus'),
  SLZ: br('São Luís'),
  THE: br('Teresina'),
  AJU: br('Aracaju'),
  JPA: br('João Pessoa'),
  VIX: br('Vitória'),
  CGB: br('Cuiabá'),
  CGR: br('Campo Grande'),
  IGU: br('Foz do Iguaçu'),
  LDB: br('Londrina'),
  MGF: br('Maringá'),
  UDI: br('Uberlândia'),
  RAO: br('Ribeirão Preto'),
  PMW: br('Palmas'),
  BVB: br('Boa Vista'),
  MCP: br('Macapá'),
  PVH: br('Porto Velho'),
  RBR: br('Rio Branco'),
  JDO: br('Juazeiro do Norte'),
  IOS: br('Ilhéus'),
  FEN: br('Fernando de Noronha'),
  CPV: br('Campina Grande'),
  IMP: br('Imperatriz'),
  MOC: br('Montes Claros'),
  JJD: br('Jericoacoara'),
  // Internacional
  LIS: intl('Lisboa'),
  OPO: intl('Porto'),
  MAD: intl('Madri'),
  BCN: intl('Barcelona'),
  CDG: intl('Paris'),
  ORY: intl('Paris'),
  FCO: intl('Roma'),
  MXP: intl('Milão'),
  LHR: intl('Londres'),
  LGW: intl('Londres'),
  AMS: intl('Amsterdã'),
  FRA: intl('Frankfurt'),
  MUC: intl('Munique'),
  ZRH: intl('Zurique'),
  MIA: intl('Miami'),
  MCO: intl('Orlando'),
  JFK: intl('Nova York'),
  EWR: intl('Nova York'),
  LAX: intl('Los Angeles'),
  ATL: intl('Atlanta'),
  EZE: intl('Buenos Aires'),
  AEP: intl('Buenos Aires'),
  SCL: intl('Santiago'),
  MVD: intl('Montevidéu'),
  ASU: intl('Assunção'),
  LIM: intl('Lima'),
  BOG: intl('Bogotá'),
  CUN: intl('Cancún'),
  PUJ: intl('Punta Cana'),
  PTY: intl('Cidade do Panamá'),
  DXB: intl('Dubai'),
  IST: intl('Istambul'),
};

export type ActivityKind = 'cotacao' | 'venda';

export interface ActivityEvent {
  id: string;
  kind: ActivityKind;
  originCity: string;
  destinationCity: string;
  /** true quando origem e destino são no Brasil (define o serviço pré-selecionado no formulário) */
  domestic: boolean;
}

export interface PublicActivityRow {
  tipo: string;
  origem_iata: string | null;
  destino_iata: string | null;
}

/** Converte as linhas da base em eventos exibíveis. Linhas incompletas ou desconhecidas são descartadas. */
export function buildActivityEvents(rows: PublicActivityRow[]): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  rows.forEach((row, index) => {
    if (row.tipo !== 'cotacao' && row.tipo !== 'venda') return;
    const origin = row.origem_iata ? AIRPORTS[row.origem_iata.toUpperCase()] : undefined;
    const destination = row.destino_iata ? AIRPORTS[row.destino_iata.toUpperCase()] : undefined;
    if (!origin || !destination) return;
    if (origin.city === destination.city) return;
    events.push({
      id: `${row.tipo}-${row.origem_iata}-${row.destino_iata}-${index}`,
      kind: row.tipo,
      originCity: origin.city,
      destinationCity: destination.city,
      domestic: origin.domestic && destination.domestic,
    });
  });
  return events;
}
