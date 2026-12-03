import { Language, makkahHaramImg } from '../assets/destinations';

export const OMRA_RAJAB_ROUTE = '/hajj-omra/rajab';
export const OMRA_RAJAB_BACK_ROUTE = '/hajj-omra';

export const OMRA_RAJAB_IMAGES = {
  hero: makkahHaramImg,
  fallbackGradient: 'linear-gradient(135deg, #071429 0%, #1c3557 52%, #d1a847 100%)'
} as const;

export const OMRA_RAJAB_META = {
  coverYearPrinted: '2026 / 1448',
  startingPriceMad: 14500,
  dates: {
    departure: {
      fr: '24 décembre 2026',
      ar: '24 دجنبر 2026',
      en: '24 December 2026',
      es: '24 de diciembre de 2026'
    },
    return: {
      fr: '7 janvier 2027',
      ar: '7 يناير 2027',
      en: '7 January 2027',
      es: '7 de enero de 2027'
    }
  },
  flights: {
    outbound: {
      fr: 'Fès → Médine',
      ar: 'فاس ← المدينة المنورة',
      en: 'Fès → Madinah',
      es: 'Fez → Medina'
    },
    returnFlight: {
      fr: 'Djeddah → Fès',
      ar: 'جدة ← فاس',
      en: 'Jeddah → Fès',
      es: 'Yeda → Fez'
    }
  }
} as const;

export type OmraRajabOptionId = 'option-1' | 'option-2' | 'option-3';
export type OmraRajabRoomType = 'double' | 'triple' | 'quadruple' | 'quintuple';

export const OMRA_RAJAB_ROOM_ORDER: readonly OmraRajabRoomType[] = [
  'double',
  'triple',
  'quadruple',
  'quintuple'
] as const;

export interface OmraRajabOption {
  id: OmraRajabOptionId;
  code: Record<Language, string>;
  title: Record<Language, string>;
  madinahHotel: Record<Language, string>;
  madinahArabicName: string;
  madinahMealNote?: Record<Language, string>;
  makkahHotel: Record<Language, string>;
  makkahArabicName: string;
  makkahMealNote?: Record<Language, string>;
  pricesMad: Record<OmraRajabRoomType, number | null>;
}

export const OMRA_RAJAB_OPTIONS: readonly OmraRajabOption[] = [
  {
    id: 'option-1',
    code: {
      fr: 'Option 1',
      ar: 'الخيار 1',
      en: 'Option 1',
      es: 'Opción 1'
    },
    title: {
      fr: 'Al Mokhtara Group (Médine) & Abraj Al Tayseer (Makkah)',
      ar: 'مجموعة المختارة (المدينة) وأبراج التيسير (مكة)',
      en: 'Al Mokhtara Group (Madinah) & Abraj Al Tayseer (Makkah)',
      es: 'Al Mokhtara Group (Medina) y Abraj Al Tayseer (La Meca)'
    },
    madinahHotel: {
      fr: 'Al Mokhtara Group (مجموعة المختارة)',
      ar: 'مجموعة المختارة',
      en: 'Al Mokhtara Group (مجموعة المختارة)',
      es: 'Al Mokhtara Group (مجموعة المختارة)'
    },
    madinahArabicName: 'مجموعة المختارة',
    makkahHotel: {
      fr: 'Abraj Al Tayseer (أبراج التيسير)',
      ar: 'أبراج التيسير',
      en: 'Abraj Al Tayseer (أبراج التيسير)',
      es: 'Abraj Al Tayseer (أبراج التيسير)'
    },
    makkahArabicName: 'أبراج التيسير',
    pricesMad: {
      double: 18000,
      triple: 16500,
      quadruple: 16000,
      quintuple: 14500
    }
  },
  {
    id: 'option-2',
    code: {
      fr: 'Option 2',
      ar: 'الخيار 2',
      en: 'Option 2',
      es: 'Opción 2'
    },
    title: {
      fr: 'Rawabi Al Zahra (Médine) & Taj Park · Petit-déjeuner (Makkah)',
      ar: 'روابي الزهراء (المدينة) وتاج بارك مع الإفطار (مكة)',
      en: 'Rawabi Al Zahra (Madinah) & Taj Park with breakfast (Makkah)',
      es: 'Rawabi Al Zahra (Medina) y Taj Park con desayuno (La Meca)'
    },
    madinahHotel: {
      fr: 'Rawabi Al Zahra (روابي الزهراء)',
      ar: 'روابي الزهراء',
      en: 'Rawabi Al Zahra (روابي الزهراء)',
      es: 'Rawabi Al Zahra (روابي الزهراء)'
    },
    madinahArabicName: 'روابي الزهراء',
    makkahHotel: {
      fr: 'Taj Park (تاج بارك)',
      ar: 'تاج بارك',
      en: 'Taj Park (تاج بارك)',
      es: 'Taj Park (تاج بارك)'
    },
    makkahArabicName: 'تاج بارك',
    makkahMealNote: {
      fr: 'Avec petit-déjeuner',
      ar: 'مع الإفطار',
      en: 'With breakfast',
      es: 'Con desayuno'
    },
    pricesMad: {
      double: 23000,
      triple: 19000,
      quadruple: 18000,
      quintuple: null
    }
  },
  {
    id: 'option-3',
    code: {
      fr: 'Option 3',
      ar: 'الخيار 3',
      en: 'Option 3',
      es: 'Opción 3'
    },
    title: {
      fr: 'Al Shakreen · Petit-déjeuner (Médine) & Al Ebaa · Petit-déjeuner (Makkah)',
      ar: 'الشاكرين مع الإفطار (المدينة) والإباء مع الإفطار (مكة)',
      en: 'Al Shakreen with breakfast (Madinah) & Al Ebaa with breakfast (Makkah)',
      es: 'Al Shakreen con desayuno (Medina) y Al Ebaa con desayuno (La Meca)'
    },
    madinahHotel: {
      fr: 'Al Shakreen (الشاكرين)',
      ar: 'الشاكرين',
      en: 'Al Shakreen (الشاكرين)',
      es: 'Al Shakreen (الشاكرين)'
    },
    madinahArabicName: 'الشاكرين',
    madinahMealNote: {
      fr: 'Avec petit-déjeuner',
      ar: 'مع الإفطار',
      en: 'With breakfast',
      es: 'Con desayuno'
    },
    makkahHotel: {
      fr: 'Al Ebaa (الإباء)',
      ar: 'الإباء',
      en: 'Al Ebaa (الإباء)',
      es: 'Al Ebaa (الإباء)'
    },
    makkahArabicName: 'الإباء',
    makkahMealNote: {
      fr: 'Avec petit-déjeuner',
      ar: 'مع الإفطار',
      en: 'With breakfast',
      es: 'Con desayuno'
    },
    pricesMad: {
      double: 23500,
      triple: 20000,
      quadruple: 19500,
      quintuple: null
    }
  }
] as const;

export interface OmraRajabInclusionItem {
  key: 'visa' | 'guidance' | 'flights' | 'transport' | 'accommodation' | 'ziyarat';
  title: string;
  detail: string;
}

export interface OmraRajabLocaleCopy {
  cardBadge: string;
  title: string;
  arabicTitle: string;
  coverYearBadge: string;
  startingFromLabel: string;
  startingPriceDisplay: string;
  startingPriceBanner: string;
  startingPriceScopeNote: string;
  datesSummary: string;
  flightsLabel: string;
  flightsSummary: string;
  cardSummary: string;
  viewDetailsBtn: string;
  reserveBtn: string;

  backToUmrahLabel: string;
  backToHomeLabel: string;
  heroEyebrow: string;
  departureLabel: string;
  returnLabel: string;

  tableEyebrow: string;
  tableTitle: string;
  tableSubtitle: string;
  colOptionHotels: string;
  madinahCityLabel: string;
  makkahCityLabel: string;

  optionsEyebrow: string;
  optionsTitle: string;
  optionsSubtitle: string;
  roomLabels: Record<OmraRajabRoomType, { name: string; capacity: string }>;
  unavailableLabel: string;
  unavailableDetail: string;
  selectRoomBtn: string;
  selectedRoomBtn: string;

  inclusionsEyebrow: string;
  inclusionsTitle: string;
  inclusionsSubtitle: string;
  inclusions: OmraRajabInclusionItem[];

  conditionsEyebrow: string;
  conditionsTitle: string;
  conditionsList: { key: 'passport' | 'photo' | 'deposit'; title: string; detail: string }[];

  notesEyebrow: string;
  notesTitle: string;
  notesList: { key: 'flights' | 'baggage'; title: string; detail: string }[];

  inquiryEyebrow: string;
  inquiryTitle: string;
  inquirySubtitle: string;
  formOptionLabel: string;
  formRoomLabel: string;
  formTravelersLabel: string;
  formNameLabel: string;
  formNamePlaceholder: string;
  formPhoneLabel: string;
  formPhonePlaceholder: string;
  formNotesLabel: string;
  formNotesPlaceholder: string;
  formSubmitBtn: string;
  formNoAutoConfirm: string;
  errNameRequired: string;
  errPhoneRequired: string;

  quoteEyebrow: string;
  quoteTitle: string;
  quotePerPersonLabel: string;
  quoteGroupSubtotalLabel: string;
  quoteHotelsRecapLabel: string;
  quoteDatesNotice: string;

  readyTitle: string;
  readySubtitle: string;
  readyEditBtn: string;
  readyWhatsappBtn: string;
  advisorLabel: string;
  advisorTitle: string;
  advisorCallLabel: string;
  advisorMapsLabel: string;
}

export const OMRA_RAJAB_COPY: Record<Language, OmraRajabLocaleCopy> = {
  fr: {
    cardBadge: 'Offre A · Omra Rajab 2026 / 1448',
    title: 'Omra Rajab',
    arabicTitle: 'عمرة رجب',
    coverYearBadge: '24 déc. 2026 – 7 janv. 2027',
    startingFromLabel: 'À partir de',
    startingPriceDisplay: '14 500 MAD',
    startingPriceBanner: 'Omra Rajab — À partir de 14 500 MAD / personne',
    startingPriceScopeNote:
      'Tarif par personne en chambre Quintuple (Option 1). 3 formules hôtelières disponibles.',
    datesSummary: '24 décembre 2026 → 7 janvier 2027',
    flightsLabel: 'Vols aller-retour',
    flightsSummary: 'Aller : Fès → Médine · Retour : Djeddah → Fès',
    cardSummary:
      'Départ le 24 décembre 2026 et retour le 7 janvier 2027 avec vols Fès → Médine et Djeddah → Fès. Trois options d’hébergement à Médine et à Makkah, dès 14 500 MAD par personne.',
    viewDetailsBtn: 'Voir les 3 options & tarifs',
    reserveBtn: 'Demander une réservation',

    backToUmrahLabel: 'Retour aux offres Hajj & Omra',
    backToHomeLabel: 'Retour à l’accueil',
    heroEyebrow: 'Offre Officielle Golden Group Travels · Omra Rajab',
    departureLabel: 'Départ · Vol aller',
    returnLabel: 'Retour · Vol retour',

    tableEyebrow: 'Grille Tarifaire Officielle (MAD / personne)',
    tableTitle: 'Comparatif des 3 options hôtelières',
    tableSubtitle:
      'Tous les tarifs ci-dessous sont exprimés en dirhams marocains (MAD) par personne. Cliquez sur un tarif disponible pour mettre à jour votre sélection.',
    colOptionHotels: 'Option & Hôtels',
    madinahCityLabel: 'Médine',
    makkahCityLabel: 'Makkah',

    optionsEyebrow: 'Sélection Interactive',
    optionsTitle: 'Choisissez votre option & votre chambre',
    optionsSubtitle:
      'Comparez les trois formules hôtelières Omra Rajab. La chambre Quintuple est disponible uniquement pour l’Option 1.',
    roomLabels: {
      double: { name: 'Chambre Double', capacity: '2 personnes' },
      triple: { name: 'Chambre Triple', capacity: '3 personnes' },
      quadruple: { name: 'Chambre Quadruple', capacity: '4 personnes' },
      quintuple: { name: 'Chambre Quintuple', capacity: '5 personnes' }
    },
    unavailableLabel: 'Indisponible',
    unavailableDetail: 'Non proposée pour cette option hôtelière',
    selectRoomBtn: 'Choisir cette chambre',
    selectedRoomBtn: 'Chambre sélectionnée',

    inclusionsEyebrow: 'Prestations Incluses',
    inclusionsTitle: 'Le prix comprend',
    inclusionsSubtitle:
      'Les six prestations officielles incluses dans le programme Omra Rajab.',
    inclusions: [
      {
        key: 'visa',
        title: 'Visa',
        detail: 'Traitement et obtention du visa Omra selon les procédures en vigueur.'
      },
      {
        key: 'guidance',
        title: 'Encadrement et accompagnement',
        detail: 'Accompagnement et suivi par l’équipe Golden Group Travels tout au long du séjour.'
      },
      {
        key: 'flights',
        title: 'Vols',
        detail: 'Vol aller Fès → Médine (24 décembre 2026) et vol retour Djeddah → Fès (7 janvier 2027).'
      },
      {
        key: 'transport',
        title: 'Transport',
        detail: 'Transferts terrestres entre les aéroports, Médine et Makkah.'
      },
      {
        key: 'accommodation',
        title: 'Hébergement hôtelier',
        detail: 'Séjour à Médine et à Makkah selon l’option hôtelière sélectionnée (petit-déjeuner inclus selon la formule).'
      },
      {
        key: 'ziyarat',
        title: 'Visites religieuses',
        detail: 'Visites religieuses guidées à Médine et à Makkah.'
      }
    ],

    conditionsEyebrow: 'Conditions d’inscription',
    conditionsTitle: 'Documents requis & formalités',
    conditionsList: [
      {
        key: 'passport',
        title: 'Passeport valide au moins 6 mois',
        detail: 'Le passeport du pèlerin doit disposer d’une validité minimale de six (6) mois.'
      },
      {
        key: 'photo',
        title: 'Photo d’identité sur fond blanc',
        detail: 'Une photographie d’identité récente format passeport sur fond blanc.'
      },
      {
        key: 'deposit',
        title: 'Inscription & confirmation de dossier',
        detail: 'Le dépôt du dossier et les modalités de règlement s’effectuent auprès de notre agence Golden Group Travels à Salé.'
      }
    ],

    notesEyebrow: 'Informations pratiques',
    notesTitle: 'Vols & notes aux voyageurs',
    notesList: [
      {
        key: 'flights',
        title: 'Plan de vol officiel · Départ Fès',
        detail: 'Départ le 24 décembre 2026 (Fès → Médine) et retour le 7 janvier 2027 (Djeddah → Fès).'
      },
      {
        key: 'baggage',
        title: 'Bagages & disponibilité',
        detail: 'L’agence n’est pas responsable de l’excédent de bagages. Les places sont confirmées par ordre d’inscription.'
      }
    ],

    inquiryEyebrow: 'Demande directe · Golden Group Travels Salé',
    inquiryTitle: 'Demander une réservation — Omra Rajab',
    inquirySubtitle:
      'Sélectionnez votre option hôtelière, votre catégorie de chambre et le nombre de voyageurs pour transmettre votre demande sur WhatsApp.',
    formOptionLabel: 'Option hôtelière',
    formRoomLabel: 'Type de chambre',
    formTravelersLabel: 'Nombre de voyageurs',
    formNameLabel: 'Nom complet',
    formNamePlaceholder: 'Votre nom et prénom',
    formPhoneLabel: 'Téléphone / WhatsApp',
    formPhonePlaceholder: '+212 6XX-XXXXXX',
    formNotesLabel: 'Précisions complémentaires',
    formNotesPlaceholder: 'Demandes particulières, questions familiales…',
    formSubmitBtn: 'Préparer ma demande WhatsApp',
    formNoAutoConfirm:
      'Votre demande est transmise directement à notre conseiller pour vérification des disponibilités.',
    errNameRequired: 'Veuillez saisir votre nom complet.',
    errPhoneRequired: 'Veuillez indiquer votre numéro de téléphone ou WhatsApp.',

    quoteEyebrow: 'Tarif Officiel (MAD)',
    quoteTitle: 'Récapitulatif de votre sélection',
    quotePerPersonLabel: 'Tarif officiel par personne',
    quoteGroupSubtotalLabel: 'Total estimé',
    quoteHotelsRecapLabel: 'Hôtels & vols de l’option sélectionnée',
    quoteDatesNotice:
      'Départ : 24 décembre 2026 (Fès → Médine) · Retour : 7 janvier 2027 (Djeddah → Fès).',

    readyTitle: 'Demande prête pour envoi WhatsApp',
    readySubtitle:
      'Appuyez ci-dessous pour envoyer votre sélection avec le tarif exact à Golden Group Travels Salé.',
    readyEditBtn: 'Modifier ma sélection',
    readyWhatsappBtn: 'Envoyer sur WhatsApp (0666-484815)',
    advisorLabel: 'Golden Group Travels · Salé',
    advisorTitle: 'Conseiller Omra Rajab',
    advisorCallLabel: 'Appeler l’agence',
    advisorMapsLabel: 'Localiser sur Google Maps'
  },

  ar: {
    cardBadge: 'العرض أ · عمرة رجب 2026 / 1448',
    title: 'عمرة رجب',
    arabicTitle: 'عمرة رجب',
    coverYearBadge: '24 دجنبر 2026 – 7 يناير 2027',
    startingFromLabel: 'ابتداءً من',
    startingPriceDisplay: '14,500 درهم',
    startingPriceBanner: 'عمرة رجب — ابتداءً من 14,500 درهم / للشخص',
    startingPriceScopeNote:
      'السعر للشخص الواحد في الغرفة الخماسية (الخيار 1). تتوفر 3 باقات فندقية.',
    datesSummary: '24 دجنبر 2026 ← 7 يناير 2027',
    flightsLabel: 'رحلات الطيران',
    flightsSummary: 'الذهاب: فاس ← المدينة المنورة · العودة: جدة ← فاس',
    cardSummary:
      'الانطلاق يوم 24 دجنبر 2026 والعودة يوم 7 يناير 2027 عبر رحلة الذهاب فاس ← المدينة المنورة والعودة جدة ← فاس، مع ثلاثة خيارات فندقية ابتداءً من 14,500 درهم للشخص.',
    viewDetailsBtn: 'عرض الخيارات الـ 3 والأسعار',
    reserveBtn: 'طلب حجز',

    backToUmrahLabel: 'العودة إلى عروض الحج والعمرة',
    backToHomeLabel: 'العودة إلى الرئيسية',
    heroEyebrow: 'البرنامج الرسمي لدى Golden Group Travels · عمرة رجب',
    departureLabel: 'تاريخ الذهاب · رحلة الذهاب',
    returnLabel: 'تاريخ العودة · رحلة العودة',

    tableEyebrow: 'جدول الأسعار الرسمي (درهم / للشخص)',
    tableTitle: 'مقارنة الخيارات الفندقية الثلاثة',
    tableSubtitle:
      'جميع الأسعار بالدرهم المغربي للشخص الواحد. اضغط على أي سعر متاح لتحديث اختيارك في نموذج الحجز.',
    colOptionHotels: 'الخيار والفنادق',
    madinahCityLabel: 'المدينة المنورة',
    makkahCityLabel: 'مكة المكرمة',

    optionsEyebrow: 'الاختيار التفاعلي',
    optionsTitle: 'اختر الباقة الفندقية ونوع الغرفة',
    optionsSubtitle:
      'قارن بين الخيارات الثلاثة لبرنامج عمرة رجب. الغرفة الخماسية متوفرة في الخيار 1 فقط.',
    roomLabels: {
      double: { name: 'غرفة ثنائية', capacity: 'شخصان' },
      triple: { name: 'غرفة ثلاثية', capacity: '3 أشخاص' },
      quadruple: { name: 'غرفة رباعية', capacity: '4 أشخاص' },
      quintuple: { name: 'غرفة خماسية', capacity: '5 أشخاص' }
    },
    unavailableLabel: 'غير متوفرة',
    unavailableDetail: 'غير متاحة ضمن هذا الخيار الفندقي',
    selectRoomBtn: 'اختيار هذه الغرفة',
    selectedRoomBtn: 'الغرفة المختارة',

    inclusionsEyebrow: 'الخدمات المشمولة في البرنامج',
    inclusionsTitle: 'السعر يشمل',
    inclusionsSubtitle:
      'الخدمات الست الرسمية المشمولة في برنامج عمرة رجب.',
    inclusions: [
      {
        key: 'visa',
        title: 'التأشيرة',
        detail: 'إجراءات استخراج تأشيرة العمرة وفق الضوابط المعتمدة.'
      },
      {
        key: 'guidance',
        title: 'التأطير والمرافقة',
        detail: 'مرافقة وإشراف متواصل من طرف فريق Golden Group Travels.'
      },
      {
        key: 'flights',
        title: 'الطيران',
        detail: 'رحلة الذهاب فاس ← المدينة المنورة (24 دجنبر 2026) ورحلة العودة جدة ← فاس (7 يناير 2027).'
      },
      {
        key: 'transport',
        title: 'النقل',
        detail: 'التنقلات البرية بين المطارات والمدينة المنورة ومكة المكرمة.'
      },
      {
        key: 'accommodation',
        title: 'الإقامة الفندقية',
        detail: 'الإقامة الفندقية بالمدينة المنورة ومكة المكرمة حسب الخيار المختار (مع الإفطار في الفنادق المحددة).'
      },
      {
        key: 'ziyarat',
        title: 'المزارات الدينية',
        detail: 'زيارات دينية مؤطرة في المدينة المنورة ومكة المكرمة.'
      }
    ],

    conditionsEyebrow: 'شروط التسجيل',
    conditionsTitle: 'الوثائق المطلوبة والتسجيل',
    conditionsList: [
      {
        key: 'passport',
        title: 'جواز سفر صالح لمدة 6 أشهر على الأقل',
        detail: 'يجب ألا تقل صلاحية الجواز عن ستة (6) أشهر.'
      },
      {
        key: 'photo',
        title: 'صورة شمسية بخلفية بيضاء',
        detail: 'مطلوب صورة شخصية حديثة بخلفية بيضاء.'
      },
      {
        key: 'deposit',
        title: 'التسجيل وتأكيد الملف',
        detail: 'يتم إيداع الملف واستكمال إجراءات التسجيل مباشرة لدى وكالة Golden Group Travels بسلا.'
      }
    ],

    notesEyebrow: 'معلومات هامة',
    notesTitle: 'الرحلات وتنبيهات للمعتمرين',
    notesList: [
      {
        key: 'flights',
        title: 'برنامج الرحلات · الانطلاق من فاس',
        detail: 'الذهاب يوم 24 دجنبر 2026 (فاس ← المدينة المنورة) والعودة يوم 7 يناير 2027 (جدة ← فاس).'
      },
      {
        key: 'baggage',
        title: 'الأمتعة وتوافر المقاعد',
        detail: 'الوكالة غير مسؤولة عن الوزن الزائد للأمتعة. تأكيد المقاعد يتم حسب أسبقية التسجيل.'
      }
    ],

    inquiryEyebrow: 'طلب مباشر · وكالة سلا',
    inquiryTitle: 'طلب حجز — عمرة رجب',
    inquirySubtitle:
      'اختر الباقة الفندقية ونوع الغرفة وعدد المسافرين لإرسال طلبك عبر واتساب.',
    formOptionLabel: 'الخيار الفندقي',
    formRoomLabel: 'نوع الغرفة',
    formTravelersLabel: 'عدد المسافرين',
    formNameLabel: 'الاسم الكامل',
    formNamePlaceholder: 'الاسم والنسب',
    formPhoneLabel: 'رقم الهاتف / واتساب',
    formPhonePlaceholder: '+212 6XX-XXXXXX',
    formNotesLabel: 'ملاحظات إضافية',
    formNotesPlaceholder: 'أي استفسارات أو طلبات عائلية إضافية...',
    formSubmitBtn: 'تجهيز طلب الواتساب',
    formNoAutoConfirm:
      'يُرسَل طلبك مباشرة إلى مستشار الوكالة لتأكيد التوافر واستكمال التسجيل.',
    errNameRequired: 'يرجى إدخال الاسم الكامل.',
    errPhoneRequired: 'يرجى إدخال رقم الهاتف أو الواتساب.',

    quoteEyebrow: 'السعر الرسمي (درهم)',
    quoteTitle: 'ملخص اختيارك',
    quotePerPersonLabel: 'السعر الرسمي للشخص',
    quoteGroupSubtotalLabel: 'المجموع التقديري',
    quoteHotelsRecapLabel: 'الفنادق والرحلات للخيار المختار',
    quoteDatesNotice:
      'الذهاب: 24 دجنبر 2026 (فاس ← المدينة المنورة) · العودة: 7 يناير 2027 (جدة ← فاس).',

    readyTitle: 'الطلب جاهز للإرسال عبر واتساب',
    readySubtitle:
      'اضغط أدناه لإرسال اختيارك بالسعر الرسمي إلى فريق Golden Group Travels بسلا.',
    readyEditBtn: 'تعديل الاختيار',
    readyWhatsappBtn: 'إرسال عبر واتساب (0666-484815)',
    advisorLabel: 'Golden Group Travels · سلا',
    advisorTitle: 'مستشار عمرة رجب',
    advisorCallLabel: 'الاتصال بالوكالة',
    advisorMapsLabel: 'الموقع على خرائط Google'
  },

  en: {
    cardBadge: 'Offer A · Omra Rajab 2026 / 1448',
    title: 'Omra Rajab',
    arabicTitle: 'عمرة رجب',
    coverYearBadge: '24 Dec 2026 – 7 Jan 2027',
    startingFromLabel: 'Starting from',
    startingPriceDisplay: '14,500 MAD',
    startingPriceBanner: 'Omra Rajab — From 14,500 MAD / person',
    startingPriceScopeNote:
      'Per-person rate in a Quintuple room (Option 1). 3 hotel packages available.',
    datesSummary: '24 December 2026 → 7 January 2027',
    flightsLabel: 'Round-trip flights',
    flightsSummary: 'Outbound: Fès → Madinah · Return: Jeddah → Fès',
    cardSummary:
      'Departure on 24 December 2026 and return on 7 January 2027 with Fès → Madinah and Jeddah → Fès flights. Three hotel packages in Madinah and Makkah, starting from 14,500 MAD per person.',
    viewDetailsBtn: 'View 3 options & prices',
    reserveBtn: 'Request booking',

    backToUmrahLabel: 'Back to Hajj & Omra offers',
    backToHomeLabel: 'Back to Home',
    heroEyebrow: 'Official Golden Group Travels Offer · Omra Rajab',
    departureLabel: 'Departure · Outbound flight',
    returnLabel: 'Return · Return flight',

    tableEyebrow: 'Official Rate Table (MAD / person)',
    tableTitle: 'Compare all 3 hotel packages',
    tableSubtitle:
      'All prices are in Moroccan dirhams (MAD) per person. Click any available fare to select it for booking.',
    colOptionHotels: 'Option & Hotels',
    madinahCityLabel: 'Madinah',
    makkahCityLabel: 'Makkah',

    optionsEyebrow: 'Interactive Selection',
    optionsTitle: 'Choose your hotel package & room',
    optionsSubtitle:
      'Compare the three official Omra Rajab hotel packages. Quintuple rooms are available on Option 1 only.',
    roomLabels: {
      double: { name: 'Double Room', capacity: '2 travelers' },
      triple: { name: 'Triple Room', capacity: '3 travelers' },
      quadruple: { name: 'Quadruple Room', capacity: '4 travelers' },
      quintuple: { name: 'Quintuple Room', capacity: '5 travelers' }
    },
    unavailableLabel: 'Unavailable',
    unavailableDetail: 'Not offered for this hotel package',
    selectRoomBtn: 'Select this room',
    selectedRoomBtn: 'Selected room',

    inclusionsEyebrow: 'Included Services',
    inclusionsTitle: 'The price includes',
    inclusionsSubtitle:
      'The six official services included in the Omra Rajab package.',
    inclusions: [
      {
        key: 'visa',
        title: 'Visa',
        detail: 'Umrah visa processing in accordance with official requirements.'
      },
      {
        key: 'guidance',
        title: 'Guidance and supervision',
        detail: 'Dedicated accompaniment and supervision by Golden Group Travels.'
      },
      {
        key: 'flights',
        title: 'Flights',
        detail: 'Outbound flight Fès → Madinah (24 December 2026) and return flight Jeddah → Fès (7 January 2027).'
      },
      {
        key: 'transport',
        title: 'Transportation',
        detail: 'Ground transfers between airports, Madinah, and Makkah.'
      },
      {
        key: 'accommodation',
        title: 'Hotel accommodation',
        detail: 'Hotel stays in Madinah and Makkah according to your selected package (breakfast included where indicated).'
      },
      {
        key: 'ziyarat',
        title: 'Religious visits',
        detail: 'Guided religious visits in Madinah and Makkah.'
      }
    ],

    conditionsEyebrow: 'Registration Conditions',
    conditionsTitle: 'Required documents & registration',
    conditionsList: [
      {
        key: 'passport',
        title: 'Passport valid for at least 6 months',
        detail: 'Pilgrim passports must remain valid for a minimum of six months.'
      },
      {
        key: 'photo',
        title: 'Passport photograph with white background',
        detail: 'Recent official passport photo on a plain white background.'
      },
      {
        key: 'deposit',
        title: 'Registration & file confirmation',
        detail: 'File submission and registration terms are completed directly at our Golden Group Travels desk in Salé.'
      }
    ],

    notesEyebrow: 'Important Notes',
    notesTitle: 'Flights & pilgrim advisories',
    notesList: [
      {
        key: 'flights',
        title: 'Official flight routing · Fès departure',
        detail: 'Outbound on 24 December 2026 (Fès → Madinah) and return on 7 January 2027 (Jeddah → Fès).'
      },
      {
        key: 'baggage',
        title: 'Baggage & availability',
        detail: 'The agency is not responsible for excess baggage weight. Seats are confirmed by registration order.'
      }
    ],

    inquiryEyebrow: 'Direct Desk · Golden Group Travels Salé',
    inquiryTitle: 'Request a booking — Omra Rajab',
    inquirySubtitle:
      'Choose your hotel package, room category, and number of travelers to send your booking request via WhatsApp.',
    formOptionLabel: 'Hotel package',
    formRoomLabel: 'Room category',
    formTravelersLabel: 'Number of travelers',
    formNameLabel: 'Full name',
    formNamePlaceholder: 'Your full name',
    formPhoneLabel: 'Phone / WhatsApp',
    formPhonePlaceholder: '+212 6XX-XXXXXX',
    formNotesLabel: 'Additional notes',
    formNotesPlaceholder: 'Family requests or additional questions…',
    formSubmitBtn: 'Prepare WhatsApp inquiry',
    formNoAutoConfirm:
      'Your request is sent directly to our agency desk to verify seat availability.',
    errNameRequired: 'Please enter your full name.',
    errPhoneRequired: 'Please enter your phone or WhatsApp number.',

    quoteEyebrow: 'Official Rate (MAD)',
    quoteTitle: 'Selected package summary',
    quotePerPersonLabel: 'Official rate per person',
    quoteGroupSubtotalLabel: 'Estimated total',
    quoteHotelsRecapLabel: 'Selected hotels & flights',
    quoteDatesNotice:
      'Departure: 24 December 2026 (Fès → Madinah) · Return: 7 January 2027 (Jeddah → Fès).',

    readyTitle: 'Inquiry ready for WhatsApp',
    readySubtitle:
      'Click below to send your selected package and exact price to Golden Group Travels in Salé.',
    readyEditBtn: 'Edit selection',
    readyWhatsappBtn: 'Send via WhatsApp (0666-484815)',
    advisorLabel: 'Golden Group Travels · Salé',
    advisorTitle: 'Omra Rajab desk',
    advisorCallLabel: 'Call agency',
    advisorMapsLabel: 'Locate on Google Maps'
  },

  es: {
    cardBadge: 'Oferta A · Omra Rajab 2026 / 1448',
    title: 'Omra Rajab',
    arabicTitle: 'عمرة رجب',
    coverYearBadge: '24 dic. 2026 – 7 ene. 2027',
    startingFromLabel: 'Desde',
    startingPriceDisplay: '14 500 MAD',
    startingPriceBanner: 'Omra Rajab — Desde 14 500 MAD / persona',
    startingPriceScopeNote:
      'Tarifa por persona en habitación Quíntuple (Opción 1). 3 opciones hoteleras disponibles.',
    datesSummary: '24 de diciembre de 2026 → 7 de enero de 2027',
    flightsLabel: 'Vuelos ida y vuelta',
    flightsSummary: 'Ida: Fez → Medina · Regreso: Yeda → Fez',
    cardSummary:
      'Salida el 24 de diciembre de 2026 y regreso el 7 de enero de 2027 con vuelos Fez → Medina y Yeda → Fez. Tres paquetes hoteleros en Medina y La Meca desde 14 500 MAD por persona.',
    viewDetailsBtn: 'Ver 3 opciones y precios',
    reserveBtn: 'Solicitar reserva',

    backToUmrahLabel: 'Volver a Hajj & Omra',
    backToHomeLabel: 'Volver al inicio',
    heroEyebrow: 'Oferta Oficial Golden Group Travels · Omra Rajab',
    departureLabel: 'Salida · Vuelo de ida',
    returnLabel: 'Regreso · Vuelo de vuelta',

    tableEyebrow: 'Tabla Oficial de Precios (MAD / persona)',
    tableTitle: 'Comparativa de las 3 opciones hoteleras',
    tableSubtitle:
      'Todos los precios están expresados en dírhams marroquíes (MAD) por persona. Haga clic en cualquier tarifa disponible para seleccionarla.',
    colOptionHotels: 'Opción y Hoteles',
    madinahCityLabel: 'Medina',
    makkahCityLabel: 'La Meca',

    optionsEyebrow: 'Selección Interactiva',
    optionsTitle: 'Elija su paquete hotelero y habitación',
    optionsSubtitle:
      'Compare las tres opciones hoteleras de Omra Rajab. La habitación Quíntuple solo está disponible en la Opción 1.',
    roomLabels: {
      double: { name: 'Habitación Doble', capacity: '2 personas' },
      triple: { name: 'Habitación Triple', capacity: '3 personas' },
      quadruple: { name: 'Habitación Cuádruple', capacity: '4 personas' },
      quintuple: { name: 'Habitación Quíntuple', capacity: '5 personas' }
    },
    unavailableLabel: 'No disponible',
    unavailableDetail: 'No disponible para esta opción hotelera',
    selectRoomBtn: 'Elegir esta habitación',
    selectedRoomBtn: 'Habitación elegida',

    inclusionsEyebrow: 'Servicios Incluidos',
    inclusionsTitle: 'El precio incluye',
    inclusionsSubtitle:
      'Los seis servicios oficiales incluidos en el programa Omra Rajab.',
    inclusions: [
      {
        key: 'visa',
        title: 'Visado',
        detail: 'Tramitación del visado de Omra conforme a los requisitos vigentes.'
      },
      {
        key: 'guidance',
        title: 'Acompañamiento y supervisión',
        detail: 'Asistencia y seguimiento del equipo de Golden Group Travels.'
      },
      {
        key: 'flights',
        title: 'Vuelos',
        detail: 'Vuelo de ida Fez → Medina (24 de diciembre de 2026) y vuelta Yeda → Fez (7 de enero de 2027).'
      },
      {
        key: 'transport',
        title: 'Transporte',
        detail: 'Traslados terrestres entre aeropuertos, Medina y La Meca.'
      },
      {
        key: 'accommodation',
        title: 'Alojamiento hotelero',
        detail: 'Estancia en hoteles de Medina y La Meca según la opción elegida (desayuno incluido donde se indica).'
      },
      {
        key: 'ziyarat',
        title: 'Visitas religiosas',
        detail: 'Visitas religiosas guiadas en Medina y La Meca.'
      }
    ],

    conditionsEyebrow: 'Requisitos',
    conditionsTitle: 'Condiciones de inscripción',
    conditionsList: [
      {
        key: 'passport',
        title: 'Pasaporte con validez mínima de 6 meses',
        detail: 'El pasaporte debe tener al menos seis meses de vigencia.'
      },
      {
        key: 'photo',
        title: 'Fotografía con fondo blanco',
        detail: 'Se requiere fotografía tipo pasaporte con fondo blanco.'
      },
      {
        key: 'deposit',
        title: 'Inscripción y confirmación',
        detail: 'La entrega de documentos y formalidades se realiza en nuestra oficina de Salé.'
      }
    ],

    notesEyebrow: 'Información práctica',
    notesTitle: 'Vuelos y notas importantes',
    notesList: [
      {
        key: 'flights',
        title: 'Ruta de vuelos · Salida desde Fez',
        detail: 'Salida el 24 de diciembre de 2026 (Fez → Medina) y regreso el 7 de enero de 2027 (Yeda → Fez).'
      },
      {
        key: 'baggage',
        title: 'Equipaje y disponibilidad',
        detail: 'La agencia no es responsable del exceso de equipaje. Plazas confirmadas por orden de inscripción.'
      }
    ],

    inquiryEyebrow: 'Consulta directa · Salé',
    inquiryTitle: 'Solicitar reserva — Omra Rajab',
    inquirySubtitle:
      'Seleccione su opción hotelera, tipo de habitación y número de viajeros para enviar su solicitud por WhatsApp.',
    formOptionLabel: 'Opción hotelera',
    formRoomLabel: 'Tipo de habitación',
    formTravelersLabel: 'Viajeros',
    formNameLabel: 'Nombre completo',
    formNamePlaceholder: 'Su nombre completo',
    formPhoneLabel: 'Teléfono / WhatsApp',
    formPhonePlaceholder: '+212 6XX-XXXXXX',
    formNotesLabel: 'Notas adicionales',
    formNotesPlaceholder: 'Peticiones familiares o consultas adicionales…',
    formSubmitBtn: 'Preparar solicitud WhatsApp',
    formNoAutoConfirm:
      'Su solicitud se envía directamente a nuestro asesor para confirmar disponibilidad.',
    errNameRequired: 'Por favor ingrese su nombre.',
    errPhoneRequired: 'Por favor ingrese su teléfono.',

    quoteEyebrow: 'Tarifa Oficial (MAD)',
    quoteTitle: 'Resumen de su selección',
    quotePerPersonLabel: 'Tarifa oficial por persona',
    quoteGroupSubtotalLabel: 'Total estimado',
    quoteHotelsRecapLabel: 'Hoteles y vuelos de la opción elegida',
    quoteDatesNotice:
      'Salida: 24 de diciembre de 2026 (Fez → Medina) · Regreso: 7 de enero de 2027 (Yeda → Fez).',

    readyTitle: 'Solicitud lista para WhatsApp',
    readySubtitle:
      'Envíe su selección con el precio exacto a Golden Group Travels.',
    readyEditBtn: 'Modificar selección',
    readyWhatsappBtn: 'Enviar por WhatsApp (0666-484815)',
    advisorLabel: 'Golden Group Travels · Salé',
    advisorTitle: 'Asistencia Omra Rajab',
    advisorCallLabel: 'Llamar a la agencia',
    advisorMapsLabel: 'Ver en Google Maps'
  }
};
