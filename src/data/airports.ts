export interface AirportOption {
  iata: string;
  name: string;
  city: string;
  region: string;
}

export const AIRPORT_SUGGESTIONS: AirportOption[] = [
  { iata: 'GYN', name: 'Santa Genoveva', city: 'Goiânia', region: 'GO · Brasil' },
  { iata: 'BSB', name: 'Presidente Juscelino Kubitschek', city: 'Brasília', region: 'DF · Brasil' },
  { iata: 'GRU', name: 'Guarulhos', city: 'São Paulo', region: 'SP · Brasil' },
  { iata: 'CGH', name: 'Congonhas', city: 'São Paulo', region: 'SP · Brasil' },
  { iata: 'VCP', name: 'Viracopos', city: 'Campinas', region: 'SP · Brasil' },
  { iata: 'GIG', name: 'Galeão', city: 'Rio de Janeiro', region: 'RJ · Brasil' },
  { iata: 'SDU', name: 'Santos Dumont', city: 'Rio de Janeiro', region: 'RJ · Brasil' },
  { iata: 'CNF', name: 'Confins', city: 'Belo Horizonte', region: 'MG · Brasil' },
  { iata: 'MCZ', name: 'Zumbi dos Palmares', city: 'Maceió', region: 'AL · Brasil' },
  { iata: 'REC', name: 'Guararapes · Porto de Galinhas', city: 'Recife', region: 'PE · Brasil' },
  { iata: 'NAT', name: 'São Gonçalo do Amarante', city: 'Natal', region: 'RN · Brasil' },
  { iata: 'FOR', name: 'Pinto Martins', city: 'Fortaleza', region: 'CE · Brasil' },
  { iata: 'BPS', name: 'Porto Seguro', city: 'Porto Seguro', region: 'BA · Brasil' },
  { iata: 'SSA', name: 'Deputado Luís Eduardo Magalhães', city: 'Salvador', region: 'BA · Brasil' },
  { iata: 'JPA', name: 'Presidente Castro Pinto', city: 'João Pessoa', region: 'PB · Brasil' },
  { iata: 'SLZ', name: 'Marechal Cunha Machado', city: 'São Luís · Lençóis', region: 'MA · Brasil' },
  { iata: 'FEN', name: 'Fernando de Noronha', city: 'Fernando de Noronha', region: 'PE · Brasil' },
  { iata: 'FLN', name: 'Hercílio Luz', city: 'Florianópolis', region: 'SC · Brasil' },
  { iata: 'POA', name: 'Salgado Filho · Gramado', city: 'Porto Alegre', region: 'RS · Brasil' },
  { iata: 'CXJ', name: 'Hugo Cantergiani · Serra Gaúcha', city: 'Caxias do Sul', region: 'RS · Brasil' },
  { iata: 'CWB', name: 'Afonso Pena', city: 'Curitiba', region: 'PR · Brasil' },
  { iata: 'IGU', name: 'Cataratas', city: 'Foz do Iguaçu', region: 'PR · Brasil' },
  { iata: 'BEL', name: 'Val-de-Cans', city: 'Belém', region: 'PA · Brasil' },
  { iata: 'MAO', name: 'Eduardo Gomes', city: 'Manaus', region: 'AM · Brasil' },
  { iata: 'VIX', name: 'Eurico de Aguiar Salles', city: 'Vitória', region: 'ES · Brasil' },
  { iata: 'MCO', name: 'Orlando International', city: 'Orlando', region: 'EUA' },
  { iata: 'MIA', name: 'Miami International', city: 'Miami', region: 'EUA' },
  { iata: 'JFK', name: 'John F. Kennedy', city: 'Nova York', region: 'EUA' },
  { iata: 'EZE', name: 'Ezeiza', city: 'Buenos Aires', region: 'Argentina' },
  { iata: 'AEP', name: 'Aeroparque Jorge Newbery', city: 'Buenos Aires', region: 'Argentina' },
  { iata: 'SCL', name: 'Arturo Merino Benítez', city: 'Santiago', region: 'Chile' },
  { iata: 'CUN', name: 'Cancún International', city: 'Cancún', region: 'México' },
  { iata: 'LIS', name: 'Humberto Delgado', city: 'Lisboa', region: 'Portugal' },
  { iata: 'OPO', name: 'Francisco Sá Carneiro', city: 'Porto', region: 'Portugal' },
  { iata: 'MAD', name: 'Adolfo Suárez Madrid-Barajas', city: 'Madri', region: 'Espanha' },
  { iata: 'CDG', name: 'Charles de Gaulle', city: 'Paris', region: 'França' },
  { iata: 'FCO', name: 'Fiumicino', city: 'Roma', region: 'Itália' },
  { iata: 'LHR', name: 'Heathrow', city: 'Londres', region: 'Reino Unido' },
  { iata: 'MLE', name: 'Velana International', city: 'Malé · Maldivas', region: 'Maldivas' },
];

export function formatAirportLabel(opt: AirportOption): string {
  return `${opt.iata} – ${opt.city} (${opt.name})`;
}

export function searchAirports(query: string): AirportOption[] {
  const clean = query
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (!clean || clean.length < 2) return [];

  return AIRPORT_SUGGESTIONS.filter((item) => {
    const haystack = `${item.iata} ${item.city} ${item.name} ${item.region}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return haystack.includes(clean);
  }).slice(0, 7);
}
