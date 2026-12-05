import { useState, useEffect, useRef } from 'react';
import { checkSubmitAllowed, registerSubmit, openLegalDoc } from '../utils/submitGuard';
import {
  Send,
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  Minus,
  Plus,
  ExternalLink,
  PlaneTakeoff,
  UserCheck,
  Award,
  Building2,
  Ship,
  Car,
  ShieldPlus,
  Compass,
  CarTaxiFront,
  User,
  Phone,
  Mail,
  Loader2,
  Hotel,
  Bus,
  Luggage,
  CalendarClock,
  Tag,
  AlertCircle,
  X,
} from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteContent';
import {
  searchAirports,
  formatAirportLabel,
  type AirportOption,
} from '../data/airports';
import {
  submitCotacaoToSystem,
  type CotacaoInsertPayload,
} from '../services/cotacoesApi';
import { getUtmParams, trackEvent } from '../utils/tracking';

export type FormVariant = 'qualified' | 'short';

type ServiceProfile =
  | 'air'
  | 'package'
  | 'miles'
  | 'lodging'
  | 'cruise'
  | 'transfer'
  | 'tours'
  | 'car'
  | 'insurance';

interface QuoteFormCardProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  focusTrigger: number;
  prefillDestination?: { name: string; trigger: number } | null;
}

const QUALIFICATION_STAGES_DEFAULT = [
  'Estou pesquisando valores',
  'Se encontrar uma boa oportunidade, quero comprar',
  'Já tenho uma cotação, quero fazer mais uma',
  'Preciso comprar com urgência',
] as const;

const QUALIFICATION_STAGES_MILES = [
  'Estou entendendo como funciona',
  'Quero analisar uma emissão ou estratégia agora',
  'Já tenho uma cotação e quero comparar',
  'Preciso de orientação com urgência',
] as const;

const MILES_OBJECTIVES = [
  'Emitir passagem usando minhas milhas',
  'Acumular e multiplicar pontos/milhas',
  'Planejar viagem futura com estratégia de milhas',
  'Avaliar transferência bonificada ou clube de pontos',
  'Consultoria completa para começar do zero',
] as const;

const MILES_PROGRAMS = [
  'Smiles (GOL)',
  'LATAM Pass',
  'Azul Fidelidade',
  'Livelo / Esfera',
  'Cartão de crédito com pontos',
  'Ainda estou começando do zero',
] as const;

const MILES_BALANCES = [
  'Ainda não tenho / Estou começando',
  'Até 50 mil milhas/pontos',
  'De 50 mil a 200 mil milhas/pontos',
  'Acima de 200 mil milhas/pontos',
  'Prefiro informar no WhatsApp',
] as const;

const LODGING_TYPES = [
  'Hotel',
  'Resort / All inclusive',
  'Pousada',
  'Flat / Apartamento',
  'Indiferente — quero boas opções',
] as const;

const LODGING_BOARDS = [
  'Com café da manhã',
  'Meia pensão',
  'All inclusive',
  'Somente hospedagem',
  'A avaliar na cotação',
] as const;

const CRUISE_DURATIONS = [
  '3 a 5 noites',
  '6 a 8 noites',
  '9 noites ou mais',
  'Flexível — quero sugestões',
] as const;

const CRUISE_CABINS = [
  'Cabine interna',
  'Externa com janela',
  'Cabine com varanda',
  'Quero comparar opções',
] as const;

const TRANSFER_TYPES = [
  'Ida e volta (Aeroporto ↔ Hotel)',
  'Somente chegada (Aeroporto → Hotel)',
  'Somente retorno (Hotel → Aeroporto)',
  'Deslocamento entre cidades / pontos',
] as const;

const TRANSFER_MODES = [
  'Privativo',
  'Compartilhado',
  'Quero comparar melhor custo-benefício',
] as const;

const CAR_CATEGORIES = [
  'Econômico / Compacto',
  'Sedan',
  'SUV',
  'Minivan / 7 lugares',
  'Automático — quero comparar opções',
] as const;

const INSURANCE_PROFILES = [
  'Viagem de lazer / turismo',
  'Exigência Espaço Schengen (Europa)',
  'Gestante / Esportes / Melhor idade',
  'Quero comparar coberturas recomendadas',
] as const;

const EXTRA_CRM_SERVICES = [
  'Hospedagem',
  'Transporte',
  'Passeios',
  'Seguro Viagem',
] as const;

function resolveInitialFormVariant(): FormVariant {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('ab_form');
    if (param === 'short' || param === 'qualified') {
      return param;
    }
  }
  return SITE_CONFIG.abTesting.defaultFormVariant;
}

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function maskBrPhone(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11) digits = digits.slice(0, 11);
  if (digits.length > 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length > 2) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length > 0) {
    return `(${digits}`;
  }
  return '';
}

function getServiceProfile(serviceName: string): ServiceProfile {
  switch (serviceName) {
    case 'Gestão e consultoria de milhas':
      return 'miles';
    case 'Hospedagens':
      return 'lodging';
    case 'Pacotes completos':
      return 'package';
    case 'Cruzeiros':
      return 'cruise';
    case 'Transfers':
      return 'transfer';
    case 'Passeios e experiências':
      return 'tours';
    case 'Aluguel de veículos':
      return 'car';
    case 'Seguro viagem':
      return 'insurance';
    default:
      return 'air';
  }
}

function getProfileMeta(profile: ServiceProfile, selectedService: string) {
  switch (profile) {
    case 'miles':
      return {
        eyebrow: 'Consultoria estratégica em milhas',
        heading: 'Como podemos potencializar suas milhas?',
        subtitle:
          'Informe seu objetivo e contato. Registramos sua solicitação no atendimento da RR e respondemos direto no WhatsApp.',
        icon: Award,
        notesPlaceholder:
          'Ex.: tenho viagem planejada para tal mês, gostaria de saber se compensa emitir com milhas ou assinar clube...',
      };
    case 'lodging':
      return {
        eyebrow: 'Hospedagens selecionadas',
        heading: 'Onde você gostaria de se hospedar?',
        subtitle:
          'Buscamos hotéis, pousadas e resorts bem localizados para o perfil da sua viagem e respondemos no WhatsApp.',
        icon: Building2,
        notesPlaceholder:
          'Ex.: preferência por hotel perto da praia, quarto triplo, piscina aquecida ou cancelamento flexível...',
      };
    case 'cruise':
      return {
        eyebrow: 'Roteiros marítimos',
        heading: 'Qual cruzeiro você quer planejar?',
        subtitle:
          'Enviamos opções de navios, cabines e condições de pagamento diretamente no seu WhatsApp.',
        icon: Ship,
        notesPlaceholder:
          'Ex.: preferência por navio específico, pacote de bebidas, datas escolares ou cabine conjugada...',
      };
    case 'transfer':
      return {
        eyebrow: 'Traslados seguros e pontuais',
        heading: 'De onde até onde será o seu transfer?',
        subtitle:
          'Organizamos traslados privativos ou compartilhados para você chegar ao hotel com tranquilidade.',
        icon: CarTaxiFront,
        notesPlaceholder:
          'Ex.: número do voo se já tiver, quantidade de malas grandes, necessidade de cadeirinha infantil...',
      };
    case 'tours':
      return {
        eyebrow: 'Passeios e ingressos',
        heading: 'Quais experiências você quer viver no destino?',
        subtitle:
          'Cotamos tours guiados e ingressos com fornecedores confiáveis direto no seu WhatsApp.',
        icon: Compass,
        notesPlaceholder:
          'Ex.: interesse em parques temáticos, passeio de lancha, city tour, ingressos sem fila...',
      };
    case 'car':
      return {
        eyebrow: 'Locação no Brasil e exterior',
        heading: 'Onde você vai retirar o veículo?',
        subtitle:
          'Comparamos locadoras com clareza sobre seguros, quilometragem e condições de retirada.',
        icon: Car,
        notesPlaceholder:
          'Ex.: preferência por câmbio automático, GPS, cadeirinha infantil ou motorista adicional...',
      };
    case 'insurance':
      return {
        eyebrow: 'Proteção para viajar tranquilo',
        heading: 'Para qual viagem você precisa do seguro?',
        subtitle:
          'Apresentamos coberturas médicas e de bagagem adequadas às exigências do destino.',
        icon: ShieldPlus,
        notesPlaceholder:
          'Ex.: se há prática de esportes, gestante, doença preexistente ou necessidade de cobertura específica...',
      };
    case 'package':
      return {
        eyebrow: 'Aéreo + hospedagem integrados',
        heading: 'Qual pacote completo vamos montar?',
        subtitle:
          'Unimos passagens, hospedagem e serviços no destino em uma única proposta clara no WhatsApp.',
        icon: PlaneTakeoff,
        notesPlaceholder:
          'Ex.: família com crianças, casal em lua de mel, hotel all inclusive, incluir transfer ou passeios...',
      };
    default:
      return {
        eyebrow: 'Cotação gratuita e sem compromisso',
        heading:
          selectedService === 'Passagens aéreas internacionais'
            ? 'Para qual destino internacional vamos viajar?'
            : 'Para onde vamos viajar?',
        subtitle:
          'Preencha em menos de 1 minuto. Sua cotação entra direto na fila de atendimento da RR e seguimos pelo seu WhatsApp.',
        icon: PlaneTakeoff,
        notesPlaceholder:
          'Ex.: família com crianças, casal buscando menor preço, bagagem despachada ou preferência de horário...',
      };
  }
}

export function QuoteFormCard({
  selectedService,
  onServiceChange,
  focusTrigger,
  prefillDestination,
}: QuoteFormCardProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const successBannerRef = useRef<HTMLDivElement | null>(null);
  const [formStarted, setFormStarted] = useState(false);
  const [formVariant, setFormVariant] = useState<FormVariant>(resolveInitialFormVariant);
  const todayIso = getLocalTodayIso();

  const profile = getServiceProfile(selectedService);
  const meta = getProfileMeta(profile, selectedService);
  const HeaderIcon = meta.icon;
  const stageOptions =
    profile === 'miles' ? QUALIFICATION_STAGES_MILES : QUALIFICATION_STAGES_DEFAULT;

  // Campos comuns (preservados ao alternar entre Simples e Completa)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());
  const [guardMessage, setGuardMessage] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [tripType, setTripType] = useState<'Ida e volta' | 'Somente ida'>('Ida e volta');
  const [noDatesYet, setNoDatesYet] = useState(false);
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [flexibleDates, setFlexibleDates] = useState(false);
  const [checkedBaggage, setCheckedBaggage] = useState(false);
  const [extraServices, setExtraServices] = useState<string[]>([]);
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infantsCount, setInfantsCount] = useState(0);
  const [childrenAges, setChildrenAges] = useState<string[]>([]);
  const [stageIndex, setStageIndex] = useState<number | null>(null);
  const [existingQuoteDetails, setExistingQuoteDetails] = useState('');
  const [notes, setNotes] = useState('');

  // Autocomplete de aeroportos (origem e destino)
  const [originSuggestions, setOriginSuggestions] = useState<AirportOption[]>([]);
  const [destSuggestions, setDestSuggestions] = useState<AirportOption[]>([]);
  const [openAutocomplete, setOpenAutocomplete] = useState<'origin' | 'destination' | null>(null);

  // Campos específicos por serviço
  const [milesObjective, setMilesObjective] = useState<string>(MILES_OBJECTIVES[0]);
  const [milesPrograms, setMilesPrograms] = useState<string[]>([]);
  const [milesBalance, setMilesBalance] = useState<string>(MILES_BALANCES[0]);
  const [milesPlannedTrip, setMilesPlannedTrip] = useState('');

  const [lodgingType, setLodgingType] = useState<string>(LODGING_TYPES[0]);
  const [lodgingBoard, setLodgingBoard] = useState<string>(LODGING_BOARDS[0]);

  const [cruisePort, setCruisePort] = useState('');
  const [cruiseDuration, setCruiseDuration] = useState<string>(CRUISE_DURATIONS[1]);
  const [cruiseCabin, setCruiseCabin] = useState<string>(CRUISE_CABINS[2]);

  const [transferType, setTransferType] = useState<string>(TRANSFER_TYPES[0]);
  const [transferMode, setTransferMode] = useState<string>(TRANSFER_MODES[2]);

  const [toursInterest, setToursInterest] = useState('');

  const [carReturnPlace, setCarReturnPlace] = useState('Mesmo local da retirada');
  const [carCategory, setCarCategory] = useState<string>(CAR_CATEGORIES[0]);

  const [insuranceProfile, setInsuranceProfile] = useState<string>(INSURANCE_PROFILES[0]);
  const [insuranceAges, setInsuranceAges] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    messageText: string;
    crmSynced: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (focusTrigger > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  useEffect(() => {
    if (prefillDestination && prefillDestination.trigger > 0 && prefillDestination.name) {
      setDestination(prefillDestination.name);
      setDestSuggestions([]);
      setOpenAutocomplete(null);
      setErrors((prev) => ({ ...prev, destination: '' }));
    }
  }, [prefillDestination]);

  useEffect(() => {
    setErrors({});
    setSubmittedPayload(null);
  }, [selectedService]);

  useEffect(() => {
    setChildrenAges((prev) => {
      const next = [...prev];
      if (childrenCount > next.length) {
        while (next.length < childrenCount) next.push('');
      } else if (childrenCount < next.length) {
        next.length = childrenCount;
      }
      return next;
    });
  }, [childrenCount]);

  const markFormStart = () => {
    if (!formStarted) {
      setFormStarted(true);
      trackEvent('form_start', {
        service: selectedService,
        form_variant: formVariant,
      });
    }
  };

  const toggleMilesProgram = (program: string) => {
    markFormStart();
    setMilesPrograms((prev) =>
      prev.includes(program)
        ? prev.filter((item) => item !== program)
        : [...prev, program]
    );
  };

  const toggleExtraService = (serviceLabel: string) => {
    markFormStart();
    setExtraServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
  };

  const formatBrDate = (iso: string) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return y && m && d ? `${d}/${m}/${y}` : iso;
  };

  const usesOriginDestination = profile === 'air' || profile === 'package';
  const usesSingleDestination =
    profile === 'lodging' ||
    profile === 'cruise' ||
    profile === 'tours' ||
    profile === 'insurance';
  const usesTransferPoints = profile === 'transfer';
  const usesCarLocations = profile === 'car';
  const usesDatePair =
    profile === 'air' ||
    profile === 'package' ||
    profile === 'lodging' ||
    profile === 'car' ||
    profile === 'insurance';
  const usesPassengers = profile !== 'miles';
  const enableAirportAutocomplete = profile === 'air' || profile === 'package';

  const currentStageText =
    stageIndex !== null ? stageOptions[stageIndex] : 'Não informada';
  const hasExistingQuoteStage = stageIndex === 2;
  const isUrgentStage = stageIndex === stageOptions.length - 1;

  // Validação positiva em tempo real para feedback visual e tátil ao digitar
  const phoneDigits = phone.replace(/\D/g, '');
  const isNameValid = name.trim().length >= 2 && !errors.name;
  const isPhoneValid =
    (phoneDigits.length === 10 || phoneDigits.length === 11) && !errors.phone;
  const isEmailValid =
    email.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    !errors.email;
  const isOriginValid = origin.trim().length >= 2 && !errors.origin;
  const isDestinationValid = destination.trim().length >= 2 && !errors.destination;
  const isToursValid = toursInterest.trim().length >= 2 && !errors.toursInterest;
  const isCruisePortValid = cruisePort.trim().length >= 2;
  const isMilesTripValid = milesPlannedTrip.trim().length >= 2;
  const isCarReturnValid =
    carReturnPlace.trim().length >= 2 &&
    carReturnPlace.trim() !== 'Mesmo local da retirada';
  const isInsuranceAgesValid = insuranceAges.trim().length >= 2;
  const isNotesValid = notes.trim().length >= 3;
  const isDepartureDateValid =
    !noDatesYet &&
    Boolean(departureDate) &&
    departureDate >= todayIso &&
    !errors.departureDate;
  const isReturnDateValid =
    !noDatesYet &&
    Boolean(returnDate) &&
    (!departureDate || returnDate >= departureDate) &&
    !errors.returnDate;

  const getInputTone = (hasError?: boolean, isValid?: boolean) => {
    if (hasError) {
      return 'border-red-500 bg-red-50/35 focus:bg-white focus:ring-red-200';
    }
    if (isValid) {
      return 'border-emerald-500/80 bg-emerald-50/30 focus:bg-white focus:border-emerald-600 focus:ring-emerald-500/20';
    }
    return 'border-slate-200 bg-[#F3F5F6] hover:border-slate-300 focus:bg-white focus:border-[#052858] focus:ring-[#052858]/15';
  };

  const getIconTone = (
    hasError?: boolean,
    isValid?: boolean,
    defaultColor = 'text-slate-400'
  ) => {
    if (hasError) return 'text-red-500';
    if (isValid) return 'text-emerald-600 scale-110';
    return `${defaultColor} group-focus-within:text-[#052858] group-focus-within:scale-110`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot anti-spam: se preenchido por bot, simula conclusão sem enviar ao CRM
    // Robôs preenchem tudo em menos de 3 s: simula conclusão sem enviar
    const tooFast = Date.now() - mountedAtRef.current < 3000;
    if (honeypot.trim() !== '' || tooFast) {
      setSubmittedPayload({
        whatsappUrl: SITE_CONFIG.whatsappUrl,
        messageText: '',
        crmSynced: false,
      });
      return;
    }

    const newErrors: Record<string, string> = {};

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanOrigin = origin.trim();
    const cleanDestination = destination.trim();
    const cleanNotes = notes.trim();
    const cleanTours = toursInterest.trim();

    if (!cleanName || cleanName.length < 2) {
      newErrors.name = 'Informe seu nome para personalizarmos o atendimento.';
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      newErrors.phone = 'Informe seu WhatsApp com DDD (10 ou 11 dígitos).';
    }

    if (
      formVariant === 'qualified' &&
      cleanEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      newErrors.email = 'Informe um e-mail válido ou deixe o campo em branco.';
    }

    if (usesOriginDestination) {
      if (!cleanOrigin || cleanOrigin.length < 2) {
        newErrors.origin = 'Informe a cidade ou aeroporto de origem.';
      }
      if (!cleanDestination || cleanDestination.length < 2) {
        newErrors.destination = 'Informe a cidade ou aeroporto de destino.';
      } else if (
        cleanOrigin &&
        cleanOrigin.toLowerCase() === cleanDestination.toLowerCase()
      ) {
        newErrors.destination = 'O destino precisa ser diferente da origem.';
      }
    } else if (usesSingleDestination) {
      if (!cleanDestination || cleanDestination.length < 2) {
        newErrors.destination =
          profile === 'lodging'
            ? 'Informe a cidade ou região da hospedagem.'
            : profile === 'cruise'
            ? 'Informe o roteiro ou região de interesse.'
            : 'Informe o destino desejado.';
      }
      if (profile === 'tours' && (!cleanTours || cleanTours.length < 2)) {
        newErrors.toursInterest = 'Informe os passeios ou ingressos de interesse.';
      }
    } else if (usesTransferPoints) {
      if (!cleanOrigin || cleanOrigin.length < 2) {
        newErrors.origin = 'Informe o aeroporto ou local de embarque.';
      }
      if (!cleanDestination || cleanDestination.length < 2) {
        newErrors.destination = 'Informe o hotel ou endereço de destino.';
      }
    } else if (usesCarLocations) {
      if (!cleanOrigin || cleanOrigin.length < 2) {
        newErrors.origin = 'Informe a cidade ou aeroporto de retirada.';
      }
    }

    // Validação de datas: obrigatória nos dois modos (Simples e Completa)
    if (profile !== 'miles' && !noDatesYet) {
      if (!departureDate) {
        newErrors.departureDate =
          formVariant === 'qualified'
            ? 'Informe a data prevista ou marque "Ainda não defini as datas".'
            : 'Informe a data prevista da viagem.';
      } else if (departureDate && departureDate < todayIso) {
        newErrors.departureDate = 'Escolha uma data igual ou posterior a hoje.';
      }

      const showsReturnDate =
        usesDatePair &&
        ((profile !== 'air' && profile !== 'package') || tripType === 'Ida e volta');

      if (showsReturnDate) {
        if (!returnDate) {
          newErrors.returnDate = 'Informe a data de retorno/saída.';
        } else if (returnDate && departureDate && returnDate < departureDate) {
          newErrors.returnDate =
            'A data final precisa ser igual ou posterior à data inicial.';
        }
      }
    }

    if (stageIndex === null && (formVariant === 'qualified' || profile === 'miles')) {
      newErrors.stage =
        'Selecione em qual etapa você está para personalizarmos seu atendimento.';
    }

    let parsedChildAges: number[] = [];
    if (formVariant === 'qualified' && usesPassengers && childrenCount > 0) {
      const hasInvalidAge = childrenAges.some((rawAge) => {
        const trimmed = rawAge.trim();
        if (trimmed === '') return true;
        const parsed = Number(trimmed);
        return !Number.isInteger(parsed) || parsed < 0 || parsed > 17;
      });
      if (hasInvalidAge) {
        newErrors.childrenAges =
          'Informe uma idade válida entre 0 e 17 anos para cada criança.';
      } else {
        parsedChildAges = childrenAges.map((a) => Number(a.trim()));
      }
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const orderedKeys: Array<{ key: string; elementId: string }> = [
        { key: 'name', elementId: 'quote-name' },
        { key: 'phone', elementId: 'quote-phone' },
        { key: 'email', elementId: 'quote-email' },
        { key: 'origin', elementId: 'quote-origin' },
        { key: 'destination', elementId: 'quote-destination' },
        { key: 'toursInterest', elementId: 'quote-tours-interest' },
        { key: 'departureDate', elementId: 'quote-departure' },
        { key: 'returnDate', elementId: 'quote-return' },
        { key: 'childrenAges', elementId: 'child-age-0' },
        { key: 'stage', elementId: 'quote-stage-group' },
      ];
      const firstMissing = orderedKeys.find((item) => Boolean(newErrors[item.key]));
      if (firstMissing) {
        window.requestAnimationFrame(() => {
          const targetEl = document.getElementById(firstMissing.elementId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (
              targetEl instanceof HTMLInputElement ||
              targetEl instanceof HTMLTextAreaElement ||
              targetEl instanceof HTMLSelectElement
            ) {
              targetEl.focus({ preventScroll: true });
            }
          }
        });
      }
      return;
    }

    const utms = getUtmParams();
    const utmSummary = utms.utm_source
      ? `${utms.utm_source}${utms.utm_campaign ? ` / ${utms.utm_campaign}` : ''}`
      : 'Acesso direto';

    const passengerParts: string[] = [];
    if (usesPassengers) {
      let paxText = `${adults} adulto(s)`;
      if (childrenCount > 0) {
        paxText += `, ${childrenCount} criança(s)`;
        if (parsedChildAges.length > 0) {
          paxText += ` (idades: ${parsedChildAges.map((a) => `${a} anos`).join(', ')})`;
        }
      }
      if (formVariant === 'qualified' && infantsCount > 0) {
        paxText += `, ${infantsCount} bebê(s) de colo`;
      }
      passengerParts.push(paxText);
    }

    const lines: Array<string | null> = [
      'Olá, equipe RR Agência de Viagem! Vim pela Landing Page e gostaria de solicitar uma cotação gratuita.',
      '',
      `*Nome:* ${cleanName}`,
      `*WhatsApp:* ${cleanPhone}`,
      cleanEmail ? `*E-mail:* ${cleanEmail}` : null,
      `*Serviço desejado:* ${selectedService}`,
    ];

    if (profile === 'miles') {
      lines.push(`*Objetivo principal:* ${milesObjective}`);
      lines.push(
        `*Programas / cartões que utiliza:* ${
          milesPrograms.length > 0 ? milesPrograms.join(', ') : 'A informar no atendimento'
        }`
      );
      if (formVariant === 'qualified') {
        lines.push(`*Saldo aproximado:* ${milesBalance}`);
        if (milesPlannedTrip.trim()) {
          lines.push(`*Viagem ou destino em mente:* ${milesPlannedTrip.trim()}`);
        }
      }
    } else if (usesOriginDestination) {
      lines.push(`*Origem:* ${cleanOrigin || 'A definir no atendimento'}`);
      lines.push(`*Destino:* ${cleanDestination}`);
      lines.push(`*Tipo de viagem:* ${tripType}`);
      if (noDatesYet || (!departureDate && !returnDate)) {
        lines.push('*Datas:* Ainda não defini as datas');
      } else {
        lines.push(
          `*Data de ida:* ${departureDate ? formatBrDate(departureDate) : 'A definir'}`
        );
        if (tripType === 'Ida e volta') {
          lines.push(
            `*Data de retorno:* ${returnDate ? formatBrDate(returnDate) : 'A definir'}`
          );
        }
      }
      if (formVariant === 'qualified') {
        if (checkedBaggage) lines.push('*Bagagem:* Com bagagem despachada');
        lines.push(
          `*Flexibilidade nas datas:* ${flexibleDates ? 'Sim, tenho flexibilidade' : 'Não / Datas fixas'}`
        );
        if (extraServices.length > 0) {
          lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
        }
      }
    } else if (profile === 'lodging') {
      lines.push(`*Cidade / região:* ${cleanDestination}`);
      lines.push(`*Tipo de hospedagem:* ${lodgingType}`);
      if (formVariant === 'qualified') {
        lines.push(`*Regime preferido:* ${lodgingBoard}`);
      }
      if (noDatesYet || (!departureDate && !returnDate)) {
        lines.push('*Datas:* Ainda não defini as datas');
      } else {
        lines.push(
          `*Check-in:* ${departureDate ? formatBrDate(departureDate) : 'A definir'}`
        );
        lines.push(
          `*Check-out:* ${returnDate ? formatBrDate(returnDate) : 'A definir'}`
        );
        if (formVariant === 'qualified') {
          lines.push(
            `*Flexibilidade nas datas:* ${flexibleDates ? 'Sim, tenho flexibilidade' : 'Datas fixas'}`
          );
          if (extraServices.length > 0) {
            lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
          }
        }
      }
    } else if (profile === 'cruise') {
      lines.push(`*Roteiro / região:* ${cleanDestination}`);
      if (cruisePort.trim()) {
        lines.push(`*Porto de embarque preferido:* ${cruisePort.trim()}`);
      }
      if (noDatesYet || !departureDate) {
        lines.push('*Previsão de embarque:* Ainda não defini as datas');
      } else {
        lines.push(`*Data prevista de embarque:* ${formatBrDate(departureDate)}`);
      }
      if (formVariant === 'qualified') {
        lines.push(`*Duração aproximada:* ${cruiseDuration}`);
        lines.push(`*Cabine de interesse:* ${cruiseCabin}`);
        if (extraServices.length > 0) {
          lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
        }
      }
    } else if (profile === 'transfer') {
      lines.push(`*Local / aeroporto de saída:* ${cleanOrigin}`);
      lines.push(`*Hotel / destino do traslado:* ${cleanDestination}`);
      if (formVariant === 'qualified') {
        lines.push(`*Tipo de traslado:* ${transferType}`);
        lines.push(`*Modalidade:* ${transferMode}`);
        if (extraServices.length > 0) {
          lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
        }
      }
      lines.push(
        noDatesYet || !departureDate
          ? '*Data prevista:* Ainda não defini'
          : `*Data prevista:* ${formatBrDate(departureDate)}`
      );
    } else if (profile === 'tours') {
      lines.push(`*Destino dos passeios:* ${cleanDestination}`);
      lines.push(`*Passeios / ingressos de interesse:* ${cleanTours}`);
      lines.push(
        noDatesYet || !departureDate
          ? '*Data prevista:* Ainda não defini'
          : `*Data prevista:* ${formatBrDate(departureDate)}`
      );
      if (formVariant === 'qualified' && extraServices.length > 0) {
        lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
      }
    } else if (profile === 'car') {
      lines.push(`*Local de retirada:* ${cleanOrigin}`);
      lines.push(
        `*Local de devolução:* ${carReturnPlace.trim() || 'Mesmo local da retirada'}`
      );
      lines.push(`*Categoria desejada:* ${carCategory}`);
      if (noDatesYet || (!departureDate && !returnDate)) {
        lines.push('*Datas:* Ainda não defini as datas');
      } else {
        lines.push(
          `*Data de retirada:* ${departureDate ? formatBrDate(departureDate) : 'A definir'}`
        );
        lines.push(
          `*Data de devolução:* ${returnDate ? formatBrDate(returnDate) : 'A definir'}`
        );
      }
      if (formVariant === 'qualified' && extraServices.length > 0) {
        lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
      }
    } else if (profile === 'insurance') {
      lines.push(`*Destino da viagem:* ${cleanDestination}`);
      lines.push(`*Perfil / exigência:* ${insuranceProfile}`);
      if (noDatesYet || (!departureDate && !returnDate)) {
        lines.push('*Datas:* Ainda não defini as datas');
      } else {
        lines.push(
          `*Início da viagem:* ${departureDate ? formatBrDate(departureDate) : 'A definir'}`
        );
        lines.push(
          `*Retorno:* ${returnDate ? formatBrDate(returnDate) : 'A definir'}`
        );
      }
      if (formVariant === 'qualified' && insuranceAges.trim()) {
        lines.push(`*Idades dos viajantes:* ${insuranceAges.trim()}`);
      }
      if (formVariant === 'qualified' && extraServices.length > 0) {
        lines.push(`*Serviços adicionais:* ${extraServices.join(', ')}`);
      }
    }

    if (passengerParts.length > 0) {
      lines.push(`*Viajantes:* ${passengerParts[0]}`);
    }
    if (stageIndex !== null) lines.push(`*Etapa atual:* ${currentStageText}`);
    const cleanAnchorQuote = existingQuoteDetails.trim();
    if (hasExistingQuoteStage && cleanAnchorQuote) {
      lines.push(`*Cotação anterior / referência:* ${cleanAnchorQuote}`);
    }
    if (formVariant === 'qualified' && cleanNotes) {
      lines.push(`*Observações:* ${cleanNotes}`);
    }
    lines.push('');
    lines.push(`_Origem: Landing Page RR (${utmSummary} | Formulário: ${formVariant})_`);

    const messageText = lines.filter((line): line is string => line !== null).join('\n');
    const whatsappUrl = `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(messageText)}`;

    // Monta o registro exatamente no esquema da tabela `cotacoes` do Fluxo de Cotações (Supabase)
    const crmObsParts: string[] = [`Serviço: ${selectedService}`];
    if (cleanNotes) crmObsParts.push(cleanNotes);
    if (cleanEmail) crmObsParts.push(`E-mail: ${cleanEmail}`);
    if (profile === 'miles') {
      crmObsParts.push(`Objetivo milhas: ${milesObjective}`);
      if (milesPrograms.length > 0) {
        crmObsParts.push(`Programas: ${milesPrograms.join(', ')}`);
      }
      if (formVariant === 'qualified') {
        crmObsParts.push(`Saldo: ${milesBalance}`);
        if (milesPlannedTrip.trim()) {
          crmObsParts.push(`Viagem em mente: ${milesPlannedTrip.trim()}`);
        }
      }
    } else if (passengerParts.length > 0) {
      crmObsParts.push(`Passageiros: ${passengerParts[0]}`);
    }
    if (profile === 'lodging') {
      crmObsParts.push(`Hospedagem: ${lodgingType}`);
      if (formVariant === 'qualified') crmObsParts.push(`Regime: ${lodgingBoard}`);
    }
    if (profile === 'cruise') {
      if (cruisePort.trim()) crmObsParts.push(`Porto: ${cruisePort.trim()}`);
      if (formVariant === 'qualified') {
        crmObsParts.push(`${cruiseDuration} · ${cruiseCabin}`);
      }
    }
    if (profile === 'transfer' && formVariant === 'qualified') {
      crmObsParts.push(`${transferType} · ${transferMode}`);
    }
    if (profile === 'tours' && cleanTours) {
      crmObsParts.push(`Passeios: ${cleanTours}`);
    }
    if (profile === 'car') {
      crmObsParts.push(
        `Veículo: ${carCategory} | Devolução: ${carReturnPlace.trim() || 'Mesmo local'}`
      );
    }
    if (profile === 'insurance') {
      crmObsParts.push(`Seguro: ${insuranceProfile}`);
      if (formVariant === 'qualified' && insuranceAges.trim()) {
        crmObsParts.push(`Idades: ${insuranceAges.trim()}`);
      }
    }
    if (formVariant === 'qualified' && extraServices.length > 0) {
      crmObsParts.push(`Serviços: ${extraServices.join(', ')}`);
    }
    if (formVariant === 'qualified' && checkedBaggage) {
      crmObsParts.push('Com bagagem despachada');
    }
    if (formVariant === 'qualified' && flexibleDates) {
      crmObsParts.push('Flexibilidade de datas');
    }
    if (noDatesYet || (!departureDate && !returnDate)) {
      crmObsParts.push('Datas a definir');
    }
    if (usesOriginDestination) {
      crmObsParts.push(`Tipo: ${tripType}`);
    }
    if (stageIndex !== null) crmObsParts.push(`Etapa: ${currentStageText}`);
    if (hasExistingQuoteStage && cleanAnchorQuote) {
      crmObsParts.push(`Cotação anterior: ${cleanAnchorQuote}`);
    }
    crmObsParts.push(`Canal: Landing Page (${utmSummary})`);

    const nowMs = Date.now();
    const crmPayload: CotacaoInsertPayload = {
      id: nowMs,
      criado_em: nowMs,
      status: 'aguardando',
      origem_formulario: true,
      cliente: {
        nome: cleanName,
        wa: cleanPhone,
        obs: crmObsParts.join(' | '),
      },
      voo: {
        origem:
          profile === 'miles'
            ? 'Consultoria de Milhas'
            : cleanOrigin || 'A definir no atendimento',
        destino:
          profile === 'miles'
            ? milesPlannedTrip.trim() || milesObjective
            : profile === 'car'
            ? cleanOrigin
            : cleanDestination,
        cia: '',
        dataIda: noDatesYet ? '' : departureDate,
        horaIda: '',
        dataVolta:
          noDatesYet || (usesOriginDestination && tripType === 'Somente ida')
            ? ''
            : returnDate,
        horaVolta: '',
        conn: false,
        connIdaAerp: '',
        connIdaTempo: '',
        connVoltaAerp: '',
        connVoltaTempo: '',
      },
      passageiros: {
        adultos: usesPassengers ? adults : 1,
        criancas: usesPassengers ? childrenCount : 0,
        bebes: usesPassengers && formVariant === 'qualified' ? infantsCount : 0,
        idadesCriancas: parsedChildAges,
      },
      calculo: { milhas: 0, milheiro: 0, taxa: 0 },
      extras: [],
      lucro: { tipo: 'pct', pct: 0, fix: 0 },
      pagamento: { avista: 0, parcelVal: 0, parcelas: '', cond: '' },
      final: 0,
      lucro_val: 0,
      msg: '',
    };

    const guard = checkSubmitAllowed();
    if (!guard.ok) {
      setGuardMessage(guard.message);
      return;
    }
    setGuardMessage('');

    setIsSubmitting(true);
    const crmResult = await submitCotacaoToSystem(crmPayload);
    if (crmResult.ok) registerSubmit();
    setIsSubmitting(false);

    trackEvent('quote_submitted', {
      form_variant: formVariant,
      service: selectedService,
      service_profile: profile,
      has_dates: profile === 'miles' ? false : !noDatesYet,
      stage: currentStageText,
      crm_synced: crmResult.ok,
    });

    setSubmittedPayload({
      whatsappUrl,
      messageText,
      crmSynced: crmResult.ok,
    });

    // Limpa todos os dados preenchidos para deixar o formulário zerado após o envio
    setName('');
    setPhone('');
    setEmail('');
    setOrigin('');
    setDestination('');
    setTripType('Ida e volta');
    setNoDatesYet(false);
    setDepartureDate('');
    setReturnDate('');
    setFlexibleDates(false);
    setCheckedBaggage(false);
    setExtraServices([]);
    setAdults(1);
    setChildrenCount(0);
    setInfantsCount(0);
    setChildrenAges([]);
    setStageIndex(null);
    setExistingQuoteDetails('');
    setNotes('');
    setMilesPrograms([]);
    setMilesPlannedTrip('');
    setCruisePort('');
    setToursInterest('');
    setCarReturnPlace('Mesmo local da retirada');
    setInsuranceAges('');
    setOriginSuggestions([]);
    setDestSuggestions([]);
    setOpenAutocomplete(null);
    setErrors({});
    setFormStarted(false);

    window.requestAnimationFrame(() => {
      successBannerRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directUrgentMessage = [
    `Olá, equipe RR Agência de Viagem! Preciso de atendimento com urgência para: ${selectedService}.`,
    origin.trim() ? `*Local/Origem:* ${origin.trim()}` : null,
    destination.trim() ? `*Destino:* ${destination.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');
  const directUrgentUrl = `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    directUrgentMessage
  )}`;

  const renderDateSection = () => {
    const reqMark = !noDatesYet ? ' *' : '';
    const startLabel =
      profile === 'lodging'
        ? `Check-in (entrada)${reqMark}`
        : profile === 'car'
        ? `Data de retirada${reqMark}`
        : profile === 'cruise'
        ? `Data prevista de embarque${reqMark}`
        : profile === 'insurance'
        ? `Início da viagem${reqMark}`
        : profile === 'transfer'
        ? `Data do traslado${reqMark}`
        : profile === 'tours'
        ? `Data prevista no destino${reqMark}`
        : `Data de ida${reqMark}`;

    const endLabel =
      profile === 'lodging'
        ? `Check-out (saída)${reqMark}`
        : profile === 'car'
        ? `Data de devolução${reqMark}`
        : `Data de volta${reqMark}`;

    const supportsTripDirection = profile === 'air' || profile === 'package';
    const showEndDate =
      usesDatePair && (!supportsTripDirection || tripType === 'Ida e volta');

    return (
      <div className="space-y-2.5">
        {supportsTripDirection && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#052858]">
              Tipo de viagem
            </span>
            <div
              role="group"
              aria-label="Tipo de viagem"
              className="inline-flex p-1 rounded-xl bg-[#F3F5F6] border border-slate-200"
            >
              {(['Ida e volta', 'Somente ida'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={tripType === option}
                  onClick={() => {
                    markFormStart();
                    setTripType(option);
                    if (option === 'Somente ida') {
                      setReturnDate('');
                      setErrors((prev) => ({ ...prev, returnDate: '' }));
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    tripType === option
                      ? 'bg-[#052858] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#052858]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 ${showEndDate ? 'sm:grid-cols-2' : ''} gap-3`}>
          <div>
            <label
              htmlFor="quote-departure"
              className="flex items-center justify-between gap-2 text-xs font-semibold text-[#052858] mb-1.5"
            >
              <span>{startLabel}</span>
              {isDepartureDateValid && (
                <CheckCircle2
                  className="w-3.5 h-3.5 text-emerald-600 shrink-0 animate-field-valid-pop"
                  aria-hidden="true"
                />
              )}
            </label>
            <div className="relative group">
              <Calendar
                className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                  Boolean(errors.departureDate),
                  isDepartureDateValid,
                  'text-slate-500'
                )}`}
                aria-hidden="true"
              />
              <input
                id="quote-departure"
                type="date"
                min={todayIso}
                disabled={noDatesYet}
                value={noDatesYet ? '' : departureDate}
                onFocus={markFormStart}
                onChange={(e) => {
                  setDepartureDate(e.target.value);
                  if (errors.departureDate) {
                    setErrors((prev) => ({ ...prev, departureDate: '' }));
                  }
                }}
                className={`w-full h-12 pl-10 pr-3 rounded-xl border text-sm text-[#052858] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                  Boolean(errors.departureDate),
                  isDepartureDateValid
                )}`}
              />
            </div>
            {errors.departureDate && (
              <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                {errors.departureDate}
              </p>
            )}
          </div>

          {showEndDate && (
            <div>
              <label
                htmlFor="quote-return"
                className="flex items-center justify-between gap-2 text-xs font-semibold text-[#052858] mb-1.5"
              >
                <span>{endLabel}</span>
                {isReturnDateValid && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-600 shrink-0 animate-field-valid-pop"
                    aria-hidden="true"
                  />
                )}
              </label>
              <div className="relative group">
                <Calendar
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                    Boolean(errors.returnDate),
                    isReturnDateValid,
                    'text-slate-500'
                  )}`}
                  aria-hidden="true"
                />
                <input
                  id="quote-return"
                  type="date"
                  disabled={noDatesYet}
                  min={departureDate || todayIso}
                  value={noDatesYet ? '' : returnDate}
                  onFocus={markFormStart}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    if (errors.returnDate) {
                      setErrors((prev) => ({ ...prev, returnDate: '' }));
                    }
                  }}
                  className={`w-full h-12 pl-10 pr-3 rounded-xl border text-sm text-[#052858] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                    Boolean(errors.returnDate),
                    isReturnDateValid
                  )}`}
                />
              </div>
              {errors.returnDate && (
                <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                  {errors.returnDate}
                </p>
              )}
            </div>
          )}
        </div>

        {formVariant === 'qualified' && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={noDatesYet}
              onChange={(e) => {
                markFormStart();
                setNoDatesYet(e.target.checked);
                if (e.target.checked) {
                  setErrors((prev) => ({
                    ...prev,
                    departureDate: '',
                    returnDate: '',
                  }));
                }
              }}
              className="w-4 h-4 rounded border-slate-300 text-[#052858] focus:ring-[#052858]"
            />
            <span>Ainda não defini as datas</span>
          </label>
        </div>
        )}
      </div>
    );
  };

  const renderPassengerCounters = (showInfants = true) => (
    <div className={`grid ${showInfants ? 'grid-cols-3' : 'grid-cols-2'} gap-2.5`}>
      <div>
        <span className="block text-xs font-semibold text-[#052858] mb-1.5">
          Adultos
        </span>
        <div className="h-12 px-1.5 rounded-xl bg-[#F3F5F6] border border-slate-200 hover:border-slate-300 flex items-center justify-between transition-colors duration-200">
          <button
            type="button"
            aria-label="Diminuir adultos"
            onClick={() => {
              markFormStart();
              setAdults((v) => Math.max(1, v - 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-white active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-tabular text-sm font-semibold text-[#052858] inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" aria-hidden="true" />
            {adults}
          </span>
          <button
            type="button"
            aria-label="Aumentar adultos"
            onClick={() => {
              markFormStart();
              setAdults((v) => Math.min(12, v + 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-white active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-[#052858] mb-1.5">
          Crianças
        </span>
        <div
          className={`h-12 px-1.5 rounded-xl border flex items-center justify-between transition-colors duration-200 ${
            childrenCount > 0
              ? 'bg-white border-[#052858]/30'
              : 'bg-[#F3F5F6] border-slate-200 hover:border-slate-300'
          }`}
        >
          <button
            type="button"
            aria-label="Diminuir crianças"
            onClick={() => {
              markFormStart();
              setChildrenCount((v) => Math.max(0, v - 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-[#F3F5F6] active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-tabular text-sm font-semibold text-[#052858]">
            {childrenCount}
          </span>
          <button
            type="button"
            aria-label="Aumentar crianças"
            onClick={() => {
              markFormStart();
              setChildrenCount((v) => Math.min(8, v + 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-[#F3F5F6] active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showInfants && (
      <div>
        <span className="block text-xs font-semibold text-[#052858] mb-1.5">
          Bebês <span className="text-[10px] font-normal text-slate-500">(colo)</span>
        </span>
        <div
          className={`h-12 px-1.5 rounded-xl border flex items-center justify-between transition-colors duration-200 ${
            infantsCount > 0
              ? 'bg-white border-[#052858]/30'
              : 'bg-[#F3F5F6] border-slate-200 hover:border-slate-300'
          }`}
        >
          <button
            type="button"
            aria-label="Diminuir bebês"
            onClick={() => {
              markFormStart();
              setInfantsCount((v) => Math.max(0, v - 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-[#F3F5F6] active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-tabular text-sm font-semibold text-[#052858]">
            {infantsCount}
          </span>
          <button
            type="button"
            aria-label="Aumentar bebês"
            onClick={() => {
              markFormStart();
              setInfantsCount((v) => Math.min(4, v + 1));
            }}
            className="w-7 h-8 rounded-lg hover:bg-[#F3F5F6] active:scale-90 flex items-center justify-center text-[#052858] transition-all duration-150 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      )}
    </div>
  );

  const renderNameAndPhoneFields = (includeOptionalEmail = false) => (
    <>
      <div>
        <label
          htmlFor="quote-name"
          className="block text-xs font-semibold text-[#052858] mb-1.5"
        >
          Como podemos te chamar? *
        </label>
        <div className="relative group">
          <User
            className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
              Boolean(errors.name),
              isNameValid
            )}`}
            aria-hidden="true"
          />
          <input
            ref={nameInputRef}
            id="quote-name"
            type="text"
            maxLength={100}
            autoComplete="name"
            placeholder="Ex.: Mariana Silva"
            value={name}
            onFocus={markFormStart}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
              Boolean(errors.name),
              isNameValid
            )}`}
          />
          {isNameValid && (
            <CheckCircle2
              className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
              aria-hidden="true"
            />
          )}
        </div>
        {errors.name && (
          <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="quote-phone"
          className="block text-xs font-semibold text-[#052858] mb-1.5"
        >
          Celular / WhatsApp *
        </label>
        <div className="relative group">
          <Phone
            className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
              Boolean(errors.phone),
              isPhoneValid
            )}`}
            aria-hidden="true"
          />
          <input
            id="quote-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(62) 99999-9999"
            value={phone}
            onFocus={markFormStart}
            onChange={(e) => {
              setPhone(maskBrPhone(e.target.value));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
            }}
            className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
              Boolean(errors.phone),
              isPhoneValid
            )}`}
          />
          {isPhoneValid && (
            <CheckCircle2
              className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
              aria-hidden="true"
            />
          )}
        </div>
        {errors.phone && (
          <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
            {errors.phone}
          </p>
        )}
      </div>

      {includeOptionalEmail && (
        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-semibold text-[#052858] mb-1.5"
          >
            E-mail (opcional)
          </label>
          <div className="relative group">
            <Mail
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                Boolean(errors.email),
                isEmailValid
              )}`}
              aria-hidden="true"
            />
            <input
              id="quote-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={120}
              placeholder="seu@email.com"
              value={email}
              onFocus={markFormStart}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: '' }));
                }
              }}
              className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                Boolean(errors.email),
                isEmailValid
              )}`}
            />
            {isEmailValid && (
              <CheckCircle2
                className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                aria-hidden="true"
              />
            )}
          </div>
          {errors.email && (
            <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
              {errors.email}
            </p>
          )}
        </div>
      )}
    </>
  );

  const renderStageSelector = (gridColsClass: string) => (
    <div id="quote-stage-group" className="space-y-3 scroll-mt-24">
      <div className="flex items-center justify-between gap-2">
        <span className="block text-xs font-semibold text-[#052858]">
          Em qual etapa você está? *
        </span>
        {stageIndex !== null && (
          <CheckCircle2
            className="w-3.5 h-3.5 text-emerald-600 shrink-0 animate-field-valid-pop"
            aria-hidden="true"
          />
        )}
      </div>

      <div className={`grid ${gridColsClass} gap-2.5`}>
        {stageOptions.map((option, idx) => {
          const selected = stageIndex === idx;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                markFormStart();
                setStageIndex(selected ? null : idx);
                if (errors.stage) {
                  setErrors((prev) => ({ ...prev, stage: '' }));
                }
              }}
              className={`text-left px-3.5 py-3 rounded-xl border text-xs font-medium leading-snug transition-all duration-200 active:scale-[0.98] cursor-pointer min-h-[54px] flex items-center ${
                selected
                  ? 'bg-[#052858] text-white border-[#052858] shadow-sm'
                  : errors.stage
                  ? 'bg-red-50/40 text-[#052858] border-red-400 hover:border-red-500'
                  : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-[#052858]/40'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {errors.stage && (
        <p role="alert" className="text-xs text-red-700 font-medium">
          {errors.stage}
        </p>
      )}

      {hasExistingQuoteStage && (
        <div className="p-3.5 rounded-xl bg-[#FF9500]/10 border border-[#FF9500]/35 space-y-1.5 animate-field-valid-pop">
          <label
            htmlFor="quote-anchor-price"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#052858]"
          >
            <Tag className="w-3.5 h-3.5 text-[#9E4F00] shrink-0" aria-hidden="true" />
            <span>
              Qual valor ou condição você já conseguiu? (opcional — nos ajuda a buscar
              melhor)
            </span>
          </label>
          <input
            id="quote-anchor-price"
            type="text"
            maxLength={140}
            placeholder="Ex.: R$ 2.350 ida e volta na LATAM ou pacote por R$ 4.800"
            value={existingQuoteDetails}
            onFocus={markFormStart}
            onChange={(e) => setExistingQuoteDetails(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg border border-[#FF9500]/40 bg-white text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
          />
        </div>
      )}
    </div>
  );

  return (
    <section
      id="cotacao"
      aria-labelledby="quote-form-heading"
      className="relative z-20 -mt-16 sm:-mt-24 px-4 sm:px-6 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-[1140px] mx-auto bg-white rounded-3xl shadow-2xl shadow-[#052858]/12 border border-slate-200/80 overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#052858] via-[#FF9500] to-[#052858]" />

        <div className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-1.5">
                <HeaderIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{meta.eyebrow}</span>
              </div>
              <h2
                id="quote-form-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#052858] tracking-tight"
              >
                {meta.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
                {meta.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 shrink-0">
              <div>
                <span className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                  Como prefere preencher?
                </span>
                <div
                  role="tablist"
                  aria-label="Modo de preenchimento da cotação"
                  className="inline-flex p-1 rounded-xl bg-[#F3F5F6] border border-slate-200 h-11 w-full sm:w-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={formVariant === 'short'}
                    onClick={() => {
                      setFormVariant('short');
                      setNoDatesYet(false);
                      setErrors((prev) => ({
                        ...prev,
                        origin: '',
                        email: '',
                        departureDate: '',
                        returnDate: '',
                        childrenAges: '',
                      }));
                    }}
                    className={`flex-1 sm:flex-none px-3.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      formVariant === 'short'
                        ? 'bg-[#052858] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#052858]'
                    }`}
                  >
                    Simples
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={formVariant === 'qualified'}
                    onClick={() => setFormVariant('qualified')}
                    className={`flex-1 sm:flex-none px-3.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      formVariant === 'qualified'
                        ? 'bg-[#052858] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#052858]'
                    }`}
                  >
                    Completa
                  </button>
                </div>
              </div>

              <div className="w-full sm:w-64">
                <label
                  htmlFor="quote-service"
                  className="block text-[11px] font-semibold text-slate-600 mb-1.5"
                >
                  O que você deseja cotar?
                </label>
                <select
                  id="quote-service"
                  value={selectedService}
                  onChange={(e) => {
                    markFormStart();
                    onServiceChange(e.target.value);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm font-medium text-[#052858] focus:outline-none focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                >
                  <option value="Cotação personalizada (Passagem e viagem)">
                    Passagem aérea / Cotação geral
                  </option>
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.name}>
                      {srv.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
            {/* Honeypot anti-spam invisível */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px overflow-hidden"
            >
              <label htmlFor="quote-website-hp">Não preencha este campo</label>
              <input
                id="quote-website-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {profile === 'miles' ? (
              <div className="space-y-5">
                <div
                  className={`grid grid-cols-1 ${
                    formVariant === 'qualified'
                      ? 'md:grid-cols-2 lg:grid-cols-4'
                      : 'md:grid-cols-3'
                  } gap-4`}
                >
                  {renderNameAndPhoneFields(formVariant === 'qualified')}

                  <div>
                    <label
                      htmlFor="quote-miles-objective"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Qual é o seu objetivo principal com milhas? *
                    </label>
                    <select
                      id="quote-miles-objective"
                      value={milesObjective}
                      onFocus={markFormStart}
                      onChange={(e) => setMilesObjective(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                    >
                      {MILES_OBJECTIVES.map((obj) => (
                        <option key={obj} value={obj}>
                          {obj}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#052858] mb-2">
                    Quais programas ou cartões você já utiliza? (selecione um ou mais)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {MILES_PROGRAMS.map((program) => {
                      const checked = milesPrograms.includes(program);
                      return (
                        <label
                          key={program}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-150 active:scale-[0.98] select-none ${
                            checked
                              ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                              : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-[#052858]/40'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMilesProgram(program)}
                            className="w-4 h-4 rounded border-slate-300 text-[#FF9500] focus:ring-[#FF9500]"
                          />
                          <span>{program}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {formVariant === 'qualified' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-miles-balance"
                        className="block text-xs font-semibold text-[#052858] mb-1.5"
                      >
                        Saldo aproximado de pontos ou milhas
                      </label>
                      <select
                        id="quote-miles-balance"
                        value={milesBalance}
                        onFocus={markFormStart}
                        onChange={(e) => setMilesBalance(e.target.value)}
                        className="w-full h-12 px-4 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                      >
                        {MILES_BALANCES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-miles-trip"
                        className="block text-xs font-semibold text-[#052858] mb-1.5"
                      >
                        Viagem ou destino em mente (opcional)
                      </label>
                      <div className="relative group">
                        <MapPin
                          className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                            false,
                            isMilesTripValid
                          )}`}
                          aria-hidden="true"
                        />
                        <input
                          id="quote-miles-trip"
                          type="text"
                          maxLength={120}
                          placeholder="Ex.: Europa em outubro para 2 pessoas..."
                          value={milesPlannedTrip}
                          onFocus={markFormStart}
                          onChange={(e) => setMilesPlannedTrip(e.target.value)}
                          className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                            false,
                            isMilesTripValid
                          )}`}
                        />
                        {isMilesTripValid && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {formVariant === 'qualified' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {renderNameAndPhoneFields(true)}
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 ${
                    formVariant === 'qualified'
                      ? usesOriginDestination || usesTransferPoints
                        ? 'lg:grid-cols-2'
                        : 'lg:grid-cols-2'
                      : 'lg:grid-cols-4'
                  } gap-4`}
                >
                  {formVariant === 'short' && renderNameAndPhoneFields(false)}

                {(usesOriginDestination || usesTransferPoints || usesCarLocations) && (
                  <div className="relative">
                    <label
                      htmlFor="quote-origin"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      {profile === 'transfer'
                        ? 'Aeroporto ou local de embarque *'
                        : profile === 'car'
                        ? 'Cidade ou aeroporto de retirada *'
                        : 'Cidade ou aeroporto de origem *'}
                    </label>
                    <div className="relative group">
                      <MapPin
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                          Boolean(errors.origin),
                          isOriginValid,
                          'text-slate-500'
                        )}`}
                        aria-hidden="true"
                      />
                      <input
                        id="quote-origin"
                        type="text"
                        maxLength={120}
                        autoComplete="off"
                        placeholder={
                          profile === 'transfer'
                            ? 'Ex.: Aeroporto de Fortaleza (FOR)'
                            : profile === 'car'
                            ? 'Ex.: Recife (REC), Miami ou Gramado'
                            : 'Ex.: Goiânia (GYN) ou São Paulo'
                        }
                        value={origin}
                        onFocus={() => {
                          markFormStart();
                          if (enableAirportAutocomplete) {
                            const matches = searchAirports(origin);
                            setOriginSuggestions(matches);
                            setOpenAutocomplete(matches.length ? 'origin' : null);
                          }
                        }}
                        onBlur={() => {
                          window.setTimeout(() => {
                            setOpenAutocomplete((prev) =>
                              prev === 'origin' ? null : prev
                            );
                          }, 160);
                        }}
                        onChange={(e) => {
                          const val = e.target.value;
                          setOrigin(val);
                          if (errors.origin) setErrors((prev) => ({ ...prev, origin: '' }));
                          if (enableAirportAutocomplete) {
                            const matches = searchAirports(val);
                            setOriginSuggestions(matches);
                            setOpenAutocomplete(matches.length ? 'origin' : null);
                          }
                        }}
                        className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                          Boolean(errors.origin),
                          isOriginValid
                        )}`}
                      />
                      {isOriginValid && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {enableAirportAutocomplete &&
                      openAutocomplete === 'origin' &&
                      originSuggestions.length > 0 && (
                        <div
                          role="listbox"
                          aria-label="Sugestões de aeroporto de origem"
                          className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-h-56 overflow-y-auto"
                        >
                          {originSuggestions.map((opt) => (
                            <button
                              key={opt.iata}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setOrigin(formatAirportLabel(opt));
                                setOpenAutocomplete(null);
                                setErrors((prev) => ({ ...prev, origin: '' }));
                              }}
                              className="w-full px-3 py-2.5 text-left flex items-center gap-2.5 hover:bg-[#F3F5F6] transition-colors cursor-pointer border-b border-slate-100 last:border-b-0"
                            >
                              <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#052858] text-white shrink-0">
                                {opt.iata}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-xs font-semibold text-[#052858] truncate">
                                  {opt.city}
                                </span>
                                <span className="block text-[11px] text-slate-500 truncate">
                                  {opt.name} · {opt.region}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                    {errors.origin && (
                      <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                        {errors.origin}
                      </p>
                    )}
                  </div>
                )}

                {usesSingleDestination && (
                  <div>
                    <label
                      htmlFor="quote-destination"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      {profile === 'lodging'
                        ? 'Cidade ou região da hospedagem *'
                        : profile === 'cruise'
                        ? 'Roteiro ou região do cruzeiro *'
                        : profile === 'tours'
                        ? 'Cidade ou destino dos passeios *'
                        : 'Destino da viagem *'}
                    </label>
                    <div className="relative group">
                      <MapPin
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                          Boolean(errors.destination),
                          isDestinationValid,
                          'text-[#9E4F00]'
                        )}`}
                        aria-hidden="true"
                      />
                      <input
                        id="quote-destination"
                        type="text"
                        maxLength={120}
                        placeholder={
                          profile === 'lodging'
                            ? 'Ex.: Gramado, Maceió, Orlando...'
                            : profile === 'cruise'
                            ? 'Ex.: Costa Brasileira, Caribe, Europa...'
                            : profile === 'tours'
                            ? 'Ex.: Bonito, Porto de Galinhas, Paris...'
                            : 'Ex.: Europa (Schengen), EUA, América do Sul...'
                        }
                        value={destination}
                        onFocus={markFormStart}
                        onChange={(e) => {
                          setDestination(e.target.value);
                          if (errors.destination) {
                            setErrors((prev) => ({ ...prev, destination: '' }));
                          }
                        }}
                        className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                          Boolean(errors.destination),
                          isDestinationValid
                        )}`}
                      />
                      {isDestinationValid && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {errors.destination && (
                      <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                        {errors.destination}
                      </p>
                    )}
                  </div>
                )}

                {(usesOriginDestination || usesTransferPoints) && (
                  <div className="relative">
                    <label
                      htmlFor="quote-destination"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      {profile === 'transfer'
                        ? 'Hotel ou endereço de destino *'
                        : 'Cidade ou aeroporto de destino *'}
                    </label>
                    <div className="relative group">
                      <MapPin
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                          Boolean(errors.destination),
                          isDestinationValid,
                          'text-[#9E4F00]'
                        )}`}
                        aria-hidden="true"
                      />
                      <input
                        id="quote-destination"
                        type="text"
                        maxLength={120}
                        autoComplete="off"
                        placeholder={
                          profile === 'transfer'
                            ? 'Ex.: Resort em Porto de Galinhas'
                            : selectedService === 'Passagens aéreas internacionais'
                            ? 'Ex.: Orlando, Lisboa, Paris, Cancún...'
                            : 'Ex.: Maceió, Natal, Porto Seguro...'
                        }
                        value={destination}
                        onFocus={() => {
                          markFormStart();
                          if (enableAirportAutocomplete) {
                            const matches = searchAirports(destination);
                            setDestSuggestions(matches);
                            setOpenAutocomplete(matches.length ? 'destination' : null);
                          }
                        }}
                        onBlur={() => {
                          window.setTimeout(() => {
                            setOpenAutocomplete((prev) =>
                              prev === 'destination' ? null : prev
                            );
                          }, 160);
                        }}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDestination(val);
                          if (errors.destination) {
                            setErrors((prev) => ({ ...prev, destination: '' }));
                          }
                          if (enableAirportAutocomplete) {
                            const matches = searchAirports(val);
                            setDestSuggestions(matches);
                            setOpenAutocomplete(matches.length ? 'destination' : null);
                          }
                        }}
                        className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                          Boolean(errors.destination),
                          isDestinationValid
                        )}`}
                      />
                      {isDestinationValid && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {enableAirportAutocomplete &&
                      openAutocomplete === 'destination' &&
                      destSuggestions.length > 0 && (
                        <div
                          role="listbox"
                          aria-label="Sugestões de aeroporto de destino"
                          className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-h-56 overflow-y-auto"
                        >
                          {destSuggestions.map((opt) => (
                            <button
                              key={opt.iata}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setDestination(formatAirportLabel(opt));
                                setOpenAutocomplete(null);
                                setErrors((prev) => ({ ...prev, destination: '' }));
                              }}
                              className="w-full px-3 py-2.5 text-left flex items-center gap-2.5 hover:bg-[#F3F5F6] transition-colors cursor-pointer border-b border-slate-100 last:border-b-0"
                            >
                              <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#052858] text-white shrink-0">
                                {opt.iata}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-xs font-semibold text-[#052858] truncate">
                                  {opt.city}
                                </span>
                                <span className="block text-[11px] text-slate-500 truncate">
                                  {opt.name} · {opt.region}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                    {errors.destination && (
                      <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                        {errors.destination}
                      </p>
                    )}
                  </div>
                )}

                {profile === 'lodging' && (
                  <div>
                    <label
                      htmlFor="quote-lodging-type"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Tipo de hospedagem desejada
                    </label>
                    <select
                      id="quote-lodging-type"
                      value={lodgingType}
                      onFocus={markFormStart}
                      onChange={(e) => setLodgingType(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                    >
                      {LODGING_TYPES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {profile === 'cruise' && (
                  <div>
                    <label
                      htmlFor="quote-cruise-port"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Porto de embarque preferido (opcional)
                    </label>
                    <div className="relative group">
                      <Ship
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                          false,
                          isCruisePortValid
                        )}`}
                        aria-hidden="true"
                      />
                      <input
                        id="quote-cruise-port"
                        type="text"
                        maxLength={80}
                        placeholder="Ex.: Santos, Rio de Janeiro, Miami ou Indiferente"
                        value={cruisePort}
                        onFocus={markFormStart}
                        onChange={(e) => setCruisePort(e.target.value)}
                        className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                          false,
                          isCruisePortValid
                        )}`}
                      />
                      {isCruisePortValid && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                )}

                {profile === 'tours' && (
                  <div>
                    <label
                      htmlFor="quote-tours-interest"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Passeios ou ingressos de interesse *
                    </label>
                    <div className="relative group">
                      <Compass
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ${getIconTone(
                          Boolean(errors.toursInterest),
                          isToursValid
                        )}`}
                        aria-hidden="true"
                      />
                      <input
                        id="quote-tours-interest"
                        type="text"
                        maxLength={120}
                        placeholder="Ex.: Passeio de barco, parques, city tour..."
                        value={toursInterest}
                        onFocus={markFormStart}
                        onChange={(e) => {
                          setToursInterest(e.target.value);
                          if (errors.toursInterest) {
                            setErrors((prev) => ({ ...prev, toursInterest: '' }));
                          }
                        }}
                        className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                          Boolean(errors.toursInterest),
                          isToursValid
                        )}`}
                      />
                      {isToursValid && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {errors.toursInterest && (
                      <p role="alert" className="text-xs text-red-700 mt-1 font-medium">
                        {errors.toursInterest}
                      </p>
                    )}
                  </div>
                )}

                {profile === 'car' && (
                  <div>
                    <label
                      htmlFor="quote-car-category"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Categoria do veículo
                    </label>
                    <select
                      id="quote-car-category"
                      value={carCategory}
                      onFocus={markFormStart}
                      onChange={(e) => setCarCategory(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                    >
                      {CAR_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {profile === 'insurance' && (
                  <div>
                    <label
                      htmlFor="quote-insurance-profile"
                      className="block text-xs font-semibold text-[#052858] mb-1.5"
                    >
                      Tipo de cobertura / perfil
                    </label>
                    <select
                      id="quote-insurance-profile"
                      value={insuranceProfile}
                      onFocus={markFormStart}
                      onChange={(e) => setInsuranceProfile(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858] focus:ring-2 focus:ring-[#052858]/15"
                    >
                      {INSURANCE_PROFILES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                </div>
              </div>
            )}

            {/* LINHA 2 — DETALHES ESPECÍFICOS DO SERVIÇO */}
            {profile !== 'miles' && (
              <>
                {formVariant === 'qualified' ? (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                      {profile === 'lodging' && (
                        <div className="lg:col-span-3">
                          <label
                            htmlFor="quote-lodging-board"
                            className="block text-xs font-semibold text-[#052858] mb-1.5"
                          >
                            Regime de alimentação
                          </label>
                          <select
                            id="quote-lodging-board"
                            value={lodgingBoard}
                            onFocus={markFormStart}
                            onChange={(e) => setLodgingBoard(e.target.value)}
                            className="w-full h-12 px-3.5 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858]"
                          >
                            {LODGING_BOARDS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {profile === 'cruise' && (
                        <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="quote-cruise-duration"
                              className="block text-xs font-semibold text-[#052858] mb-1.5"
                            >
                              Duração
                            </label>
                            <select
                              id="quote-cruise-duration"
                              value={cruiseDuration}
                              onFocus={markFormStart}
                              onChange={(e) => setCruiseDuration(e.target.value)}
                              className="w-full h-12 px-3 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858]"
                            >
                              {CRUISE_DURATIONS.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-cruise-cabin"
                              className="block text-xs font-semibold text-[#052858] mb-1.5"
                            >
                              Cabine
                            </label>
                            <select
                              id="quote-cruise-cabin"
                              value={cruiseCabin}
                              onFocus={markFormStart}
                              onChange={(e) => setCruiseCabin(e.target.value)}
                              className="w-full h-12 px-3 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858]"
                            >
                              {CRUISE_CABINS.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {profile === 'transfer' && (
                        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="quote-transfer-type"
                              className="block text-xs font-semibold text-[#052858] mb-1.5"
                            >
                              Tipo de traslado
                            </label>
                            <select
                              id="quote-transfer-type"
                              value={transferType}
                              onFocus={markFormStart}
                              onChange={(e) => setTransferType(e.target.value)}
                              className="w-full h-12 px-3 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858]"
                            >
                              {TRANSFER_TYPES.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-transfer-mode"
                              className="block text-xs font-semibold text-[#052858] mb-1.5"
                            >
                              Modalidade
                            </label>
                            <select
                              id="quote-transfer-mode"
                              value={transferMode}
                              onFocus={markFormStart}
                              onChange={(e) => setTransferMode(e.target.value)}
                              className="w-full h-12 px-3 rounded-xl bg-[#F3F5F6] border border-slate-200 text-sm text-[#052858] focus:outline-none focus:bg-white focus:border-[#052858]"
                            >
                              {TRANSFER_MODES.map((m) => (
                                <option key={m} value={m}>
                                  {m}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {profile === 'car' && (
                        <div className="lg:col-span-3">
                          <label
                            htmlFor="quote-car-return-place"
                            className="block text-xs font-semibold text-[#052858] mb-1.5"
                          >
                            Local de devolução
                          </label>
                          <div className="relative group">
                            <input
                              id="quote-car-return-place"
                              type="text"
                              maxLength={100}
                              placeholder="Mesmo local da retirada"
                              value={carReturnPlace}
                              onFocus={markFormStart}
                              onChange={(e) => setCarReturnPlace(e.target.value)}
                              className={`w-full h-12 pl-3.5 pr-9 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                                false,
                                isCarReturnValid
                              )}`}
                            />
                            {isCarReturnValid && (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>
                      )}

                      {profile === 'insurance' && (
                        <div className="lg:col-span-3">
                          <label
                            htmlFor="quote-insurance-ages"
                            className="block text-xs font-semibold text-[#052858] mb-1.5"
                          >
                            Idades dos viajantes (opcional)
                          </label>
                          <div className="relative group">
                            <input
                              id="quote-insurance-ages"
                              type="text"
                              maxLength={80}
                              placeholder="Ex.: 32, 30 e 6 anos"
                              value={insuranceAges}
                              onFocus={markFormStart}
                              onChange={(e) => setInsuranceAges(e.target.value)}
                              className={`w-full h-12 pl-3.5 pr-9 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all duration-200 ${getInputTone(
                                false,
                                isInsuranceAgesValid
                              )}`}
                            />
                            {isInsuranceAgesValid && (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>
                      )}

                      <div
                        className={
                          profile === 'air' || profile === 'package'
                            ? 'lg:col-span-7'
                            : profile === 'tours'
                            ? 'lg:col-span-7'
                            : profile === 'cruise' || profile === 'transfer'
                            ? 'lg:col-span-4'
                            : 'lg:col-span-5'
                        }
                      >
                        {renderDateSection()}
                      </div>

                      <div
                        className={
                          profile === 'air' || profile === 'package' || profile === 'tours'
                            ? 'lg:col-span-5'
                            : 'lg:col-span-4'
                        }
                      >
                        {renderPassengerCounters()}
                      </div>
                    </div>

                    {childrenCount > 0 && (
                      <div className="p-4 rounded-xl bg-[#F3F5F6] border border-slate-200/80">
                        <p className="text-xs font-semibold text-[#052858] mb-2.5">
                          Idade das crianças na data da viagem (0 a 17 anos) *
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {childrenAges.map((age, index) => {
                            const parsedAge = Number(age.trim());
                            const isValidAge =
                              age.trim() !== '' &&
                              Number.isInteger(parsedAge) &&
                              parsedAge >= 0 &&
                              parsedAge <= 17;

                            return (
                              <div key={index}>
                                <label
                                  htmlFor={`child-age-${index}`}
                                  className="block text-[11px] font-medium text-slate-600 mb-1"
                                >
                                  Criança {index + 1}
                                </label>
                                <div className="relative">
                                  <input
                                    id={`child-age-${index}`}
                                    type="number"
                                    inputMode="numeric"
                                    min={0}
                                    max={17}
                                    step={1}
                                    placeholder="Ex.: 6"
                                    value={age}
                                    onChange={(e) => {
                                      const updated = [...childrenAges];
                                      updated[index] = e.target.value;
                                      setChildrenAges(updated);
                                      if (errors.childrenAges) {
                                        setErrors((prev) => ({ ...prev, childrenAges: '' }));
                                      }
                                    }}
                                    className={`w-full h-10 pl-3 pr-8 rounded-lg border text-sm text-[#052858] focus:outline-none focus:ring-2 transition-all duration-200 ${
                                      isValidAge
                                        ? 'bg-emerald-50/40 border-emerald-500/80 focus:bg-white focus:border-emerald-600 focus:ring-emerald-500/20'
                                        : 'bg-white border-slate-200 focus:border-[#052858] focus:ring-[#052858]/15'
                                    }`}
                                  />
                                  {isValidAge && (
                                    <CheckCircle2
                                      className="w-3.5 h-3.5 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none animate-field-valid-pop"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {errors.childrenAges && (
                          <p role="alert" className="text-xs text-red-700 mt-2 font-medium">
                            {errors.childrenAges}
                          </p>
                        )}
                      </div>
                    )}

                    {/* SERVIÇOS ADICIONAIS E PREFERÊNCIAS (ALINHADO AO FORMULÁRIO DO SISTEMA) */}
                    <div className="pt-1 space-y-2.5">
                      <span className="block text-xs font-semibold text-[#052858]">
                        Serviços adicionais e preferências (opcional)
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                        {EXTRA_CRM_SERVICES.map((srv) => {
                          const checked = extraServices.includes(srv);
                          const SrvIcon =
                            srv === 'Hospedagem'
                              ? Hotel
                              : srv === 'Transporte'
                              ? Bus
                              : srv === 'Passeios'
                              ? Compass
                              : ShieldPlus;

                          return (
                            <label
                              key={srv}
                              className={`flex items-center gap-2 px-3 h-12 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-150 select-none ${
                                checked
                                  ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                                  : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-[#052858]/40'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleExtraService(srv)}
                                className="w-4 h-4 rounded border-slate-300 text-[#FF9500] focus:ring-[#FF9500] shrink-0"
                              />
                              <SrvIcon className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                              <span className="truncate">{srv}</span>
                            </label>
                          );
                        })}

                        {(profile === 'air' || profile === 'package') && (
                          <label
                            className={`flex items-center gap-2 px-3 h-12 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-150 select-none ${
                              checkedBaggage
                                ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                                : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-[#052858]/40'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checkedBaggage}
                              onChange={(e) => {
                                markFormStart();
                                setCheckedBaggage(e.target.checked);
                              }}
                              className="w-4 h-4 rounded border-slate-300 text-[#FF9500] focus:ring-[#FF9500] shrink-0"
                            />
                            <Luggage className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                            <span className="truncate">Bagagem desp.</span>
                          </label>
                        )}

                        {(profile === 'air' || profile === 'package' || profile === 'lodging') && (
                          <label
                            className={`flex items-center gap-2 px-3 h-12 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-150 select-none ${
                              flexibleDates
                                ? 'bg-[#052858] text-white border-[#052858] shadow-xs'
                                : 'bg-[#F3F5F6] text-[#052858] border-slate-200 hover:border-[#052858]/40'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={flexibleDates}
                              onChange={(e) => {
                                markFormStart();
                                setFlexibleDates(e.target.checked);
                              }}
                              className="w-4 h-4 rounded border-slate-300 text-[#FF9500] focus:ring-[#FF9500] shrink-0"
                            />
                            <CalendarClock className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                            <span className="truncate">Datas flexíveis</span>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* MODO RÁPIDO (30s) PARA SERVIÇOS DE VIAGEM */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7">{renderDateSection()}</div>
                    <div className="lg:col-span-5">
                      {usesPassengers && renderPassengerCounters(false)}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ETAPA ATUAL (OBRIGATÓRIA) E OBSERVAÇÕES (MODO COMPLETO OU MILHAS) */}
            {(formVariant === 'qualified' || profile === 'miles') && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
                <div
                  className={
                    formVariant === 'qualified' ? 'lg:col-span-8' : 'lg:col-span-12'
                  }
                >
                  {renderStageSelector('grid-cols-1 sm:grid-cols-2 lg:grid-cols-4')}
                </div>

                {formVariant === 'qualified' && (
                  <div className="lg:col-span-4">
                    <label
                      htmlFor="quote-notes"
                      className="flex items-center justify-between gap-2 text-xs font-semibold text-[#052858] mb-2"
                    >
                      <span>Observações adicionais (opcional)</span>
                      {isNotesValid && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 shrink-0 animate-field-valid-pop"
                          aria-hidden="true"
                        />
                      )}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      maxLength={500}
                      placeholder={meta.notesPlaceholder}
                      value={notes}
                      onFocus={markFormStart}
                      onChange={(e) => setNotes(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#052858] placeholder:text-slate-400 focus:outline-none focus:ring-2 resize-none transition-all duration-200 ${getInputTone(
                        false,
                        isNotesValid
                      )}`}
                    />
                  </div>
                )}
              </div>
            )}

            {isUrgentStage && (
              <div className="rounded-xl bg-[#FF9500]/10 border border-[#FF9500]/35 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#052858]">
                <span>
                  <strong>Atendimento prioritário:</strong> envie abaixo com prioridade
                  ou fale direto no WhatsApp ({SITE_CONFIG.company.businessHours}).
                </span>
                <a
                  href={directUrgentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { origin: 'quote_form_urgency_link' })
                  }
                  className="inline-flex items-center gap-1 font-display font-bold text-[#9E4F00] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Abrir WhatsApp urgente</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {Object.values(errors).some(Boolean) && (
              <div
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs text-red-800 shadow-xs flex items-start gap-2.5 animate-field-valid-pop"
              >
                <AlertCircle
                  className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-semibold text-red-900">
                    Falta preencher alguns campos obrigatórios para enviar:
                  </p>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1">
                    {(
                      [
                        { key: 'name', id: 'quote-name' },
                        { key: 'phone', id: 'quote-phone' },
                        { key: 'email', id: 'quote-email' },
                        { key: 'origin', id: 'quote-origin' },
                        { key: 'destination', id: 'quote-destination' },
                        { key: 'toursInterest', id: 'quote-tours-interest' },
                        { key: 'departureDate', id: 'quote-departure' },
                        { key: 'returnDate', id: 'quote-return' },
                        { key: 'childrenAges', id: 'child-age-0' },
                        { key: 'stage', id: 'quote-stage-group' },
                      ] as const
                    )
                      .filter((item) => Boolean(errors[item.key]))
                      .map((item) => (
                        <li key={item.key}>
                          <button
                            type="button"
                            onClick={() => {
                              const el = document.getElementById(item.id);
                              if (el) {
                                el.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'center',
                                });
                                if (
                                  el instanceof HTMLInputElement ||
                                  el instanceof HTMLTextAreaElement
                                ) {
                                  el.focus({ preventScroll: true });
                                }
                              }
                            }}
                            className="underline decoration-red-400 hover:text-red-950 font-medium text-left cursor-pointer"
                          >
                            • {errors[item.key]}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100">
              <div className="space-y-1.5">
                <div className="flex items-start sm:items-center gap-2 text-xs text-[#052858] font-medium">
                  <UserCheck
                    className="w-4 h-4 text-[#9E4F00] shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>
                    Atendimento humano por Vinícius Moura, Nara Soares Rocha e equipe (
                    {SITE_CONFIG.company.businessHours}).
                  </span>
                </div>
                <div className="flex items-start sm:items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck
                    className="w-4 h-4 text-slate-500 shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>
                    Não pedimos CPF nem dados bancários · PIX, cartão ou link de
                    pagamento após aprovação.
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Ao enviar, você concorda que a RR use seus dados só para preparar
                  sua cotação e falar com você, conforme a{' '}
                  <button
                    type="button"
                    onClick={() => openLegalDoc('privacidade')}
                    className="underline underline-offset-2 hover:text-[#052858] cursor-pointer"
                  >
                    Política de privacidade
                  </button>
                  .
                </p>
              </div>

              <div className="flex flex-col items-stretch sm:items-end gap-1.5 shrink-0">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-7 py-4 min-h-[56px] rounded-xl bg-[#FF9500] hover:bg-[#E58600] disabled:opacity-75 disabled:cursor-wait text-[#052858] font-display font-bold text-[15px] sm:text-base leading-snug tracking-tight shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer sm:whitespace-nowrap text-center"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center justify-center gap-2 text-center">
                      <Loader2 className="w-4 h-4 shrink-0 animate-spin" aria-hidden="true" />
                      <span>ENVIANDO SOLICITAÇÃO...</span>
                    </span>
                  ) : (
                    <span className="block w-full text-center">
                      <Send
                        className="inline-block align-middle w-4 h-4 mr-2 -mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {profile === 'miles'
                          ? 'SOLICITAR CONSULTORIA NO WHATSAPP'
                          : 'SOLICITAR MINHA COTAÇÃO GRATUITA'}
                      </span>
                    </span>
                  )}
                </button>
                {guardMessage && (
                  <p role="alert" className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-snug">
                    {guardMessage}
                  </p>
                )}
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { origin: 'quote_form_direct_bypass' })
                  }
                  className="text-center sm:text-right text-[11px] font-medium text-slate-600 hover:text-[#052858] underline underline-offset-4 transition-colors"
                >
                  Prefere ir direto ao WhatsApp sem preencher?
                </a>
              </div>
            </div>
          </form>

          {submittedPayload && (
            <div
              ref={successBannerRef}
              role="status"
              aria-live="polite"
              className="mt-6 p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-field-valid-pop"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm sm:text-base font-bold text-emerald-900">
                    {submittedPayload.crmSynced
                      ? 'Sucesso! Sua cotação foi enviada com sucesso.'
                      : 'Sua cotação está pronta para envio no WhatsApp!'}
                  </p>
                  <p className="text-xs sm:text-sm text-emerald-800/90 mt-0.5 leading-relaxed">
                    {submittedPayload.crmSynced
                      ? 'Já recebemos seus dados no nosso sistema de atendimento e abrimos o WhatsApp com sua mensagem pronta. Nossa equipe responderá em breve.'
                      : `Caso o WhatsApp não tenha aberto automaticamente, clique ao lado para finalizar o envio. Atendimento humano de ${SITE_CONFIG.company.businessHours.toLowerCase()}.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-emerald-900 hover:bg-emerald-100/50 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar resumo</span>
                    </>
                  )}
                </button>

                <a
                  href={submittedPayload.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      origin: 'quote_confirmation_fallback',
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors shadow-xs"
                >
                  <span>Abrir no WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  aria-label="Fechar aviso de confirmação"
                  className="w-9 h-9 rounded-lg text-emerald-700 hover:bg-emerald-100 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
