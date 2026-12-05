export interface HeroSlide {
  id: string;
  destination: string;
  location: string;
  image: string;
  alt: string;
  caption: string;
}

export interface BonusItem {
  id: string;
  title: string;
  description: string;
  approved: boolean;
  highlight?: boolean;
}

export interface ExclusiveBonusItem {
  id: string;
  numberLabel: string;
  specialTag?: string;
  title: string;
  subtitle?: string;
  description: string;
  mainBenefit: string;
  format: string;
  features?: string[];
  imageUrl: string;
  imageAlt: string;
  referencePriceBrl: number;
  clientPriceBrl: number;
  available: boolean;
  availabilityLabel?: string;
  isFeaturedApp?: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  image?: string;
  imageAlt?: string;
  category:
    | 'Aéreo'
    | 'Hospedagem & Pacotes'
    | 'Experiências & Mobilidade'
    | 'Consultoria & Proteção';
}

export interface DestinationHighlight {
  id: string;
  name: string;
  region: string;
  scope: 'Nacional' | 'Internacional';
  tagline: string;
  image: string;
  alt: string;
  defaultService: string;
}

export interface SavingsEvidenceImage {
  id: string;
  label: string;
  summary: string;
  src: string;
  alt: string;
}

export interface SavingsCase {
  id: string;
  airlineName?: string;
  origin: string;
  destination: string;
  travelConditions: string;
  airlineSummary?: string;
  referenceLabel?: string;
  referenceFare: string;
  referenceBreakdown?: string;
  rrLabel?: string;
  rrFare: string;
  rrBreakdown?: string;
  savingsAmountBrl: string;
  savingsPercent: string;
  searchDate: string;
  insightNote?: string;
  /** Nota de transparência sobre como a simulação foi feita (ex.: categoria da conta usada). */
  transparencyNote?: string;
  applicableBenefits: string[];
  evidenceLabel?: string;
  evidenceUrl?: string;
  evidenceImages?: SavingsEvidenceImage[];
}

export interface GalleryPhoto {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
  customerName: string;
}

export interface RealTestimonial {
  id: string;
  author: string;
  stars: number;
  timeframe: string;
  origin: string;
  highlightLabel: string;
  quote: string;
  screenshotUrl: string;
  avatarUrl?: string;
  avatarAlt?: string;
  photoUrl?: string;
  photoAlt?: string;
  photoCaption?: string;
  photoPosition?: 'top' | 'center';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'RR Agência de Viagem',
  shortName: 'RR',
  logoUrl: '/assets/aistudio/RR_55acf6fc.png',
  whatsappNumber: '5562984017847',
  whatsappUrl: 'https://wa.me/5562984017847',
  instagramUrl: 'https://www.instagram.com/RRTRIPSS',
  instagramHandle: '@RRTRIPSS',
  googleBusinessUrl: 'https://maps.app.goo.gl/AMEr1zTfNj7tpm9G8',
  cadasturUrl: 'https://cadastur.turismo.gov.br/',
  officialDocs: {
    cadasturPdfUrl: '/assets/aistudio/CERTIFICADO_CADASTUR_9a969185.pdf',
    cnpjPdfUrl: '/assets/aistudio/cnpj_c0bdf8af.pdf',
  },
  founderPhotos: {
    couple: '/assets/images/founders_couple.webp',
    vinicius: '/assets/images/founder_vinicius.webp',
    nara: '/assets/images/founder_nara.webp',
  },
  foundersVideo: {
    enabled: false,
    videoUrl: '',
    posterUrl: '/assets/images/founders_couple.webp',
    durationLabel: 'Apresentação em vídeo (30 a 60 segundos)',
  },
  finalCtaBackdrop: '/assets/images/final_cta_travel_horizon_1796030225882.webp',
  abTesting: {
    defaultFormVariant: 'short' as 'qualified' | 'short',
  },
  company: {
    tradeName: 'RR Agência de Viagem',
    legalName: '59.056.686 NARA SOARES ROCHA',
    cnpj: '59.056.686/0001-85',
    openingDate: '23/01/2025',
    status: 'ATIVA',
    email: 'rragenciatripss@gmail.com',
    mainActivity: '79.11-2-00 · Agências de viagens',
    cadasturCategory: 'Agência de Turismo',
    cadasturPeriod: '24/01/2025 a 24/01/2027',
    cadasturValidity: '24/01/2027',
    address:
      'Rua Joséfina Veiga Jubé, Quadra 10, Lote 17/19(E), Casa 01, Parque Industrial Santo Antônio, Aparecida de Goiânia – GO, CEP 74983-360',
    businessHours: 'Segunda a sexta-feira, das 9h às 18h',
    paymentMethods: [
      'PIX',
      'Cartão de crédito',
      'Cartão de débito',
      'Link de pagamento online',
    ],
  },
  publicationFlags: {
    hasOfficialLogoFile: true,
    hasOfficialFounderPhotos: true,
    hasVerifiedTestimonials: true,
    showPromotionalBenefitsBanner: true,
    showAllBenefitsIncludedBadge: true,
    showRegistryDetails: true,
  },
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'lencois-maranhenses',
    destination: 'Lençóis Maranhenses',
    location: 'Maranhão · Brasil',
    image: '/assets/images/hero_lencois_maranhenses_1795831271131.webp',
    alt: 'Dunas brancas e lagoas cristalinas azul-turquesa nos Lençóis Maranhenses ao pôr do sol',
    caption: 'Roteiros nacionais planejados com tranquilidade',
  },
  {
    id: 'fernando-de-noronha',
    destination: 'Fernando de Noronha',
    location: 'Pernambuco · Brasil',
    image: '/assets/images/hero_fernando_noronha_1795831271878.webp',
    alt: 'Vista panorâmica da Baía do Sancho e Morro Dois Irmãos com águas esmeralda em Fernando de Noronha',
    caption: 'Destinos paradisíacos com atendimento próximo',
  },
  {
    id: 'maldivas',
    destination: 'Ilhas Maldivas',
    location: 'Oceano Índico · Internacional',
    image: '/assets/images/hero_maldivas_1795831272320.webp',
    alt: 'Bangalôs sobre águas cristalinas turquesa nas Ilhas Maldivas sob luz natural da manhã',
    caption: 'Viagens internacionais sob medida para você',
  },
  {
    id: 'brasilia',
    destination: 'Brasília',
    location: 'Distrito Federal · Brasil',
    image: '/assets/images/hero_brasilia_1796122491391.webp',
    alt: 'Catedral Metropolitana e Esplanada dos Ministérios em Brasília refletidos no espelho d’água ao entardecer',
    caption: 'Conexões estratégicas e roteiros nacionais com agilidade',
  },
  {
    id: 'fortaleza',
    destination: 'Fortaleza',
    location: 'Ceará · Brasil',
    image: '/assets/images/hero_fortaleza_1796122491963.webp',
    alt: 'Orla ensolarada de Fortaleza com mar azul-turquesa, faixa de areia dourada e coqueiros na Avenida Beira-Mar',
    caption: 'Sol, praia e pacotes planejados no Nordeste brasileiro',
  },
  {
    id: 'salvador',
    destination: 'Salvador',
    location: 'Bahia · Brasil',
    image: '/assets/images/hero_salvador_1796122493360.webp',
    alt: 'Vista panorâmica de Salvador com o Elevador Lacerda, casario histórico do Pelourinho e a Baía de Todos-os-Santos ao pôr do sol',
    caption: 'Cultura, história e litoral baiano com suporte completo',
  },
];

export const FEATURED_DESTINATIONS: DestinationHighlight[] = [
  {
    id: 'maceio',
    name: 'Maceió',
    region: 'Alagoas · Brasil',
    scope: 'Nacional',
    tagline: 'Piscinas naturais, orla ensolarada e ótimo custo-benefício para casais e famílias.',
    image: '/assets/images/destino_maceio_1796030224308.webp',
    alt: 'Orla de Maceió com mar azul-turquesa, piscinas naturais de corais e coqueiral ensolarado',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'porto-de-galinhas',
    name: 'Porto de Galinhas',
    region: 'Pernambuco · Brasil',
    scope: 'Nacional',
    tagline: 'Águas mornas e transparentes com passeios de jangada e opções completas de resort.',
    image: '/assets/images/destino_porto_galinhas_1796030224081.webp',
    alt: 'Jangadas coloridas em águas cristalinas de Porto de Galinhas cercadas por coqueiros',
    defaultService: 'Pacotes completos',
  },
  {
    id: 'buenos-aires',
    name: 'Buenos Aires',
    region: 'Argentina · América do Sul',
    scope: 'Internacional',
    tagline: 'Gastronomia, arquitetura histórica e roteiros culturais ideais para viagens curtas.',
    image: '/assets/images/destino_buenos_aires_1796030225591.webp',
    alt: 'Avenida histórica de Buenos Aires com jacarandás floridos e cafés ao ar livre no fim de tarde',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'orlando',
    name: 'Orlando',
    region: 'Estados Unidos · América do Norte',
    scope: 'Internacional',
    tagline: 'Parques, compras e logística planejada para aproveitar cada dia sem correria.',
    image: '/assets/images/destino_orlando_1796030225920.webp',
    alt: 'Calçadão à beira do lago em Orlando ao entardecer com palmeiras e família caminhando',
    defaultService: 'Passagens aéreas internacionais',
  },
];

/**
 * Casos reais de economia comparativa da pesquisa inteligente RR.
 */
export const SAVINGS_CASES: SavingsCase[] = [
  {
    id: 'gyn-mcz-azul-2027',
    airlineName: 'Azul',
    origin: 'Goiânia (GYN)',
    destination: 'Maceió (MCZ)',
    travelConditions: '23/02/2027 a 25/02/2027 · 1 adulto · Ida e volta',
    airlineSummary: 'Azul Linhas Aéreas · Voos diretos 2524 (ida) e 2525 (volta)',
    referenceLabel: 'Tarifa direta na companhia aérea (Reais)',
    referenceFare: 'R$ 2.855,80',
    referenceBreakdown: 'Ida R$ 1.309,26 + Volta R$ 1.546,54 no site da companhia',
    rrLabel: 'Valor final com a RR (Milhas + taxas incluídas)',
    rrFare: 'R$ 888,90',
    rrBreakdown:
      '36.000 milhas + taxas de embarque, emissão e assessoria RR já incluídas',
    savingsAmountBrl: 'R$ 1.966,90',
    savingsPercent: '68,9%',
    searchDate: '01/12/2026',
    insightNote:
      'Normalmente, comprar direto na companhia aérea sai mais barato do que em agências comuns, que apenas revendem a tarifa com margem. Com pesquisa estratégica em milhas, os mesmos voos diretos chegam a custar menos de um terço do valor final.',
    transparencyNote:
      'Transparência: esta simulação foi feita em uma conta categoria Safira do programa de fidelidade. Para clientes de outras categorias, ou sem categoria, a diferença de valor tende a ser pequena e o resultado fica bem próximo deste.',
    applicableBenefits: [
      'Roteiro personalizado para os dias em Maceió',
      'Auxílio no check-in e envio do cartão de embarque no WhatsApp',
      'Monitoramento da reserva e acompanhamento pós-compra',
    ],
    evidenceImages: [
      {
        id: 'reais',
        label: '1. Tarifa em reais na companhia aérea',
        summary:
          'Mesmo trecho e horários: R$ 2.855,80 (R$ 1.309,26 ida + R$ 1.546,54 volta)',
        src: '/assets/aistudio/passagem_02_adc3e444.png',
        alt: 'Captura real da busca na Azul entre Goiânia e Maceió de 23/02/2027 a 25/02/2027 em reais totalizando R$ 2.855,80',
      },
      {
        id: 'milhas',
        label: '2. Mesmo voo com pesquisa em milhas',
        summary:
          'Resgate de 36.000 pontos + taxas de embarque, emissão e assessoria RR = R$ 888,90 (valor final)',
        src: '/assets/aistudio/passagem_01_33edd2a8.png',
        alt: 'Captura real da busca na Azul entre Goiânia e Maceió nos mesmos voos diretos 2524 e 2525 por 36.000 pontos mais taxas',
      },
    ],
  },
  {
    id: 'bsb-ssa-latam',
    airlineName: 'LATAM',
    origin: 'Brasília (BSB)',
    destination: 'Salvador (SSA)',
    travelConditions: '06/04 a 13/04 · 1 passageiro · Ida e volta · Tarifa Light',
    airlineSummary: 'LATAM Airlines Brasil · Voos diretos (08:40 ida / 11:20 volta)',
    referenceLabel: 'Tarifa direta na companhia aérea (Reais)',
    referenceFare: 'R$ 736,36',
    referenceBreakdown: 'Voos R$ 646,19 + Taxas e impostos R$ 90,17 (ida R$ 354,45 + volta R$ 381,91)',
    rrLabel: 'Valor final com a RR (Milhas + taxas incluídas)',
    rrFare: 'R$ 600,00',
    rrBreakdown:
      '16.376 milhas + taxas de embarque, emissão e assessoria RR já incluídas',
    savingsAmountBrl: 'R$ 136,36',
    savingsPercent: '18,5%',
    searchDate: '01/12/2026',
    insightNote:
      'Mesmo em rotas nacionais com tarifas já competitivas na companhia aérea, cruzar a emissão em milhas com as taxas corretas gera economia real por passageiro — mantendo os mesmos voos diretos e horários escolhidos.',
    applicableBenefits: [
      'Roteiro personalizado para aproveitar Salvador',
      'Auxílio no check-in e envio do cartão de embarque no WhatsApp',
      'Monitoramento da reserva e acompanhamento pós-compra',
    ],
    evidenceImages: [
      {
        id: 'latam-reais',
        label: '1. Tarifa em reais na companhia aérea',
        summary:
          'Mesmo trecho e voos diretos: R$ 736,36 por passageiro (R$ 354,45 ida + R$ 381,91 volta)',
        src: '/assets/aistudio/image_e9e679bf.png',
        alt: 'Captura real da busca na LATAM entre Brasília e Salvador em reais de 06/04 a 13/04 totalizando BRL 736,36',
      },
      {
        id: 'latam-milhas',
        label: '2. Mesmo voo com pesquisa em milhas',
        summary:
          '16.376 milhas (8.219 ida + 8.157 volta) + taxas e assessoria RR = R$ 600,00 (valor final)',
        src: '/assets/aistudio/image_5ccfaa3a.png',
        alt: 'Captura real da busca na LATAM entre Brasília e Salvador em milhas totalizando 16.376 milhas mais taxas nos mesmos voos diretos',
      },
    ],
  },
  {
    id: 'bsb-for-gol-smiles',
    airlineName: 'GOL / Smiles',
    origin: 'Brasília (BSB)',
    destination: 'Fortaleza (FOR)',
    travelConditions: '07/03 a 14/03 · 1 passageiro · Ida e volta · Econômica',
    airlineSummary: 'GOL Linhas Aéreas · Voos diretos (21:05 ida / 04:55 volta)',
    referenceLabel: 'Tarifa direta na GOL (vs. agências até R$ 908)',
    referenceFare: 'R$ 811,00',
    referenceBreakdown:
      'Direto na GOL: R$ 811,00 · Outras agências no mercado: R$ 782,00 a R$ 908,00',
    rrLabel: 'Valor final com a RR (Smiles + taxas incluídas)',
    rrFare: 'R$ 763,00',
    rrBreakdown:
      '38.600 milhas Smiles (19.300 ida + 19.300 volta) + taxas e assessoria RR incluídas',
    savingsAmountBrl: 'R$ 48,00',
    savingsPercent: '5,9%',
    searchDate: '01/12/2026',
    insightNote:
      'Enquanto grandes agências online chegam a cobrar até R$ 908,00 pelo mesmo voo e a própria GOL vende por R$ 811,00, na RR emitimos com milhas Smiles por R$ 763,00 — mais barato até que comprar direto na companhia aérea.',
    applicableBenefits: [
      'Roteiro personalizado para aproveitar Fortaleza',
      'Auxílio no check-in e envio do cartão de embarque no WhatsApp',
      'Monitoramento da reserva e acompanhamento pós-compra',
    ],
    evidenceImages: [
      {
        id: 'gol-cia',
        label: '1. Tarifa direta na GOL (R$ 811)',
        summary: 'Mesmo voo direto BSB ⇄ FOR direto com a companhia aérea: R$ 811,00',
        src: '/assets/aistudio/image_6506ecf3.png',
        alt: 'Captura real do Google Voos mostrando a passagem direta GOL entre Brasília e Fortaleza de 07/03 a 14/03 por R$ 811',
      },
      {
        id: 'gol-concorrencia',
        label: '2. Agências no mercado (até R$ 908)',
        summary:
          'Outras agências online no mesmo voo, entre R$ 782 e R$ 908 (consulta de 01/12/2026)',
        src: '/assets/aistudio/image_bc51b5d3.png',
        alt: 'Captura real comparando preços de outras agências online no mesmo voo entre R$ 782 e R$ 908',
      },
      {
        id: 'gol-smiles',
        label: '3. Mesmo voo via Smiles na RR (R$ 763 final)',
        summary:
          '38.600 milhas (19.300 ida + 19.300 volta) + taxas e serviço RR = R$ 763,00 (abaixo da GOL e das outras agências consultadas)',
        src: '/assets/aistudio/image_440d2836.png',
        alt: 'Captura real da busca na Smiles entre Brasília e Fortaleza de 07/03 a 14/03 por 19.300 milhas na ida e 19.300 milhas na volta',
      },
    ],
  },
];

export const CREDIBILITY_PILLARS = [
  {
    id: 'humanizado',
    title: 'Atendimento humano',
    subtitle: 'Direto com quem resolve',
  },
  {
    id: 'pesquisa',
    title: 'Pesquisa inteligente',
    subtitle: 'Tarifas oficiais e milhas',
  },
  {
    id: 'beneficios',
    title: 'Roteiro e check-in',
    subtitle: 'Benefícios após emissão',
  },
  {
    id: 'acompanhamento',
    title: 'Suporte contínuo',
    subtitle: 'Antes, embarque e viagem',
  },
  {
    id: 'transparencia',
    title: 'CNPJ e Cadastur ativos',
    subtitle: 'Registros públicos verificáveis',
  },
];

export const DIFFERENTIALS = [
  {
    number: '01',
    title: 'Mais chances de pagar menos',
    description:
      'Cruzamos tarifas de fornecedores oficiais, consolidadoras e estratégias com milhas para você comparar com clareza.',
  },
  {
    number: '02',
    title: 'Conversa direta no WhatsApp',
    description:
      'Nada de robôs: você ajusta horários, conexões e bagagem direto com especialistas reais.',
  },
  {
    number: '03',
    title: 'Tudo em um só atendimento',
    description:
      'Aéreo, hospedagem, pacote, transfer, passeios, seguro viagem e veículo integrados na mesma cotação.',
  },
  {
    number: '04',
    title: 'Pagamento claro antes de fechar',
    description:
      'PIX, cartão de crédito, débito ou link online com parcelas, taxas e regras explicadas antes da emissão.',
  },
];

export const BONUS_PROGRAM_CONFIG = {
  /**
   * Controle de ancoragem de preços individuais (valor de referência riscado -> R$ 0).
   * Valores validados pela agência em 02/12/2026 (app RR Travel Control liberado). Mude para false para ocultar.
   * O total soma só bônus com `available: true`.
   */
  showMonetaryAnchoring: true,
} as const;

export const EXCLUSIVE_BONUSES: ExclusiveBonusItem[] = [
  {
    id: 'roteiro-personalizado',
    numberLabel: 'BÔNUS 01',
    title: 'Roteiro de viagem personalizado',
    description:
      'Receba um roteiro exclusivo, organizado dia a dia, de acordo com seu destino, duração da viagem, orçamento e preferências.',
    mainBenefit: 'Aproveite melhor seu tempo e viaje com tudo planejado.',
    format: 'Material digital personalizado.',
    imageUrl: '/assets/images/bonus_01_roteiro.webp',
    imageAlt:
      'Ilustração 3D do roteiro de viagem personalizado RR em documento PDF com calendário, mapa e mala',
    referencePriceBrl: 19.99,
    clientPriceBrl: 0,
    available: true,
    availabilityLabel: 'INCLUÍDO SEM CUSTO ADICIONAL',
  },
  {
    id: 'guia-10-lugares',
    numberLabel: 'BÔNUS 02',
    title: 'Guia dos 10 lugares imperdíveis',
    description:
      'Descubra atrações, praias, experiências gastronômicas e lugares incríveis que você não pode deixar de conhecer no seu destino.',
    mainBenefit: 'Explore seu destino com mais liberdade e informação.',
    format: 'Guia digital com imagens, dicas e links de localização.',
    imageUrl: '/assets/images/bonus_02_guia.webp',
    imageAlt:
      'Ilustração 3D do guia turístico RR com livro, paisagens, câmera fotográfica e marcador de localização',
    referencePriceBrl: 19.99,
    clientPriceBrl: 0,
    available: true,
    availabilityLabel: 'INCLUÍDO SEM CUSTO ADICIONAL',
  },
  {
    id: 'checkin-vip',
    numberLabel: 'BÔNUS 03',
    title: 'Check-in VIP — Ida e volta',
    description:
      'Nós cuidamos do seu check-in e enviamos seus cartões de embarque diretamente pelo WhatsApp, tanto na ida quanto na volta, quando permitido pela companhia aérea.',
    mainBenefit: 'Você arruma as malas. Nós cuidamos do seu check-in.',
    format: 'Serviço personalizado pela equipe RR.',
    imageUrl: '/assets/images/bonus_03_checkin.webp',
    imageAlt:
      'Ilustração 3D de smartphone com cartão de embarque, avião e setas de ida e volta representando o Check-in VIP',
    referencePriceBrl: 19.99,
    clientPriceBrl: 0,
    available: true,
    availabilityLabel: 'INCLUÍDO SEM CUSTO ADICIONAL',
  },
  {
    id: 'kit-embarque',
    numberLabel: 'BÔNUS 04',
    title: 'Kit embarque sem preocupações',
    description:
      'Receba um checklist completo com orientações sobre documentação, bagagem, itens essenciais e preparação para o embarque.',
    mainBenefit: 'Viaje preparado e evite imprevistos.',
    format: 'Material digital para viagens nacionais ou internacionais.',
    imageUrl: '/assets/images/bonus_04_kit_embarque.webp',
    imageAlt:
      'Ilustração 3D da prancheta de checklist de viagem com passaporte, cartão de embarque e mala laranja RR',
    referencePriceBrl: 19.99,
    clientPriceBrl: 0,
    available: true,
    availabilityLabel: 'INCLUÍDO SEM CUSTO ADICIONAL',
  },
  {
    id: 'rr-travel-control',
    numberLabel: 'BÔNUS 05',
    specialTag: 'APLICATIVO EXCLUSIVO RR',
    title: 'RR Travel Control',
    subtitle: 'Seu controle financeiro de viagem.',
    description:
      'Planeje seu orçamento, registre despesas, acompanhe seus gastos e controle quanto ainda pode gastar durante sua viagem.',
    features: [
      'Definição de orçamento',
      'Registro de despesas',
      'Controle de gastos por categoria',
      'Acompanhamento do saldo disponível',
      'Planejamento de gastos diários',
      'Histórico financeiro',
      'Dicas de economia',
    ],
    mainBenefit: 'Controle seus gastos. Aproveite mais sua viagem.',
    format: 'Aplicativo web mobile.',
    imageUrl: '/assets/images/bonus_05_travel_control.webp',
    imageAlt:
      'Ilustração 3D de smartphone com o painel financeiro do aplicativo RR Travel Control, gráficos e moedas',
    referencePriceBrl: 97.0,
    clientPriceBrl: 0,
    available: true,
    availabilityLabel: 'INCLUÍDO SEM CUSTO ADICIONAL',
    isFeaturedApp: true,
  },
];

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: 'checkin',
    title: 'Realização ou auxílio no check-in',
    description: 'Cuidamos da abertura do check-in ou orientamos cada passo para você embarcar sem correria.',
    approved: true,
  },
  {
    id: 'boarding-pass',
    title: 'Emissão e envio do cartão de embarque',
    description: 'Receba seu cartão de embarque pronto no WhatsApp antes de seguir para o aeroporto.',
    approved: true,
  },
  {
    id: 'monitoring',
    title: 'Monitoramento periódico da reserva',
    description: 'Verificamos periodicamente a situação do seu voo para identificar alterações da companhia aérea.',
    approved: true,
  },
  {
    id: 'flight-changes',
    title: 'Assistência em alterações de voos',
    description: 'Apoio prático nas tratativas e orientações se houver mudança de horário ou remarcação.',
    approved: true,
  },
  {
    id: 'post-purchase',
    title: 'Acompanhamento pós-compra',
    description: 'Canal direto com a equipe da RR para dúvidas sobre bagagem, assentos e detalhes do embarque.',
    approved: true,
  },
  {
    id: 'legal-partner',
    title: 'Encaminhamento para parceiro jurídico em aviação',
    description: 'Em intercorrências aéreas relevantes, direcionamos você para parceiro especializado no setor.',
    approved: true,
  },
  {
    id: 'custom-itinerary',
    title: 'Roteiro personalizado de viagem',
    description:
      'Planejamento digital sob medida para os seus dias no destino, economizando tempo de pesquisa.',
    approved: true,
    highlight: true,
  },
];

export const CUSTOM_ITINERARY_HIGHLIGHTS = [
  'Programação dia a dia no ritmo da sua viagem',
  'Sugestões de atrações turísticas e passeios',
  'Indicações de restaurantes alinhados ao seu perfil',
  'Orientações práticas de deslocamento no destino',
];

export const DIGITAL_ITINERARY_DEMO = [
  {
    day: 'Dia 1',
    title: 'Chegada e orla central',
    items: [
      {
        period: 'Manhã',
        activity: 'Check-in orientado e deslocamento até a hospedagem',
        detail: 'Dica de trajeto econômico a partir do aeroporto',
      },
      {
        period: 'Tarde',
        activity: 'Caminhada leve pela orla e mirante principal',
        detail: 'Horário sugerido para melhor luz e menos movimento',
      },
      {
        period: 'Noite',
        activity: 'Sugestão gastronômica regional',
        detail: 'Curadoria alinhada ao estilo e orçamento da família',
      },
    ],
  },
  {
    day: 'Dia 2',
    title: 'Passeio principal e experiências locais',
    items: [
      {
        period: 'Manhã',
        activity: 'Passeio às piscinas naturais na maré baixa',
        detail: 'Orientação prévia sobre tábua de marés e embarque',
      },
      {
        period: 'Tarde',
        activity: 'Parada cultural e artesanato local',
        detail: 'Rota combinada para otimizar tempo de deslocamento',
      },
      {
        period: 'Noite',
        activity: 'Jantar tranquilo ou programa opcional no centro',
        detail: 'Alternativas para casais, amigos ou crianças',
      },
    ],
  },
  {
    day: 'Dia 3',
    title: 'Dia livre e retorno organizado',
    items: [
      {
        period: 'Manhã',
        activity: 'Últimas horas de praia ou compras perto do hotel',
        detail: 'Check-list prático de organização de bagagem',
      },
      {
        period: 'Tarde',
        activity: 'Check-out e traslado para o aeroporto',
        detail: 'Cartão de embarque enviado previamente no WhatsApp',
      },
      {
        period: 'Voo',
        activity: 'Monitoramento do embarque em horário comercial',
        detail: 'Suporte da equipe RR disponível se precisar de apoio',
      },
    ],
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'passagens-nacionais',
    name: 'Passagens aéreas nacionais',
    shortDesc: 'Voos diretos e conexões pelo Brasil comparando tarifas comerciais e emissões com milhas.',
    category: 'Aéreo',
  },
  {
    id: 'passagens-internacionais',
    name: 'Passagens aéreas internacionais',
    shortDesc: 'Rotas para América do Norte, Europa, Caribe e Ásia equilibrando preço, escalas e bagagem.',
    image: '/assets/images/service_air_travel_1795831272376.webp',
    imageAlt: 'Janela de aeronave comercial sobre nuvens douradas ao nascer do sol',
    category: 'Aéreo',
  },
  {
    id: 'hospedagens',
    name: 'Hospedagens',
    shortDesc: 'Hotéis, pousadas e resorts selecionados pela localização, conforto e perfil da sua família.',
    image: '/assets/images/service_resorts_packages_1795831273699.webp',
    imageAlt: 'Piscina de borda infinita em resort à beira-mar cercada por palmeiras',
    category: 'Hospedagem & Pacotes',
  },
  {
    id: 'pacotes-completos',
    name: 'Pacotes completos',
    shortDesc: 'Aéreo, hospedagem e serviços no destino coordenados em uma única proposta clara.',
    category: 'Hospedagem & Pacotes',
  },
  {
    id: 'cruzeiros',
    name: 'Cruzeiros',
    shortDesc: 'Roteiros marítimos no Brasil e exterior com orientação sobre cabines, embarque e taxas.',
    image: '/assets/images/service_cruises_experiences_1795831273607.webp',
    imageAlt: 'Navio de cruzeiro navegando por águas costeiras azul-turquesa',
    category: 'Experiências & Mobilidade',
  },
  {
    id: 'transfers',
    name: 'Transfers',
    shortDesc: 'Traslados privativos ou compartilhados entre aeroporto e hotel para chegar com tranquilidade.',
    category: 'Experiências & Mobilidade',
  },
  {
    id: 'passeios-experiencias',
    name: 'Passeios e experiências',
    shortDesc: 'Tours guiados, ingressos e vivências com fornecedores confiáveis no destino.',
    category: 'Experiências & Mobilidade',
  },
  {
    id: 'aluguel-veiculos',
    name: 'Aluguel de veículos',
    shortDesc: 'Locação de carros no Brasil e exterior com clareza sobre categorias, seguros e retirada.',
    category: 'Experiências & Mobilidade',
  },
  {
    id: 'gestao-milhas',
    name: 'Gestão e consultoria de milhas',
    shortDesc: 'Orientação estratégica para usar pontos, transferências e clubes de forma inteligente.',
    category: 'Consultoria & Proteção',
  },
  {
    id: 'seguro-viagem',
    name: 'Seguro viagem',
    shortDesc: 'Proteção médica, odontológica e de bagagem adequada às exigências de cada destino.',
    category: 'Consultoria & Proteção',
  },
];

export const CLIENT_EXPERIENCE_GALLERY: GalleryPhoto[] = [
  {
    id: 'deusivan-familia-litoral',
    imageUrl: '/assets/aistudio/deusivan_fc8632dc.jpeg',
    alt: 'Deusivan Martins Sousa sorrindo com sua família na praia durante viagem ao litoral',
    caption: 'Viagem em família ao litoral · Registro autorizado pelo cliente',
    customerName: 'Deusivan Martins Sousa e família',
  },
];

/** Nota e total de avaliações do perfil no Google. Atualize aqui quando mudar (conferido em 05/12/2026). */
export const GOOGLE_REVIEWS = { score: '5,0', totalReviews: 23 } as const;

export const REAL_TESTIMONIALS: RealTestimonial[] = [
  {
    id: 'deusivan-martins',
    author: 'Deusivan Martins Sousa',
    stars: 5,
    timeframe: '3 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Viagem em família e suporte atencioso',
    quote:
      'Fiz uma viagem para o litoral com minha família e comprei as passagens na Rocha passagens aéreas, e tive uma incrível experiência, pessoal muito atencioso um suporte muito bom, gostei muito na próxima viagem com certeza comprarei novamente, super indico',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_162721_edited_9c6e894d.png',
    photoUrl: '/assets/images/client_deusivan.webp',
    photoAlt:
      'Deusivan Martins Sousa sorrindo com sua família na praia durante viagem ao litoral',
    photoCaption: 'Registro real autorizado enviado pelo cliente em viagem ao litoral.',
    photoPosition: 'center',
  },
  {
    id: 'ana-eloiza',
    author: 'Ana Eloiza Santos',
    stars: 5,
    timeframe: '3 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Check-in antecipado e compra recorrente',
    quote:
      'Minha experiência foi muito boa, já comprei passagens com a Rocha Passagens Aéreas, 2 vezes 🤗 Super recomendo 🙌 Fizeram o check-in e me enviaram online um dia antes da viagem, poupando meu tempo! Ainda tem os benefícios de bons horários e pouco tempo de espera em vôos de escala! Eu Super indico!',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_162853_edited_5eceac05.png',
    photoUrl: '/assets/images/client_ana_eloiza.webp',
    photoAlt: 'Foto da cliente Ana Eloiza Santos',
    photoCaption: 'Cliente real que já viajou 2 vezes com acompanhamento da equipe RR.',
    photoPosition: 'top',
  },
  {
    id: 'cristiano-eduardo',
    author: 'Cristiano Eduardo',
    stars: 5,
    timeframe: '3 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Acompanhamento e cliente recorrente',
    quote:
      'Muito satisfeito com a aquisição de passagens áreas e o acompanhamento da agência Rocha.. sou cliente de Brasília e minha preferência é sempre por essa agência.. gostaria de agradecer ao Vinicius nosso parceiro.. por nos ajudar nas passagens Rumo a São Silvestre.',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_162952_edited_60db3af6.png',
    photoUrl: '/assets/images/client_cristiano.webp',
    photoAlt: 'Foto do cliente Cristiano Eduardo',
    photoCaption: 'Viajante recorrente de Brasília atendido por Vinícius Moura.',
    photoPosition: 'top',
  },
  {
    id: 'eliete-pereira',
    author: 'Eliete Pereira',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Confiança e preço competitivo',
    quote:
      'Tô passando aqui para agradecer pelo seu atendimento, Vinícius adorei o atendimento, da atenção confiança que você me transmitiu. O preço muito bom! Super indico uma empresa super de confiança levada a sério 👏 👏 👏 ✈️ obrigada.',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163108_edited_4b0d08c2.png',
  },
  {
    id: 'rayssa-castro',
    author: 'rayssa castro',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Economia mesmo em cima da hora',
    quote:
      'O Vinícius me atendeu super bem , conseguiu em cima da hora passagens com o melhor valor que eu cotei, muito prestativo, minha viagem para Salvador está marcada para amanhã 12/03/24 e só tenho a agradecer, recomendo sem dúvidas',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163045_edited_bbfdbe00.png',
  },
  {
    id: 'rhuan-daniel',
    author: 'Rhuan Daniel',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Acompanhamento constante e economia',
    quote:
      'Excelente atendimento, atendimento impecável super atencioso, e sempre me mantendo informado sobre minha viagem e os preços ficou bem melhores que nós demais lugares',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163136_edited_a4bb3bf1.png',
    photoUrl: '/assets/images/client_rhuan.webp',
    photoAlt: 'Foto do cliente Rhuan Daniel',
    photoCaption: 'Cliente atendido com acompanhamento constante e economia real na emissão.',
    photoPosition: 'top',
  },
  {
    id: 'enilson-silva',
    author: 'enilson da silva',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: '4 passagens emitidas e nova compra confirmada',
    quote:
      'Boa tarde comprei 4 passagem pra mim e minha esposa com rocha milhas deu tudo certo viagem deu tudo certo atendimento nota 10 bem educados recomendo inclusives vou comprar de novo preço bem acessível tá de parabéns',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163023_edited_7a55867a.png',
  },
  {
    id: 'cicero-regis',
    author: 'Cicero Regis',
    stars: 5,
    timeframe: '3 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Viagem sem contratempos e preço atrativo',
    quote:
      'Atendimento excelente e com muito profissionalismo, fiz uma viagem para Florianópolis SC, graças a Rocha passagens Aéreas,não tive nenhum contratempo ou imprevisto. O preço bem atrativo, recomendo muito.',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_162924_edited_054183ae.png',
    photoUrl: '/assets/images/client_cicero.webp',
    photoAlt: 'Foto do cliente Cicero Regis durante viagem ao litoral em Florianópolis',
    photoCaption: 'Registro real do cliente em viagem para Florianópolis (SC).',
    photoPosition: 'top',
  },
  {
    id: 'kerilin-paula',
    author: 'Kerilin Paula',
    stars: 5,
    timeframe: 'um ano atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Cliente recorrente (2 compras)',
    quote:
      'Super recomendo, comprei duas vezes minhas passagens de viagem com eles super atencioso um profissional de excelente qualidade',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163108_edited_4b0d08c2.png',
  },
  {
    id: 'aline-ferreira',
    author: 'Aline Ferreira',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Paciência e dedicação na pesquisa',
    quote:
      'Minha primeira vez comprando por uma agência,e encontrei o Vinícius Da Rocha Milhas,que foi super educado, atencioso e paciente,com as pesquisas de minhas passagens,que de início deram erradas,mas ele não desistiu,e por fim encontro ...',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163045_edited_bbfdbe00.png',
  },
  {
    id: 'cleber',
    author: 'Cleber',
    stars: 5,
    timeframe: '2 anos atrás',
    origin: 'Avaliação no Google',
    highlightLabel: 'Viagem internacional e ótimo preço',
    quote:
      'Otimo atendimento, ótimos preços, viajamos final do mês para o exterior e vamos comentar como foi após. de momento felizes. 👏 👏 👏',
    screenshotUrl: '/assets/aistudio/Screenshot_2026-11-25_163136_edited_a4bb3bf1.png',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Conte-nos sobre sua viagem.',
    description:
      'Preencha o formulário rápido no topo da página ou chame no WhatsApp — mesmo que ainda não tenha datas fechadas.',
  },
  {
    step: '02',
    title: 'Receba uma cotação personalizada.',
    description:
      'Cruzamos tarifas oficiais, consolidadoras e estratégias com milhas para apresentar opções claras, sem compromisso.',
  },
  {
    step: '03',
    title: 'Contrate e conte com nosso acompanhamento.',
    description:
      'Após a emissão, você recebe o roteiro personalizado, auxílio no check-in, cartão de embarque e suporte da nossa equipe.',
  },
];

export const SUPPORT_STAGES = [
  {
    stage: 'Antes da viagem.',
    subtitle: 'Planejamento claro',
    items: [
      'Explicação sobre bagagem e regras tarifárias',
      'Conferência e envio organizado da reserva',
    ],
  },
  {
    stage: 'No momento do embarque.',
    subtitle: 'Mais tranquilidade',
    items: [
      'Realização ou auxílio no check-in',
      'Cartão de embarque direto no WhatsApp',
    ],
  },
  {
    stage: 'Durante a viagem.',
    subtitle: 'Apoio próximo',
    items: [
      'Apoio nas tratativas de alterações de voo',
      'Encaminhamento para parceiro jurídico, se aplicável',
    ],
  },
];

export const FRAUD_ALERT_SIGNS = [
  'Preços muito abaixo do mercado sem explicação clara de como a emissão é feita (a RR mostra o comparativo e explica o uso de milhas).',
  'Vendedores sem CNPJ, endereço ou registro no Cadastur verificáveis.',
  'Pressa para transferir PIX antes de conferir dados da empresa e da reserva.',
  'Falta de avaliações públicas reais e dificuldade de identificar os responsáveis.',
];

export const NEWS_REFERENCES = [
  {
    id: 'melhores-destinos',
    source: 'Melhores Destinos',
    topic: 'Prevenção a fraudes no turismo',
    headline: 'Pesquisa revela que 1 em cada 10 brasileiros já perdeu dinheiro em golpes de viagem.',
    summary:
      'Reportagem destaca a importância de checar CNPJ, registro turístico e reputação antes de pagar por passagens ou pacotes.',
    url: 'https://www.melhoresdestinos.com.br/pesquisa-revela-que-1-em-cada-10-brasileiros-ja-perdeu-dinheiro-em-golpes-de-viagem.html',
  },
  {
    id: 'metropoles',
    source: 'Metrópoles',
    topic: 'Alerta sobre passagens falsas',
    headline: 'Grupo lucra R$ 200 mil com o golpe das passagens aéreas falsas.',
    summary:
      'Matéria explica por que confirmar a procedência da agência, evitando perfis sem lastro empresarial e exigindo atendimento identificável.',
    url: 'https://www.metropoles.com/distrito-federal/na-mira/grupo-lucra-r-200-mil-com-o-golpe-das-passagens-aereas-falsas',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cotacao-gratuita',
    question: 'A cotação é realmente gratuita e sem compromisso?',
    answer:
      'Sim. Você solicita sua pesquisa pelo formulário ou WhatsApp sem pagar nada e só contrata se a proposta fizer sentido para a sua viagem.',
  },
  {
    id: 'preco-competitivo',
    question: 'Como a RR busca preços competitivos se não é um robô de passagens?',
    answer:
      'Buscadores comuns mostram apenas tarifas padrão. Nós comparamos simultaneamente fornecedores oficiais, consolidadoras e estratégias com milhas (quando aplicáveis), além de analisar conexões e datas próximas para encontrar combinações com melhor custo-benefício.',
  },
  {
    id: 'como-solicitar',
    question: 'Como solicitar uma cotação mesmo sem ter as datas definidas?',
    answer:
      'Na cotação rápida ou completa, você pode enviar sua solicitação sem informar datas ou marcar "Ainda não defini as datas". Nossa equipe ajuda você a avaliar os melhores períodos.',
  },
  {
    id: 'nacionais-internacionais',
    question: 'A RR trabalha com passagens nacionais e internacionais?',
    answer:
      'Sim. Emitimos passagens aéreas em todo o Brasil e para destinos internacionais, além de hospedagens, pacotes completos, cruzeiros, seguro viagem, transfers e aluguel de veículos.',
  },
  {
    id: 'emissoes-milhas',
    question: 'Como funcionam as emissões com milhas?',
    answer:
      'Quando a emissão via programas de fidelidade oferece vantagem real para o trecho e datas informados, apresentamos essa opção de forma transparente e comparada à tarifa comercial tradicional.',
  },
  {
    id: 'parcelamento',
    question: 'Posso parcelar minha viagem? Quais as formas de pagamento?',
    answer:
      'Aceitamos PIX, cartão de crédito (com possibilidade de parcelamento), cartão de débito e link de pagamento online. Todas as condições de parcelas e eventuais encargos são informadas claramente na cotação antes do fechamento.',
  },
  {
    id: 'mudanca-valores',
    question: 'Os valores das passagens podem mudar após a cotação?',
    answer:
      'Sim. Tarifas aéreas e assentos mudam dinamicamente conforme a demanda das companhias aéreas, por isso o valor só é travado no momento da confirmação e emissão.',
  },
  {
    id: 'como-funcionam-bonus',
    question: 'Como funcionam os benefícios exclusivos e o roteiro personalizado?',
    answer:
      'Ao contratar sua passagem aérea dentro das condições comerciais confirmadas na cotação, você recebe auxílio no check-in, cartão de embarque no WhatsApp, monitoramento periódico da reserva, suporte pós-compra e um roteiro personalizado para aproveitar melhor o destino.',
  },
  {
    id: 'faz-checkin',
    question: 'A RR realiza o check-in e envia o cartão de embarque?',
    answer:
      'Sim. Realizamos ou auxiliamos no seu check-in conforme a abertura da companhia aérea e enviamos o cartão de embarque diretamente no seu WhatsApp.',
  },
  {
    id: 'acompanhamento-apos-compra',
    question: 'Quem me ajuda se acontecer algum imprevisto após a compra?',
    answer:
      'A própria equipe da RR acompanha você antes, no embarque e durante a viagem dentro do horário comercial (segunda a sexta, das 9h às 18h), auxiliando em orientações e tratativas de alterações conforme as regras da tarifa.',
  },
  {
    id: 'alteracoes-cancelamentos',
    question: 'Como funcionam alterações e cancelamentos?',
    answer:
      'Seguem integralmente as regras tarifárias da companhia aérea, hotel ou fornecedor escolhido, podendo haver multas ou diferenças tarifárias cobradas por terceiros. Explicamos essas condições antes de você confirmar a compra.',
  },
  {
    id: 'encaminhamento-juridico',
    question: 'Como funciona o encaminhamento para parceiro jurídico?',
    answer:
      'Caso ocorra algum problema relevante com a companhia aérea que demande análise jurídica especializada, encaminhamos você para um parceiro jurídico atuante em aviação. Condições próprias do parceiro são alinhadas diretamente conforme o caso.',
  },
  {
    id: 'verificar-procedencia',
    question: 'Como posso verificar a procedência da RR antes de comprar?',
    answer:
      'Você pode conferir nosso CNPJ (59.056.686/0001-85 — 59.056.686 NARA SOARES ROCHA), consultar nosso registro de Agência de Turismo no portal oficial do Cadastur (validade: 24/01/2027), visualizar os documentos oficiais nesta página, acessar @RRTRIPSS no Instagram e conferir as avaliações reais no Google Negócios.',
  },
];

export interface RecentQuoteNotification {
  id: string;
  originCity: string;
  destination: string;
  message: string;
  defaultService: string;
}

export const RECENT_QUOTE_NOTIFICATIONS: RecentQuoteNotification[] = [
  // Maioria saindo de Goiânia
  {
    id: 'gyn-florianopolis',
    originCity: 'Goiânia',
    destination: 'Florianópolis',
    message: 'Um viajante de Goiânia solicitou cotação para Florianópolis',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-maceio',
    originCity: 'Goiânia',
    destination: 'Maceió',
    message: 'Um viajante de Goiânia solicitou cotação para Maceió',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-bruxelas',
    originCity: 'Goiânia',
    destination: 'Bruxelas',
    message: 'Viajante de Goiânia solicitou cotação para Bruxelas',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'gyn-natal',
    originCity: 'Goiânia',
    destination: 'Natal',
    message: 'Cotação solicitada saindo de Goiânia para Natal',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-fortaleza',
    originCity: 'Goiânia',
    destination: 'Fortaleza',
    message: 'Um viajante de Goiânia solicitou cotação para Fortaleza',
    defaultService: 'Pacotes completos',
  },
  {
    id: 'gyn-porto-galinhas',
    originCity: 'Goiânia',
    destination: 'Porto de Galinhas',
    message: 'Família de Goiânia solicitou cotação para Porto de Galinhas',
    defaultService: 'Pacotes completos',
  },
  {
    id: 'gyn-porto-seguro',
    originCity: 'Goiânia',
    destination: 'Porto Seguro',
    message: 'Cotação solicitada saindo de Goiânia para Porto Seguro',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-salvador',
    originCity: 'Goiânia',
    destination: 'Salvador',
    message: 'Um viajante de Goiânia solicitou cotação para Salvador',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-sao-paulo',
    originCity: 'Goiânia',
    destination: 'São Paulo',
    message: 'Cotação de voo solicitada saindo de Goiânia para São Paulo',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-rio',
    originCity: 'Goiânia',
    destination: 'Rio de Janeiro',
    message: 'Um viajante de Goiânia solicitou cotação para o Rio de Janeiro',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'gyn-gramado',
    originCity: 'Goiânia',
    destination: 'Gramado',
    message: 'Casal de Goiânia solicitou pacote para Gramado',
    defaultService: 'Pacotes completos',
  },
  {
    id: 'gyn-orlando',
    originCity: 'Goiânia',
    destination: 'Orlando',
    message: 'Família de Goiânia solicitou cotação para Orlando',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'gyn-buenos-aires',
    originCity: 'Goiânia',
    destination: 'Buenos Aires',
    message: 'Casal de Goiânia solicitou cotação para Buenos Aires',
    defaultService: 'Passagens aéreas internacionais',
  },
  // Outras origens ocasionais (Brasília, São Paulo, Portugal e Salvador)
  {
    id: 'bsb-lisboa',
    originCity: 'Brasília',
    destination: 'Lisboa',
    message: 'Um viajante de Brasília solicitou cotação para Lisboa',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'bsb-recife',
    originCity: 'Brasília',
    destination: 'Recife',
    message: 'Cotação solicitada saindo de Brasília para Recife',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'sp-madrid',
    originCity: 'São Paulo',
    destination: 'Madrid',
    message: 'Um viajante de São Paulo solicitou cotação para Madrid',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'sp-lisboa',
    originCity: 'São Paulo',
    destination: 'Lisboa',
    message: 'Cotação solicitada saindo de São Paulo para Lisboa',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'sp-maceio',
    originCity: 'São Paulo',
    destination: 'Maceió',
    message: 'Um viajante de São Paulo solicitou cotação para Maceió',
    defaultService: 'Passagens aéreas nacionais',
  },
  {
    id: 'pt-madrid',
    originCity: 'Portugal',
    destination: 'Madrid',
    message: 'Um viajante de Portugal solicitou cotação para Madrid',
    defaultService: 'Passagens aéreas internacionais',
  },
  {
    id: 'ssa-brasilia',
    originCity: 'Salvador',
    destination: 'Brasília',
    message: 'Cotação solicitada saindo de Salvador para Brasília',
    defaultService: 'Passagens aéreas nacionais',
  },
];

