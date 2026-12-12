import { Language } from '../assets/destinations';
import { CAIRO_TOUR_ROUTE } from '../data/cairoTourData';
import { GRAND_EGYPT_TOUR_ROUTE } from '../data/grandEgyptTourData';
import { EGYPT_EXCURSIONS_ROUTE } from '../data/egyptExcursionsData';
import { ISTANBUL_HOLIDAY_ROUTE } from '../data/istanbulHolidayData';
import { EUROPE_BENELUX_HOLIDAY_ROUTE } from '../data/europeBeneluxHolidayData';
import { OMRA_ISTANBUL_ROUTE } from '../data/omraIstanbulData';
import { OMRA_RAJAB_ROUTE } from '../data/omraRajabData';
import { OMRA_CHAABANE_ONLY_ROUTE } from '../data/omraChaabaneData';
import { OMRA_CHAABANE_RAMADAN_ROUTE } from '../data/omraChaabaneRamadanData';
import { OMRA_RAMADAN_ROUTE } from '../data/omraRamadanData';
import { SERVICE_CATEGORY_ROUTES, SERVICE_ID_ROUTES } from '../config/travelSuppliers';

export const CANONICAL_ORIGIN = 'https://goldengrouptravels.com';
export const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/assets/aistudio/Golden_Group_Travel_Logo__1__824306ae.png`;

interface RouteSeoMeta {
  canonicalPath: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  schemaType?: 'WebPage' | 'TouristTrip';
}

const OG_LOCALE_BY_LANG: Record<Language, string> = {
  fr: 'fr_MA',
  ar: 'ar_MA',
  en: 'en_US',
  es: 'es_ES'
};

const HOME_META: RouteSeoMeta = {
  canonicalPath: '/',
  title: {
    fr: 'Golden Group Travels | Agence de Voyages, Omra & Séjours Sur Mesure',
    ar: 'جولدن جروب للسفر | وكالة الأسفار والعمرة والرحلات المنظمة',
    en: 'Golden Group Travels | Your Next Journey Starts Here',
    es: 'Golden Group Travels | Agencia de Viajes, Omra y Circuitos'
  },
  description: {
    fr: 'Vols, hôtels, programmes Hajj & Omra, séjours organisés, circuits et assistance visa depuis Salé et Rabat avec Golden Group Travels.',
    ar: 'تذاكر الطيران، الفنادق، برامج الحج والعمرة، العطلات والجولات السياحية ومرافقة التأشيرات مع وكالة جولدن جروب للسفر.',
    en: 'Curated travel. Seamless planning. Unforgettable places. Flights, Hotels, El Omra, Holidays, and Tours by Golden Group Travels.',
    es: 'Vuelos, hoteles, programas de Omra, vacaciones organizadas, circuitos y asistencia de visados con Golden Group Travels.'
  }
};

const STATIC_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  [SERVICE_CATEGORY_ROUTES.flights]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES.flights,
    title: {
      fr: 'Billets d’Avion & Vols Internationaux | Golden Group Travels',
      ar: 'حجز تذاكر الطيران والرحلات الدولية | جولدن جروب للسفر',
      en: 'Flights & International Air Tickets | Golden Group Travels',
      es: 'Vuelos y Billetes de Avión | Golden Group Travels'
    },
    description: {
      fr: 'Comparez les meilleurs tarifs aériens internationaux et réservez vos vols avec accompagnement personnalisé Golden Group Travels.',
      ar: 'قارن أفضل أسعار تذاكر الطيران الدولية واحجز رحلاتك مع مرافقة وكالة جولدن جروب للسفر.',
      en: 'Compare international flight fares and request personalized air ticketing support with Golden Group Travels.',
      es: 'Compara tarifas aéreas internacionales y solicita asesoramiento personalizado con Golden Group Travels.'
    }
  },
  [SERVICE_CATEGORY_ROUTES.hotels]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES.hotels,
    title: {
      fr: 'Réservation d’Hôtels & Resorts de Luxe | Golden Group Travels',
      ar: 'حجز الفنادق والمنتجعات المختارة | جولدن جروب للسفر',
      en: 'Hotel Reservations & Curated Stays | Golden Group Travels',
      es: 'Reserva de Hoteles y Estancias | Golden Group Travels'
    },
    description: {
      fr: 'Sélection d’hôtels et resorts dans le monde entier, avec options à La Mecque, Médine, Istanbul, Le Caire et en Europe.',
      ar: 'تشكيلة مختارة من الفنادق والمنتجعات حول العالم مع خيارات في مكة والمدينة وإسطنبول والقاهرة وأوروبا.',
      en: 'Handpicked hotels and luxury resorts worldwide, including Makkah, Madinah, Istanbul, Cairo, and European destinations.',
      es: 'Selección de hoteles y resorts en todo el mundo, incluidos La Meca, Medina, Estambul, El Cairo y Europa.'
    }
  },
  [SERVICE_CATEGORY_ROUTES.umrah]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES.umrah,
    title: {
      fr: 'Programmes Hajj & Omra 2026–2027 | Golden Group Travels',
      ar: 'برامج الحج والعمرة 2026–2027 | جولدن جروب للسفر',
      en: 'Hajj & Umrah Packages 2026–2027 | Golden Group Travels',
      es: 'Programas de Hajj y Omra 2026–2027 | Golden Group Travels'
    },
    description: {
      fr: 'Découvrez nos programmes Omra avec Istanbul, Omra Rajab, Omra Chaâbane, Omra Chaâbane & Ramadan et Omra Ramadan au départ du Maroc.',
      ar: 'اكتشف برامج عمرة مع إسطنبول، عمرة رجب، عمرة شعبان، عمرة شعبان رمضان وعمرة رمضان انطلاقاً من المغرب.',
      en: 'Explore our curated Umrah packages from Morocco including Umrah with Istanbul, Rajab, Chaâbane, and Ramadan programs.',
      es: 'Descubre nuestros paquetes de Omra desde Marruecos: Omra con Estambul, Rajab, Chaâbane y Ramadán.'
    }
  },
  [SERVICE_CATEGORY_ROUTES.holidays]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES.holidays,
    title: {
      fr: 'Séjours Organisés & Voyages Sur Mesure | Golden Group Travels',
      ar: 'العطلات المنظمة والرحلات السياحية | جولدن جروب للسفر',
      en: 'Organized Holidays & Travel Packages | Golden Group Travels',
      es: 'Vacaciones Organizadas y Paquetes | Golden Group Travels'
    },
    description: {
      fr: 'Séjours organisés vers l’Égypte, Turquie Istanbul, Europe & Benelux au départ de Casablanca avec Golden Group Travels.',
      ar: 'رحلات سياحية منظمة إلى مصر، تركيا إسطنبول، وأوروبا انطلاقاً من الدار البيضاء مع جولدن جروب للسفر.',
      en: 'Organized holiday packages to Egypt, Turkey Istanbul, and Europe & Benelux departing Casablanca with Golden Group Travels.',
      es: 'Paquetes vacacionales organizados a Egipto, Turquía Estambul y Europa con salida desde Casablanca.'
    }
  },
  [SERVICE_CATEGORY_ROUTES.tours]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES.tours,
    title: {
      fr: 'Circuits Touristiques, Excursions & Activités | Golden Group Travels',
      ar: 'الجولات السياحية والرحلات اليومية والأنشطة | جولدن جروب للسفر',
      en: 'Guided Tours, Excursions & Activities | Golden Group Travels',
      es: 'Circuitos Turísticos, Excursiones y Actividades | Golden Group Travels'
    },
    description: {
      fr: 'Circuits guidés en Égypte, excursions privées, croisières sur le Nil, billets d’attractions et expériences culturelles sur mesure.',
      ar: 'جولات سياحية في مصر، رحلات نيلية، تذاكر معالم وأنشطة وتجارب ثقافية متكاملة.',
      en: 'Guided Egypt tours, Nile cruises, private excursions, and curated attractions worldwide.',
      es: 'Circuitos guiados en Egipto, cruceros por el Nilo, excursiones privadas y entradas a atracciones.'
    }
  },
  [SERVICE_CATEGORY_ROUTES['car-transfers']]: {
    canonicalPath: SERVICE_CATEGORY_ROUTES['car-transfers'],
    title: {
      fr: 'Location de Voitures & Transferts Aéroport | Golden Group Travels',
      ar: 'تأجير السيارات وتوصيل المطار | جولدن جروب للسفر',
      en: 'Car Rentals & Private Airport Transfers | Golden Group Travels',
      es: 'Alquiler de Coches y Traslados al Aeropuerto | Golden Group Travels'
    },
    description: {
      fr: 'Comparez les locations de voitures et réservez vos transferts aéroport privés dans le monde entier avec Golden Group Travels.',
      ar: 'قارن عروض تأجير السيارات واحجز خدمات توصيل المطار الخاصة حول العالم مع جولدن جروب للسفر.',
      en: 'Compare worldwide car rentals and book reliable private airport transfers through Golden Group Travels.',
      es: 'Compara alquileres de coches y reserva traslados privados al aeropuerto en todo el mundo.'
    }
  },
  [SERVICE_ID_ROUTES['visa-assistance']]: {
    canonicalPath: SERVICE_ID_ROUTES['visa-assistance'],
    title: {
      fr: 'Assistance Visa & Préparation de Dossier | Golden Group Travels',
      ar: 'مرافقة طلبات التأشيرة وإعداد الملفات | جولدن جروب للسفر',
      en: 'Visa Assistance & Application Support | Golden Group Travels',
      es: 'Asistencia de Visados y Documentación | Golden Group Travels'
    },
    description: {
      fr: 'Préparation de dossier visa Schengen, États-Unis, Canada, Royaume-Uni, Turquie et Égypte avec prise de rendez-vous et suivi.',
      ar: 'مرافقة إعداد ملفات تأشيرة شنغن وأمريكا وكندا وبريطانيا وتركيا ومصر وحجز المواعيد.',
      en: 'Dedicated visa document preparation and appointment coordination for Schengen, US, UK, Canada, Turkey, and Egypt.',
      es: 'Preparación de expedientes de visado Schengen, EE. UU., Reino Unido, Canadá, Turquía y Egipto.'
    }
  },
  [OMRA_ISTANBUL_ROUTE]: {
    canonicalPath: OMRA_ISTANBUL_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Omra avec Istanbul — Programme Combiné | Golden Group Travels',
      ar: 'عمرة مع إسطنبول — برنامج مزدوج | جولدن جروب للسفر',
      en: 'Omra with Istanbul — Combined Package | Golden Group Travels',
      es: 'Omra con Estambul — Programa Combinado | Golden Group Travels'
    },
    description: {
      fr: 'Programme spirituel et culturel combinant Omra à La Mecque et Médine avec séjour à Istanbul, vols et hôtels sélectionnés.',
      ar: 'برنامج متكامل يجمع بين أداء مناسك العمرة في مكة المكرمة والمدينة المنورة وإقامة سياحية في إسطنبول.',
      en: 'Combined spiritual and cultural journey pairing Omra in Makkah & Madinah with curated stays in Istanbul.',
      es: 'Viaje combinado espiritual y cultural con Omra en La Meca y Medina y estancia en Estambul.'
    }
  },
  [OMRA_RAJAB_ROUTE]: {
    canonicalPath: OMRA_RAJAB_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Omra Rajab 2026 / 1448 | Golden Group Travels',
      ar: 'عمرة رجب 2026 / 1448 | جولدن جروب للسفر',
      en: 'Omra Rajab 2026 / 1448 | Golden Group Travels',
      es: 'Omra Rajab 2026 / 1448 | Golden Group Travels'
    },
    description: {
      fr: 'Programme Omra Rajab au départ du Maroc avec hébergement à La Mecque et Médine, vols et encadrement complet.',
      ar: 'برنامج عمرة رجب انطلاقاً من المغرب مع إقامة فندقية في مكة والمدينة ورحلات جوية وتأطير متكامل.',
      en: 'Curated Omra Rajab package from Morocco with Makkah & Madinah hotels, flights, and religious guidance.',
      es: 'Programa de Omra Rajab desde Marruecos con hoteles en La Meca y Medina, vuelos y acompañamiento.'
    }
  },
  [OMRA_CHAABANE_ONLY_ROUTE]: {
    canonicalPath: OMRA_CHAABANE_ONLY_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Omra Chaâbane 2026 / 1448 | Golden Group Travels',
      ar: 'عمرة شعبان 2026 / 1448 | جولدن جروب للسفر',
      en: 'Omra Chaâbane 2026 / 1448 | Golden Group Travels',
      es: 'Omra Chaâbane 2026 / 1448 | Golden Group Travels'
    },
    description: {
      fr: 'Forfaits Omra Chaâbane avec choix d’hôtels à La Mecque et Médine et accompagnement Golden Group Travels.',
      ar: 'باقات عمرة شعبان مع خيارات فندقية في مكة والمدينة ومرافقة متكاملة من جولدن جروب للسفر.',
      en: 'Omra Chaâbane packages featuring flexible hotel tiers in Makkah & Madinah and full travel coordination.',
      es: 'Paquetes de Omra Chaâbane con opciones hoteleras en La Meca y Medina y coordinación completa.'
    }
  },
  [OMRA_CHAABANE_RAMADAN_ROUTE]: {
    canonicalPath: OMRA_CHAABANE_RAMADAN_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Omra Chaâbane & Ramadan 2027 / 1448 | Golden Group Travels',
      ar: 'عمرة شعبان رمضان 2027 / 1448 | جولدن جروب للسفر',
      en: 'Omra Chaâbane & Ramadan 2027 / 1448 | Golden Group Travels',
      es: 'Omra Chaâbane y Ramadán 2027 / 1448 | Golden Group Travels'
    },
    description: {
      fr: 'Vivez la transition bénie entre Chaâbane et Ramadan à La Mecque et Médine avec nos programmes organisés Golden Group Travels.',
      ar: 'عِش الأجواء الروحانية بين شعبان ورمضان في مكة والمدينة مع برامج جولدن جروب للسفر.',
      en: 'Experience the blessed transition from Chaâbane into Ramadan in Makkah & Madinah with organized packages.',
      es: 'Vive la transición entre Chaâbane y Ramadán en La Meca y Medina con nuestros programas organizados.'
    }
  },
  [OMRA_RAMADAN_ROUTE]: {
    canonicalPath: OMRA_RAMADAN_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Omra Ramadan 2027 / 1448 | Golden Group Travels',
      ar: 'عمرة رمضان 2027 / 1448 | جولدن جروب للسفر',
      en: 'Omra Ramadan 2027 / 1448 | Golden Group Travels',
      es: 'Omra Ramadán 2027 / 1448 | Golden Group Travels'
    },
    description: {
      fr: 'Programmes Omra Ramadan 1448 avec hôtels proches des Lieux Saints, vols et assistance dédiée Golden Group Travels.',
      ar: 'برامج عمرة رمضان 1448 مع فنادق قريبة من الحرمين ورحلات جوية ومرافقة متواصلة.',
      en: 'Omra Ramadan 1448 programs offering hotels near the Two Holy Mosques, flights, and dedicated agency support.',
      es: 'Programas de Omra Ramadán 1448 con hoteles cercanos a los Santos Lugares, vuelos y asistencia.'
    }
  },
  [ISTANBUL_HOLIDAY_ROUTE]: {
    canonicalPath: ISTANBUL_HOLIDAY_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Séjour Turquie – Istanbul au départ de Casablanca | Golden Group Travels',
      ar: 'رحلة تركيا – إسطنبول انطلاقاً من الدار البيضاء | جولدن جروب للسفر',
      en: 'Turkey – Istanbul Holiday Package | Golden Group Travels',
      es: 'Vacaciones en Turquía – Estambul | Golden Group Travels'
    },
    description: {
      fr: 'Séjour organisé à Istanbul au départ de Casablanca avec vols, hébergement hôtelier, transferts et excursions.',
      ar: 'رحلة منظمة إلى إسطنبول انطلاقاً من الدار البيضاء تشمل الطيران والإقامة الفندقية والتنقلات.',
      en: 'Organized Istanbul getaway departing Casablanca with flights, curated hotel stays, transfers, and sightseeing.',
      es: 'Viaje organizado a Estambul desde Casablanca con vuelos, alojamiento hotelero y traslados.'
    }
  },
  [EUROPE_BENELUX_HOLIDAY_ROUTE]: {
    canonicalPath: EUROPE_BENELUX_HOLIDAY_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Circuit Europe & Benelux : Paris, Belgique, Pays-Bas | Golden Group Travels',
      ar: 'رحلة أوروبا وبينيلوكس: باريس وبلجيكا وهولندا | جولدن جروب للسفر',
      en: 'Europe & Benelux Tour: Paris, Belgium & Netherlands | Golden Group Travels',
      es: 'Circuito Europa y Benelux: París, Bélgica y Países Bajos | Golden Group Travels'
    },
    description: {
      fr: 'Circuit organisé Paris, Belgique et Pays-Bas au départ de Casablanca avec visites emblématiques et accompagnement.',
      ar: 'جولة سياحية منظمة تشمل باريس وبلجيكا وهولندا انطلاقاً من الدار البيضاء مع مرافقة كاملة.',
      en: 'Organized tour through Paris, Belgium, and the Netherlands departing Casablanca with guided sightseeing.',
      es: 'Circuito organizado por París, Bélgica y Países Bajos saliendo desde Casablanca.'
    }
  },
  [CAIRO_TOUR_ROUTE]: {
    canonicalPath: CAIRO_TOUR_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Le Pouls Charmant du Caire (5J/4N) | Golden Group Travels',
      ar: 'نبض القاهرة الساحرة (5 أيام / 4 ليالٍ) | جولدن جروب للسفر',
      en: 'Charming Cairo Pulse (5D/4N) | Golden Group Travels',
      es: 'El Encanto de El Cairo (5D/4N) | Golden Group Travels'
    },
    description: {
      fr: 'Programme 5 jours / 4 nuits au Caire : Pyramides de Gizeh, Khan El Khalili, Caire islamique, dîner-croisière sur le Nil et visa d’entrée.',
      ar: 'برنامج 5 أيام / 4 ليالٍ في القاهرة: أهرامات الجيزة، خان الخليلي، القاهرة التاريخية وعشاء نيلي مع التأشيرة.',
      en: '5-day Cairo itinerary featuring the Pyramids, Khan El Khalili, Islamic Cairo, Nile dinner cruise, and entry visa.',
      es: 'Programa de 5 días en El Cairo: Pirámides, Khan El Khalili, crucero con cena por el Nilo y visado.'
    }
  },
  [GRAND_EGYPT_TOUR_ROUTE]: {
    canonicalPath: GRAND_EGYPT_TOUR_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'L’Épopée Égyptienne : Le Caire, Croisière Nil & Hurghada (12J/11N)',
      ar: 'حكاية مصر الكبرى: القاهرة ورحلة النيل والغردقة (12 يوماً / 11 ليلة)',
      en: 'Grand Egypt Tale: Cairo, Nile Cruise & Hurghada (12D/11N)',
      es: 'La Gran Epopeya Egipcia: El Cairo, Crucero Nilo y Hurgada (12D/11N)'
    },
    description: {
      fr: 'Itinéraire complet 12 jours / 11 nuits combinant Le Caire, croisière Assouan–Louxor en pension complète, Hurghada et vols intérieurs.',
      ar: 'برنامج متكامل 12 يوماً / 11 ليلة يجمع القاهرة ورحلة نيلية أسوان–الأقصر والغردقة مع الطيران الداخلي.',
      en: 'Complete 12-day Egypt itinerary uniting Cairo, a full-board Aswan–Luxor Nile cruise, Hurghada, and domestic flights.',
      es: 'Itinerario completo de 12 días por El Cairo, crucero Asuán–Lúxor, Hurgada y vuelos internos.'
    }
  },
  [EGYPT_EXCURSIONS_ROUTE]: {
    canonicalPath: EGYPT_EXCURSIONS_ROUTE,
    schemaType: 'TouristTrip',
    title: {
      fr: 'Excursions & Transferts Privés en Égypte | Golden Group Travels',
      ar: 'الرحلات اليومية والتنقلات الخاصة في مصر | جولدن جروب للسفر',
      en: 'Private Egypt Tours & Airport Transfers | Golden Group Travels',
      es: 'Excursiones y Traslados Privados en Egipto | Golden Group Travels'
    },
    description: {
      fr: 'Transferts privés à l’aéroport du Caire et excursions à la journée vers Alexandrie, Louxor, Assouan, Memphis et Saqqarah.',
      ar: 'خدمات توصيل خاصة من مطار القاهرة ورحلات يومية إلى الإسكندرية والأقصر وأسوان وسقارة.',
      en: 'Private Cairo airport transfers and curated day trips to Alexandria, Luxor, Aswan, Memphis, and Saqqara.',
      es: 'Traslados privados en El Cairo y excursiones de un día a Alejandría, Lúxor, Asuán y Saqqara.'
    }
  }
};

function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (!clean) return '/';
  if (clean === '/holidays') return SERVICE_CATEGORY_ROUTES.holidays;
  if (clean === '/assurance') return '/';
  return clean;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attr: 'name' | 'property', key: string): void {
  if (typeof document === 'undefined') return;
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function isVercelAppHost(): boolean {
  if (typeof window === 'undefined' || !window.location) return false;
  return window.location.hostname.toLowerCase().endsWith('.vercel.app');
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolveRouteSeo(pathname: string, lang: Language): {
  canonicalUrl: string;
  title: string;
  description: string;
  schemaType: 'WebPage' | 'TouristTrip';
} {
  const normalized = normalizeRoutePath(pathname);

  if (normalized === '/') {
    return {
      canonicalUrl: `${CANONICAL_ORIGIN}/`,
      title: HOME_META.title[lang],
      description: HOME_META.description[lang],
      schemaType: 'WebPage'
    };
  }

  const staticMeta = STATIC_ROUTE_SEO[normalized];
  if (staticMeta) {
    return {
      canonicalUrl: `${CANONICAL_ORIGIN}${staticMeta.canonicalPath}`,
      title: staticMeta.title[lang],
      description: staticMeta.description[lang],
      schemaType: staticMeta.schemaType ?? 'WebPage'
    };
  }

  return {
    canonicalUrl: `${CANONICAL_ORIGIN}/`,
    title: HOME_META.title[lang],
    description: HOME_META.description[lang],
    schemaType: 'WebPage'
  };
}

function updateStructuredData(
  canonicalUrl: string,
  title: string,
  description: string,
  schemaType: 'WebPage' | 'TouristTrip',
  lang: Language
): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('ggt-structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'ggt-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const orgId = `${CANONICAL_ORIGIN}/#organization`;
  const websiteId = `${CANONICAL_ORIGIN}/#website`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'TravelAgency',
      '@id': orgId,
      name: 'Golden Group Travels',
      alternateName: ['Golden Group Travel', 'جولدن جروب للسفر'],
      url: `${CANONICAL_ORIGIN}/`,
      logo: DEFAULT_OG_IMAGE,
      image: DEFAULT_OG_IMAGE,
      telephone: '+212666484815',
      email: 'Info@goldengrouptravels.com',
      areaServed: ['MA', 'Worldwide'],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+212666484815',
        email: 'Info@goldengrouptravels.com',
        contactType: 'customer service',
        availableLanguage: ['fr', 'ar', 'en', 'es']
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Résidence Salima 3, Immeuble 1, Boutique N°8, Avenue du 6 Novembre, Tabriquet',
        addressLocality: 'Salé',
        postalCode: '11000',
        addressCountry: 'MA'
      },
      sameAs: [
        'https://www.instagram.com/goldengrouptravels/',
        'https://www.facebook.com/profile.php?id=61596136568520'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${CANONICAL_ORIGIN}/`,
      name: 'Golden Group Travels',
      alternateName: 'Golden Group Travel',
      inLanguage: ['fr', 'ar', 'en', 'es'],
      publisher: { '@id': orgId }
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId }
    }
  ];

  if (schemaType === 'TouristTrip') {
    graph.push({
      '@type': 'TouristTrip',
      name: title,
      description,
      url: canonicalUrl,
      provider: { '@id': orgId }
    });
  }

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  });
}

export function syncPageSeo(pathname: string, lang: Language): void {
  const { canonicalUrl, title, description, schemaType } = resolveRouteSeo(pathname, lang);
  const previewVercelHost = isVercelAppHost();

  document.title = title;
  upsertCanonicalLink(canonicalUrl);

  upsertMetaTag('name', 'description', description);
  if (previewVercelHost) {
    upsertMetaTag('name', 'robots', 'noindex, nofollow, noarchive');
    upsertMetaTag('name', 'googlebot', 'noindex, nofollow, noarchive');
    upsertMetaTag('name', 'bingbot', 'noindex, nofollow, noarchive');
  } else {
    upsertMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    removeMetaTag('name', 'googlebot');
    removeMetaTag('name', 'bingbot');
  }

  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:site_name', 'Golden Group Travels');
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
  upsertMetaTag('property', 'og:locale', OG_LOCALE_BY_LANG[lang]);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

  updateStructuredData(canonicalUrl, title, description, schemaType, lang);
}
