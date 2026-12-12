import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  MapPin,
  Phone,
  Mail,
  ChevronUp,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { BrandLoadingScreen } from './components/BrandLoadingScreen';
import { CinematicPlaneStage } from './components/CinematicPlaneStage';
import { AnimatedServiceMedia } from './components/AnimatedServiceMedia';
import { HERO_CATEGORY_ICONS, SERVICE_ICONS } from './components/ServiceIcons';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServiceRoutePage } from './components/ServiceRoutePage';
import { CairoTourDetailPage } from './components/CairoTourDetailPage';
import { GrandEgyptTourDetailPage } from './components/GrandEgyptTourDetailPage';
import { EgyptExcursionsDetailPage } from './components/EgyptExcursionsDetailPage';
import { IstanbulHolidayDetailPage } from './components/IstanbulHolidayDetailPage';
import { EuropeBeneluxHolidayDetailPage } from './components/EuropeBeneluxHolidayDetailPage';
import { OmraChaabaneRamadanDetailPage } from './components/OmraChaabaneRamadanDetailPage';
import { OmraRamadanDetailPage } from './components/OmraRamadanDetailPage';
import { OmraChaabaneDetailPage } from './components/OmraChaabaneDetailPage';
import { OmraRajabDetailPage } from './components/OmraRajabDetailPage';
import { OmraIstanbulDetailPage } from './components/OmraIstanbulDetailPage';
import { TravelPlannerMapSection } from './components/TravelPlannerMapSection';
import { CAIRO_TOUR_ROUTE } from './data/cairoTourData';
import { GRAND_EGYPT_TOUR_ROUTE } from './data/grandEgyptTourData';
import { EGYPT_EXCURSIONS_ROUTE } from './data/egyptExcursionsData';
import { ISTANBUL_HOLIDAY_ROUTE } from './data/istanbulHolidayData';
import { EUROPE_BENELUX_HOLIDAY_ROUTE } from './data/europeBeneluxHolidayData';
import { OMRA_CHAABANE_RAMADAN_ROUTE } from './data/omraChaabaneRamadanData';
import { OMRA_RAMADAN_ROUTE } from './data/omraRamadanData';
import { OMRA_CHAABANE_ONLY_ROUTE } from './data/omraChaabaneData';
import { OMRA_RAJAB_ROUTE } from './data/omraRajabData';
import { OMRA_ISTANBUL_ROUTE } from './data/omraIstanbulData';
import {
  SEARCH_CATEGORY_ORDER,
  SERVICE_CATEGORY_ROUTES,
  SERVICE_ID_ROUTES,
  SearchCategoryId
} from './config/travelSuppliers';
import { SEARCH_ENGINE_PACKS } from './assets/searchEngineData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
import {
  Language,
  SERVICE_ORDER,
  SERVICE_THEME_MEDIA,
  ServiceId
} from './assets/destinations';
import { SERVICE_PAGE_CHROME } from './assets/servicePagesData';
import { LANGUAGES, translations } from './i18n';
import { trackPageView } from './utils/analytics';
import { syncPageSeo } from './utils/seo';
import { preloadPrimaryHeroImages } from './utils/heroPreload';
import { prefersReducedMotion, pulseSelection3D, setupWindowPopScroll3D } from './utils/tab3DMotion';

const WHATSAPP_PHONE_INTERNATIONAL = '212666484815';
const DISPLAY_PHONE = '0666-484815';
const AGENCY_EMAIL = 'Info@goldengrouptravels.com';
const AGENCY_ADDRESS =
  'Kissariat Salima 3, Immeuble 1, Boutique N° 8, Résidence Salima 3, Hay el Qods, Avenue du 6 Novembre, Salé 11000';
const GOOGLE_MAPS_URL = 'https://share.google/zSUmgcBtIW0vHzmXQ';
const INSTAGRAM_URL =
  'https://www.instagram.com/goldengrouptravels/?utm_source=ig_web_button_share_sheet';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61596136568520';

const WhatsAppIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

interface HashDeepLinkTarget {
  targetPath: string;
  anchorId: string;
}

function normalizeHashAnchor(rawHash: string): string {
  if (!rawHash) return '';
  return rawHash
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/\/+$/, '')
    .trim()
    .toLowerCase();
}

const HASH_DEEP_LINK_MAP: Record<string, HashDeepLinkTarget> = {
  holidays: { targetPath: SERVICE_CATEGORY_ROUTES.holidays, anchorId: 'holidays' },
  sejours: { targetPath: SERVICE_CATEGORY_ROUTES.holidays, anchorId: 'holidays' },
  vacances: { targetPath: SERVICE_CATEGORY_ROUTES.holidays, anchorId: 'holidays' },
  umrah: { targetPath: SERVICE_CATEGORY_ROUTES.umrah, anchorId: 'umrah' },
  'hajj-omra': { targetPath: SERVICE_CATEGORY_ROUTES.umrah, anchorId: 'umrah' },
  omra: { targetPath: SERVICE_CATEGORY_ROUTES.umrah, anchorId: 'umrah' },
  flights: { targetPath: SERVICE_CATEGORY_ROUTES.flights, anchorId: 'flights' },
  vols: { targetPath: SERVICE_CATEGORY_ROUTES.flights, anchorId: 'flights' },
  hotels: { targetPath: SERVICE_CATEGORY_ROUTES.hotels, anchorId: 'hotels' },
  tours: { targetPath: SERVICE_CATEGORY_ROUTES.tours, anchorId: 'tours' },
  'circuits-activites': { targetPath: SERVICE_CATEGORY_ROUTES.tours, anchorId: 'tours' },
  'car-transfers': {
    targetPath: SERVICE_CATEGORY_ROUTES['car-transfers'],
    anchorId: 'car-transfers'
  },
  'voitures-transferts': {
    targetPath: SERVICE_CATEGORY_ROUTES['car-transfers'],
    anchorId: 'car-transfers'
  }
};

const MANAGED_ANCHOR_IDS = new Set([
  'holidays',
  'umrah',
  'flights',
  'hotels',
  'tours',
  'car-transfers',
  'services',
  'planner',
  'contact'
]);

function resolveHashDeepLinkRoute(rawHash: string): HashDeepLinkTarget | null {
  const normalized = normalizeHashAnchor(rawHash);
  return normalized ? HASH_DEEP_LINK_MAP[normalized] ?? null : null;
}

const SeoHeadSync: React.FC<{ pathname: string; lang: Language }> = ({ pathname, lang }) => {
  useEffect(() => {
    syncPageSeo(pathname, lang);
  }, [pathname, lang]);

  return null;
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomeRoute = location.pathname === '/' || location.pathname === '';
  const hashDeepLink = resolveHashDeepLinkRoute(location.hash);
  const normalizedHashAnchor = normalizeHashAnchor(location.hash);
  const isEffectiveHomeRoute = isHomeRoute && !hashDeepLink;

  const [lang, setLang] = useState<Language>('fr');
  const [floatingLangOpen, setFloatingLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activatingCategory, setActivatingCategory] = useState<SearchCategoryId | null>(null);

  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const floatingLangMenuRef = useRef<HTMLDivElement>(null);
  const desktopLangBarRef = useRef<HTMLDivElement>(null);
  const heroNavTimerRef = useRef<number | null>(null);

  const [activeService, setActiveService] = useState<ServiceId>('hotel-reservations');
  const [destinationLocation, setDestinationLocation] = useState('');
  const [hotelName, setHotelName] = useState('');
  const [mapFocusCoords, setMapFocusCoords] = useState<{ lat: number; lng: number }>({
    lat: 21.4225,
    lng: 39.8262
  });

  // Splash plays only on direct homepage entry without a deep-link hash target
  const [showSplash, setShowSplash] = useState(
    () => isEffectiveHomeRoute && !normalizedHashAnchor
  );
  const [heroMediaReady, setHeroMediaReady] = useState(
    () => !(isEffectiveHomeRoute && !normalizedHashAnchor)
  );
  const [heroAnimationReady, setHeroAnimationReady] = useState(
    () => !(isEffectiveHomeRoute && !normalizedHashAnchor)
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Immediately begin fetching & decoding the 3 primary hero images on homepage entry
  useEffect(() => {
    if (isEffectiveHomeRoute) {
      preloadPrimaryHeroImages();
    }
  }, [isEffectiveHomeRoute]);

  const handleHeroMediaReady = useCallback(() => {
    setHeroMediaReady(true);
  }, []);

  const handleSplashStartReveal = useCallback(() => {
    setHeroAnimationReady(true);
  }, []);

  const handleSplashFinished = useCallback(() => {
    setShowSplash(false);
  }, []);

  const t = translations[lang];
  const chrome = SERVICE_PAGE_CHROME[lang];
  const isRtl = t.dir === 'rtl';
  const navCategoryLabels = SEARCH_ENGINE_PACKS[lang].categories;

  const activeNavCategory: SearchCategoryId | null = (() => {
    const p = location.pathname.replace(/\/+$/, '') || '/';
    const directMatch = SEARCH_CATEGORY_ORDER.find(
      (catId) => SERVICE_CATEGORY_ROUTES[catId] === p
    );
    if (directMatch) return directMatch;
    if (
      p === OMRA_ISTANBUL_ROUTE ||
      p === OMRA_RAJAB_ROUTE ||
      p === OMRA_CHAABANE_ONLY_ROUTE ||
      p === OMRA_CHAABANE_RAMADAN_ROUTE ||
      p === OMRA_RAMADAN_ROUTE
    ) {
      return 'umrah';
    }
    if (
      p === ISTANBUL_HOLIDAY_ROUTE ||
      p === EUROPE_BENELUX_HOLIDAY_ROUTE ||
      p === CAIRO_TOUR_ROUTE ||
      p === GRAND_EGYPT_TOUR_ROUTE
    ) {
      return 'holidays';
    }
    if (p === EGYPT_EXCURSIONS_ROUTE) {
      return 'tours';
    }
    return null;
  })();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  // Support direct hash deep links (e.g. /#holidays, /?fbclid=...#holidays, /#umrah) before first paint
  useLayoutEffect(() => {
    const match = resolveHashDeepLinkRoute(location.hash);
    if (!match) return;
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    if (normalizedPath !== match.targetPath || location.hash) {
      navigate(
        {
          pathname: match.targetPath,
          search: location.search,
          hash: ''
        },
        { replace: true }
      );
    }
  }, [location.pathname, location.search, location.hash, navigate]);

  // Support legacy #service/... hashes if bookmarked externally by redirecting to clean URL routes
  useEffect(() => {
    if (window.location.hash.startsWith('#service/')) {
      const legacyId = window.location.hash.slice('#service/'.length) as ServiceId;
      if (SERVICE_ORDER.includes(legacyId)) {
        navigate(SERVICE_ID_ROUTES[legacyId], { replace: true });
      }
    }
  }, [navigate]);

  useEffect(() => {
    trackPageView(location.pathname || '/');
  }, [location.pathname]);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const scrollToId = useCallback((id: string) => {
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const headerEl = document.querySelector('header');
        const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 108;
        const targetTop = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - headerHeight - 16
        );
        window.scrollTo({
          top: targetTop,
          behavior: reduced ? 'auto' : 'smooth'
        });
      }, 65);
    });
  }, []);

  // Snap immediately to top before first paint on clean route changes — NEVER override hash or scrollToId deep links
  useLayoutEffect(() => {
    const state = location.state as { scrollToId?: string } | null;
    if (state?.scrollToId || location.hash) return;
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.style.scrollBehavior = prevBehavior;
  }, [location.pathname, location.state, location.hash]);

  // Reliably align managed hash anchors (e.g. #holidays, #services, #planner) below sticky header after React & GSAP settle
  useEffect(() => {
    const anchorId = normalizeHashAnchor(location.hash);
    if (!anchorId || !MANAGED_ANCHOR_IDS.has(anchorId)) return;

    // Wait for route redirect to finish if hash maps to a dedicated service page
    const deepLink = resolveHashDeepLinkRoute(location.hash);
    if (deepLink && location.pathname !== deepLink.targetPath) return;

    let cancelled = false;
    let userInteracted = false;
    let rafId = 0;
    let settleTimer = 0;
    let lateSettleTimer = 0;
    let attempts = 0;

    const markInteracted = () => {
      userInteracted = true;
    };

    window.addEventListener('wheel', markInteracted, { passive: true, once: true });
    window.addEventListener('touchstart', markInteracted, { passive: true, once: true });
    window.addEventListener('pointerdown', markInteracted, { passive: true, once: true });

    const alignToAnchor = (behavior: ScrollBehavior) => {
      const el = document.getElementById(anchorId);
      if (!el) return false;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 108;
      const extraGap = deepLink ? 0 : 16;
      const targetTop = Math.max(
        0,
        Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight - extraGap)
      );
      const prevBehavior = document.documentElement.style.scrollBehavior;
      if (behavior === 'instant' || behavior === 'auto') {
        document.documentElement.style.scrollBehavior = 'auto';
      }
      window.scrollTo({ top: targetTop, behavior });
      if (behavior === 'instant' || behavior === 'auto') {
        document.documentElement.style.scrollBehavior = prevBehavior;
      }
      return true;
    };

    const waitForElement = () => {
      if (cancelled) return;
      if (alignToAnchor('auto')) {
        // Re-verify after GSAP ScrollTrigger & webfonts settle (desktop & mobile in-app browsers), unless user started scrolling
        settleTimer = window.setTimeout(() => {
          if (!cancelled && !userInteracted) {
            alignToAnchor('auto');
          }
        }, 280);
        lateSettleTimer = window.setTimeout(() => {
          if (!cancelled && !userInteracted) {
            alignToAnchor('auto');
          }
        }, 650);
        return;
      }
      if (++attempts < 90) {
        rafId = window.requestAnimationFrame(waitForElement);
      }
    };

    rafId = window.requestAnimationFrame(waitForElement);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(lateSettleTimer);
      window.removeEventListener('wheel', markInteracted);
      window.removeEventListener('touchstart', markInteracted);
      window.removeEventListener('pointerdown', markInteracted);
    };
  }, [location.pathname, location.hash]);

  // Reset UI drawers on route entry or scroll to requested section when returning to homepage
  useEffect(() => {
    setActivatingCategory(null);
    setFloatingLangOpen(false);
    setMobileMenuOpen(false);
    const state = location.state as { scrollToId?: string } | null;
    if (state?.scrollToId) {
      scrollToId(state.scrollToId);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, location.state, navigate, scrollToId]);

  useEffect(() => {
    return () => {
      if (heroNavTimerRef.current !== null) {
        window.clearTimeout(heroNavTimerRef.current);
      }
    };
  }, []);

  // 3D Pop-up entrance for Mobile Navigation Drawer
  useEffect(() => {
    if (!mobileMenuOpen || !mobileDrawerRef.current || prefersReducedMotion()) return;
    const drawer = mobileDrawerRef.current;
    const items = drawer.querySelectorAll<HTMLElement>('.ggt-drawer-item');
    gsap.killTweensOf([drawer, ...items]);
    gsap.fromTo(
      drawer,
      { opacity: 0, y: -12, scale: 0.985, rotateX: 4, transformPerspective: 1000, transformOrigin: '50% 0%' },
      { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 0.36, ease: 'power3.out', force3D: true, clearProps: 'transform,opacity' }
    );
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { opacity: 0, x: isRtl ? 10 : -10 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.035, delay: 0.04, ease: 'power3.out', force3D: true, clearProps: 'transform,opacity' }
      );
    }
  }, [mobileMenuOpen, isRtl]);

  // 3D Pop-up entrance for Floating Language Menu
  useEffect(() => {
    if (!floatingLangOpen || !floatingLangMenuRef.current || prefersReducedMotion()) return;
    const menu = floatingLangMenuRef.current;
    const options = menu.querySelectorAll<HTMLElement>('button');
    gsap.killTweensOf([menu, ...options]);
    gsap.fromTo(
      menu,
      { opacity: 0, y: 12, scale: 0.94, rotateX: -6, transformPerspective: 1000, transformOrigin: '50% 100%' },
      { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 0.34, ease: 'power3.out', force3D: true, clearProps: 'transform,opacity' }
    );
    if (options.length > 0) {
      gsap.fromTo(
        options,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, delay: 0.04, ease: 'power3.out', force3D: true, clearProps: 'transform,opacity' }
      );
    }
  }, [floatingLangOpen]);

  /**
   * Advanced Bidirectional 3D Window Pop-Out Scroll Choreography (GSAP + ScrollTrigger).
   * - Pops service windows forward out of depth with staggered row emergence & gold bloom.
   * - Reverses smoothly when scrolling up (`onLeaveBack`), with `fastScrollEnd` responsiveness.
   */
  useEffect(() => {
    if (!isEffectiveHomeRoute) return;
    return setupWindowPopScroll3D(document, {
      headings: '.ggt-scroll-heading',
      dividers: '.ggt-scroll-divider',
      cards: '.gsap-service-card-3d, .ggt-footer-reveal',
      refreshDelayMs: 180
    });
  }, [isEffectiveHomeRoute, lang]);

  // Ensure homepage hero animation starts when returning to '/' after direct visit to a sub-route
  useEffect(() => {
    if (isHomeRoute && !showSplash) {
      setHeroAnimationReady(true);
    }
  }, [isHomeRoute, showSplash]);

  const navigateHome = (sectionIdAfter?: string) => {
    setMobileMenuOpen(false);
    if (isHomeRoute) {
      if (sectionIdAfter) {
        scrollToId(sectionIdAfter);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: sectionIdAfter ? { scrollToId: sectionIdAfter } : null });
    }
  };

  const navigateToPlanner = () => {
    setMobileMenuOpen(false);
    if (document.getElementById('planner')) {
      scrollToId('planner');
    } else {
      navigate('/', { state: { scrollToId: 'planner' } });
    }
  };

  const navigateToCategoryRoute = (category: SearchCategoryId) => {
    setMobileMenuOpen(false);
    navigate(SERVICE_CATEGORY_ROUTES[category]);
  };

  const handleHeroCategoryClick = (category: SearchCategoryId) => {
    if (heroNavTimerRef.current !== null) {
      window.clearTimeout(heroNavTimerRef.current);
      heroNavTimerRef.current = null;
    }
    if (prefersReducedMotion()) {
      navigateToCategoryRoute(category);
      return;
    }
    setActivatingCategory(category);
    heroNavTimerRef.current = window.setTimeout(() => {
      heroNavTimerRef.current = null;
      navigateToCategoryRoute(category);
    }, 175);
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    pulseSelection3D(desktopLangBarRef.current);
  };

  const navigateToServiceRoute = (srvId: ServiceId) => {
    setMobileMenuOpen(false);
    setActiveService(srvId);
    setMapFocusCoords(SERVICE_THEME_MEDIA[srvId].defaultCoordinates);
    navigate(SERVICE_ID_ROUTES[srvId]);
  };

  return (
    <>
      <SeoHeadSync pathname={location.pathname} lang={lang} />
      <div
        dir={t.dir}
        lang={lang}
        className={`min-h-screen bg-[#f5ede0] text-[#0b1d3a] flex flex-col ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
      {showSplash && (
        <BrandLoadingScreen
          mediaReady={heroMediaReady}
          onStartReveal={handleSplashStartReveal}
          onFinished={handleSplashFinished}
        />
      )}

      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Full-Viewport 3D GSAP Paper-Cutting Plane Opening Hero with 6 Dedicated Service Links */}
      {isEffectiveHomeRoute && (
        <CinematicPlaneStage
          lang={lang}
          readyToAnimate={heroAnimationReady}
          onHeroMediaReady={handleHeroMediaReady}
          activeCategory={activatingCategory}
          onSelectCategory={handleHeroCategoryClick}
          onExploreBelow={() => scrollToId('services')}
        />
      )}

      {/* Sticky Top Strip + Navigation Bar (Official Logo ONLY + 4 Languages + Verified Info) */}
      <header className="sticky top-0 z-30 bg-[#fbf7ee]/96 border-y border-[#d1a847]/40 shadow-[0_8px_28px_rgba(11,29,58,0.07)]">
        {/* Compact Navy & Gold Contact Strip */}
        <div className="bg-[#0b1d3a] text-[#f5ede0] text-[10px] sm:text-xs border-b border-[#d1a847]/35">
          <div className="max-w-7xl mx-auto px-3 sm:px-8 h-7 sm:h-8 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="text-[#d1a847] hover:text-[#fceda2] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.69 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                  </svg>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram"
                  className="text-[#d1a847] hover:text-[#fceda2] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
              <span className="w-px h-3 bg-[#d1a847]/35 hidden sm:inline-block" />
              <a
                href={`mailto:${AGENCY_EMAIL}`}
                className="flex items-center gap-1.5 text-[#f5ede0]/90 hover:text-[#fceda2] truncate transition-colors"
              >
                <Mail className="w-3 h-3 text-[#d1a847] shrink-0" />
                <span className="truncate">{AGENCY_EMAIL}</span>
              </a>
            </div>

            <a
              href="tel:0666484815"
              className="flex items-center gap-1.5 font-semibold text-[#fceda2] hover:underline whitespace-nowrap shrink-0"
              dir="ltr"
            >
              <Phone className="w-3 h-3 text-[#d1a847]" />
              <span>+212 666-484815</span>
            </a>
          </div>
        </div>

        {/* Main Header Bar: Logo + 6 Hero Service Icons Navigation + 4 Languages Switcher + CTA */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-[68px] sm:h-24 flex items-center justify-between gap-2 sm:gap-3 lg:gap-4">
          <button
            type="button"
            onClick={() => navigateHome()}
            className="focus:outline-none cursor-pointer w-14 h-14 sm:w-16 sm:h-16 xl:w-20 xl:h-20 aspect-square shrink-0 rounded-xl overflow-hidden bg-[#041533] border border-[#d1a847]/55 shadow-md group transition-transform duration-300 hover:scale-105"
            aria-label="Golden Group Travels Home"
          >
            <img
              src="/assets/aistudio/Golden_Group_Travel_Logo__1__824306ae.png"
              alt="Golden Group - Travel Services & Events"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </button>

          <nav
            aria-label="Primary Service Navigation"
            className="hidden lg:flex items-center justify-center gap-2.5 xl:gap-3.5"
          >
            {SEARCH_CATEGORY_ORDER.map((catId) => {
              const TabIcon = HERO_CATEGORY_ICONS[catId];
              const isCurrent = activeNavCategory === catId;
              const routePath = SERVICE_CATEGORY_ROUTES[catId];
              const tabLabel = navCategoryLabels[catId].tabLabel;
              return (
                <a
                  key={catId}
                  href={routePath}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToCategoryRoute(catId);
                  }}
                  aria-label={tabLabel}
                  title={tabLabel}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="group ggt-tab-3d inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d1a847] active:scale-95 shrink-0"
                >
                  <span
                    className={`w-11 h-11 xl:w-12 xl:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 will-change-transform ${
                      isCurrent
                        ? 'ggt-hero-medallion-activate bg-[#132d56] border-[#fceda2] text-[#fceda2] ring-4 ring-[#d1a847]/45 shadow-[0_12px_28px_rgba(209,168,71,0.5)] scale-108 -translate-y-0.5'
                        : 'bg-[#071429]/90 border-[#d1a847]/75 text-[#d1a847] group-hover:border-[#fceda2] group-hover:text-[#fceda2] group-hover:bg-[#0b1d3a] group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-[0_12px_26px_rgba(209,168,71,0.38)] shadow-[0_8px_20px_rgba(7,20,41,0.34)]'
                    }`}
                  >
                    <TabIcon className="ggt-tab-icon w-5 h-5 xl:w-[22px] xl:h-[22px]" />
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop 4 Languages Selector + Primary CTA */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            <div
              ref={desktopLangBarRef}
              className="flex items-center bg-[#ede1ce] border border-[#d1a847]/45 rounded-lg p-1 text-xs gap-1"
            >
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  data-tab-active={lang === item.code ? 'true' : undefined}
                  className={`ggt-tab-3d px-2 py-1 rounded font-semibold cursor-pointer whitespace-nowrap ${
                    lang === item.code
                      ? 'bg-[#0b1d3a] text-[#fceda2] shadow-sm'
                      : 'text-[#0b1d3a]/80 hover:text-[#0b1d3a] hover:bg-[#fcf9f2]'
                  }`}
                  title={item.name}
                >
                  {item.flag} {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={navigateToPlanner}
              className="ggt-btn-3d-return px-3.5 xl:px-4 py-2 rounded-lg bg-[#0b1d3a] text-[#fceda2] hover:bg-[#132d56] border border-[#d1a847]/50 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.curateCta}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="ggt-tab-3d p-2 rounded-lg text-[#0b1d3a] hover:bg-[#ede1ce] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with 4 Languages & 6 Hero Service Links */}
        {mobileMenuOpen && (
          <div
            ref={mobileDrawerRef}
            className="lg:hidden bg-[#fbf7ee] border-t border-[#d1a847]/35 px-5 py-5 space-y-4 shadow-[0_18px_36px_rgba(11,29,58,0.12)]"
          >
            <div className="ggt-drawer-item flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#d1a847]/25">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9a7220]">
                Language / اللغة
              </span>
              <div className="flex items-center bg-[#ede1ce] border border-[#d1a847]/40 rounded-lg p-1 text-xs gap-1">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      handleLanguageChange(item.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`ggt-tab-3d px-2 py-1 rounded font-semibold cursor-pointer ${
                      lang === item.code
                        ? 'bg-[#0b1d3a] text-[#fceda2]'
                        : 'text-[#0b1d3a]/80 hover:text-[#0b1d3a]'
                    }`}
                  >
                    {item.flag} {item.label}
                  </button>
                ))}
              </div>
            </div>

            <nav
              aria-label="Mobile Service Navigation"
              className="grid grid-cols-6 gap-2 justify-items-center py-1"
            >
              {SEARCH_CATEGORY_ORDER.map((catId) => {
                const TabIcon = HERO_CATEGORY_ICONS[catId];
                const isCurrent = activeNavCategory === catId;
                const tabLabel = navCategoryLabels[catId].tabLabel;
                return (
                  <button
                    key={catId}
                    type="button"
                    onClick={() => navigateToCategoryRoute(catId)}
                    aria-label={tabLabel}
                    title={tabLabel}
                    aria-current={isCurrent ? 'page' : undefined}
                    className="group ggt-drawer-item ggt-tab-3d inline-flex items-center justify-center rounded-full cursor-pointer active:scale-95"
                  >
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isCurrent
                          ? 'bg-[#132d56] border-[#fceda2] text-[#fceda2] ring-3 ring-[#d1a847]/45 shadow-[0_8px_20px_rgba(209,168,71,0.45)] scale-105'
                          : 'bg-[#071429]/90 border-[#d1a847]/75 text-[#d1a847] group-hover:border-[#fceda2] group-hover:text-[#fceda2] group-hover:bg-[#0b1d3a] shadow-[0_6px_14px_rgba(7,20,41,0.3)]'
                      }`}
                    >
                      <TabIcon className="w-5 h-5" />
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 bg-cream-paper">
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* Clean Widget-Free Homepage: "Nos Services" Section Connected to Dedicated Routes */}
                <section
                  id="services"
                  className="py-14 sm:py-20 md:py-28 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8"
                >
                  <div className="perspective-1200">
                    <div className="ggt-scroll-heading max-w-3xl mx-auto text-center mb-10 sm:mb-16">
                      <h2 className="font-serif-crest text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0b1d3a] tracking-wide [text-wrap:balance]">
                        {t.servicesSection.title}
                      </h2>
                      <div className="ggt-scroll-divider w-20 h-px bg-[#c59b38]/70 mx-auto mt-6" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-7 items-stretch">
                    {SERVICE_ORDER.map((srvId, idx) => {
                      const srv = t.servicesSection.services[srvId];
                      const Icon = SERVICE_ICONS[srvId];
                      const media = SERVICE_THEME_MEDIA[srvId];
                      const isOmra = srvId === 'hajj-umrah';
                      const indexTag = `0${idx + 1}`;
                      const gridSpanClass =
                        idx < 3
                          ? 'md:col-span-1 lg:col-span-2'
                          : idx === 3
                          ? 'md:col-span-1 lg:col-span-3'
                          : 'md:col-span-2 lg:col-span-3';

                      return (
                        <article
                          key={srvId}
                          id={`service-${srvId}`}
                          className={`gsap-service-card-3d ${gridSpanClass} rounded-2xl overflow-hidden flex flex-col bg-[#fcf9f2] transition-[border-color,box-shadow] duration-200 ${
                            isOmra
                              ? 'border-2 border-[#d1a847] shadow-[0_22px_50px_rgba(11,29,58,0.16)]'
                              : 'border border-[#d1a847]/45 shadow-[0_16px_40px_rgba(11,29,58,0.09)] hover:border-[#c59b38]'
                          }`}
                        >
                          {/* Clickable Animated Photography Header */}
                          <button
                            type="button"
                            onClick={() => navigateToServiceRoute(srvId)}
                            className="relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d1a847]"
                          >
                            <AnimatedServiceMedia
                              src={media.image}
                              alt={srv.headline}
                              fallbackGradient={media.fallbackGradient}
                              variant={idx % 2 === 0 ? 'slow' : 'alt'}
                              aspectClass="aspect-[16/10]"
                            >
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#071429]/90 via-[#0b1d3a]/25 to-transparent"
                              />
                              <div className="absolute bottom-3.5 sm:bottom-4 left-4 sm:left-5 right-4 sm:right-5 flex items-end justify-between gap-3 text-[#fcf9f2]">
                                <div className="min-w-0">
                                  <div className="text-[11px] uppercase tracking-[0.22em] text-[#fceda2] font-semibold tabular-nums">
                                    {indexTag} · {t.servicesSection.provisionTag}
                                  </div>
                                  <h3 className="font-serif-crest text-lg sm:text-2xl font-semibold mt-0.5">
                                    {srv.label}
                                  </h3>
                                </div>
                                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0b1d3a]/95 border border-[#d1a847] text-[#d1a847] flex items-center justify-center shrink-0 shadow-lg">
                                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                </span>
                              </div>
                            </AnimatedServiceMedia>
                          </button>

                          {/* Card Body & Open Dedicated Service Route */}
                          <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                            <div className="space-y-3">
                              <div className="text-sm font-semibold text-[#0b1d3a]">
                                {srv.headline}
                              </div>
                              <p className="text-xs sm:text-sm text-[#2c405e] leading-[1.7]">
                                {srv.description}
                              </p>
                              <ul className="space-y-2 pt-3 border-t border-[#d1a847]/25">
                                {srv.includedDetails.map((detail, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 text-xs text-[#0b1d3a]"
                                  >
                                    <Check className="w-3.5 h-3.5 text-[#c59b38] shrink-0 mt-0.5" />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => navigateToServiceRoute(srvId)}
                              className="ggt-btn-3d-return w-full min-h-[44px] inline-flex items-center justify-center text-center gap-2 px-4 py-3 rounded-xl bg-[#0b1d3a] hover:bg-[#132d56] text-[#fceda2] border border-[#d1a847]/55 text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] leading-snug cursor-pointer"
                            >
                              <span className="whitespace-normal text-center">
                                {chrome.openPageCta} · {srv.label}
                              </span>
                              <ArrowRight
                                className={`ggt-forward-arrow w-3.5 h-3.5 text-[#d1a847] shrink-0 ${
                                  isRtl ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Complementary Quick Access for Circuits & Activités (/circuits-activites) and Voitures & Transferts Aéroport (/voitures-transferts) */}
                  <div className="mt-8 sm:mt-10 pt-7 border-t border-[#d1a847]/35 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {(['tours', 'car-transfers'] as const).map((catId) => {
                      const Icon = HERO_CATEGORY_ICONS[catId];
                      const catMeta = SEARCH_ENGINE_PACKS[lang].categories[catId];
                      return (
                        <button
                          key={catId}
                          type="button"
                          onClick={() => navigateToCategoryRoute(catId)}
                          className="gsap-service-card-3d ggt-btn-3d-return group w-full rounded-2xl p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 text-left rtl:text-right bg-[#fcf9f2] border border-[#d1a847]/45 shadow-[0_12px_30px_rgba(11,29,58,0.07)] hover:border-[#c59b38] cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                            <span className="w-12 h-12 rounded-full bg-[#071429] border-2 border-[#d1a847] text-[#fceda2] flex items-center justify-center shrink-0 shadow-md">
                              <Icon className="ggt-tab-icon w-6 h-6" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] uppercase tracking-[0.16em] text-[#9a7220] font-semibold">
                                {catMeta.shortSub}
                              </div>
                              <div className="font-serif-crest text-base sm:text-lg font-semibold text-[#0b1d3a] leading-snug">
                                {catMeta.tabLabel}
                              </div>
                            </div>
                          </div>
                          <span className="w-full sm:w-auto inline-flex items-center justify-center text-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#0b1d3a] group-hover:bg-[#132d56] text-[#fceda2] border border-[#d1a847]/55 text-[11px] font-semibold uppercase tracking-[0.1em] shrink-0 leading-snug transition-colors">
                            <span>{chrome.openPageCta}</span>
                            <ArrowRight
                              className={`ggt-forward-arrow w-3.5 h-3.5 text-[#d1a847] shrink-0 ${
                                isRtl ? 'rotate-180' : ''
                              }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Hairline Gold Divider */}
                <div className="max-w-5xl mx-auto px-8">
                  <div className="ggt-scroll-divider h-px bg-gradient-to-r from-transparent via-[#c59b38]/50 to-transparent" />
                </div>

                {/* Service-Dynamic Contact & Booking Form Connected with Google Maps */}
                <TravelPlannerMapSection
                  t={t}
                  lang={lang}
                  isRtl={isRtl}
                  activeService={activeService}
                  onSelectService={setActiveService}
                  destinationLocation={destinationLocation}
                  onDestinationLocationChange={setDestinationLocation}
                  hotelName={hotelName}
                  onHotelNameChange={setHotelName}
                  mapFocusCoords={mapFocusCoords}
                  onMapFocusCoordsChange={setMapFocusCoords}
                  onReturnToHero={() => navigateHome('hero-stage')}
                  whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                  displayPhone={DISPLAY_PHONE}
                  agencyMapsUrl={GOOGLE_MAPS_URL}
                />
              </>
            }
          />

          {/* 6 Dedicated Primary Service Routes */}
          {(['flights', 'hotels', 'umrah', 'holidays', 'tours', 'car-transfers'] as SearchCategoryId[]).map(
            (catId) => (
              <Route
                key={catId}
                path={SERVICE_CATEGORY_ROUTES[catId]}
                element={
                  <ServiceRoutePage
                    category={catId}
                    lang={lang}
                    isRtl={isRtl}
                    whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                    displayPhone={DISPLAY_PHONE}
                    onJumpToHomePlanner={navigateToPlanner}
                  />
                }
              />
            )
          )}

          {/* Direct English alias so /holidays also lands on the Holidays section */}
          <Route
            path="/holidays"
            element={
              <Navigate
                to={{ pathname: '/sejours', search: location.search }}
                replace
              />
            }
          />

          {/* Dedicated Routes for Remaining Active "Nos Services" Cards */}
          {(['visa-assistance'] as const).map((srvId) => (
            <Route
              key={srvId}
              path={SERVICE_ID_ROUTES[srvId]}
              element={
                <ServiceDetailPage
                  serviceId={srvId}
                  t={t}
                  lang={lang}
                  isRtl={isRtl}
                  onSelectPage={(nextPage) =>
                    nextPage === 'home' ? navigateHome() : navigateToServiceRoute(nextPage)
                  }
                  destinationLocation={destinationLocation}
                  onDestinationLocationChange={setDestinationLocation}
                  hotelName={hotelName}
                  onHotelNameChange={setHotelName}
                  mapFocusCoords={mapFocusCoords}
                  onMapFocusCoordsChange={setMapFocusCoords}
                  onReturnToHero={() => navigateHome('hero-stage')}
                  whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                  displayPhone={DISPLAY_PHONE}
                  agencyMapsUrl={GOOGLE_MAPS_URL}
                />
              }
            />
          ))}

          {/* Travel Insurance temporarily hidden from public access */}
          <Route path="/assurance" element={<Navigate to="/" replace />} />

          {/* Dedicated Route for Golden Group Travels Organized Cairo Tour */}
          <Route
            path={CAIRO_TOUR_ROUTE}
            element={
              <CairoTourDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Grand Egypt Tour */}
          <Route
            path={GRAND_EGYPT_TOUR_ROUTE}
            element={
              <GrandEgyptTourDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Egypt Transfers & Excursions */}
          <Route
            path={EGYPT_EXCURSIONS_ROUTE}
            element={
              <EgyptExcursionsDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Turquie – Istanbul Holiday */}
          <Route
            path={ISTANBUL_HOLIDAY_ROUTE}
            element={
              <IstanbulHolidayDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Paris, Belgique et Pays-Bas Holiday */}
          <Route
            path={EUROPE_BENELUX_HOLIDAY_ROUTE}
            element={
              <EuropeBeneluxHolidayDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Omra Chaâbane & Ramadan 2027 / 1448 */}
          <Route
            path={OMRA_CHAABANE_RAMADAN_ROUTE}
            element={
              <OmraChaabaneRamadanDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Omra Ramadan 1448 / 2027 */}
          <Route
            path={OMRA_RAMADAN_ROUTE}
            element={
              <OmraRamadanDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Omra Rajab 2026 / 1448 */}
          <Route
            path={OMRA_RAJAB_ROUTE}
            element={
              <OmraRajabDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Omra Istanbul */}
          <Route
            path={OMRA_ISTANBUL_ROUTE}
            element={
              <OmraIstanbulDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Dedicated Route for Golden Group Travels Official Omra Chaâbane 2026 / 1448 */}
          <Route
            path={OMRA_CHAABANE_ONLY_ROUTE}
            element={
              <OmraChaabaneDetailPage
                lang={lang}
                isRtl={isRtl}
                whatsappInternational={WHATSAPP_PHONE_INTERNATIONAL}
                displayPhone={DISPLAY_PHONE}
                onJumpToHomePlanner={navigateToPlanner}
              />
            }
          />

          {/* Fallback Route -> Preserve hash deep link if present, otherwise Homepage */}
          <Route
            path="*"
            element={
              <Navigate
                to={
                  hashDeepLink
                    ? {
                        pathname: hashDeepLink.targetPath,
                        search: location.search
                      }
                    : '/'
                }
                replace
              />
            }
          />
        </Routes>
      </main>

      {/* Restored Floating Bottom-Left (or Bottom-Right in RTL) 4-Language Switcher */}
      <div className={`fixed bottom-3.5 sm:bottom-5 z-40 ${isRtl ? 'right-3.5 sm:right-5' : 'left-3.5 sm:left-5'}`}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setFloatingLangOpen(!floatingLangOpen)}
            className="ggt-btn-3d-return bg-[#0b1d3a] text-white border border-[#d1a847]/65 shadow-[0_8px_28px_rgba(11,29,58,0.34)] hover:border-[#fceda2] px-3 sm:px-3.5 py-2 rounded-lg flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer"
            aria-label="Select Language"
          >
            <span className="text-base">{LANGUAGES.find((l) => l.code === lang)?.flag}</span>
            <span className="tracking-wide uppercase">
              {LANGUAGES.find((l) => l.code === lang)?.label}
            </span>
            <ChevronUp
              className={`w-3.5 h-3.5 text-[#d1a847] transition-transform duration-300 ${
                floatingLangOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {floatingLangOpen && (
            <div
              ref={floatingLangMenuRef}
              className="absolute bottom-full mb-2 left-0 rtl:left-auto rtl:right-0 w-44 bg-[#fcf9f2] border border-[#d1a847]/60 rounded-xl shadow-[0_14px_35px_rgba(11,29,58,0.22)] p-1.5 space-y-1 z-50 text-[#0b1d3a]"
            >
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    handleLanguageChange(item.code);
                    setFloatingLangOpen(false);
                  }}
                  className={`ggt-tab-3d w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    lang === item.code
                      ? 'bg-[#0b1d3a] text-[#fceda2] font-bold shadow-sm'
                      : 'text-[#0b1d3a] hover:bg-[#ede1ce]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{item.flag}</span>
                    <span>{item.name}</span>
                  </div>
                  {lang === item.code && <CheckCircle2 className="w-3.5 h-3.5 text-[#d1a847]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating WhatsApp Direct Quick Action */}
      <aside
        aria-label="Direct WhatsApp contact"
        className={`fixed bottom-3.5 sm:bottom-5 z-40 ${isRtl ? 'left-3.5 sm:left-5' : 'right-3.5 sm:right-5'}`}
      >
        <a
          href={`https://wa.me/${WHATSAPP_PHONE_INTERNATIONAL}`}
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-center w-11 h-11 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_6px_24px_rgba(16,185,129,0.45)] transition-all hover:scale-110 active:scale-95"
          aria-label="Contact Golden Group Travels on WhatsApp at 0666-484815"
          title="WhatsApp: 0666-484815"
        >
          <WhatsAppIcon className="w-5 h-5 fill-current" />
        </a>
      </aside>

      {/* Royal Navy Blue & Gold Footer with Official Logo ONLY + Verified Agency Info */}
      <footer
        id="contact"
        className="bg-[#0b1d3a] text-[#f5ede0] border-t-2 border-[#d1a847]/55 pt-14 sm:pt-16 pb-24 sm:pb-20"
      >
        <div className="ggt-footer-reveal max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand Column: Enlarged Official 1:1 Logo ONLY */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => navigateHome('hero-stage')}
                className="inline-block w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 aspect-square rounded-2xl overflow-hidden bg-[#041533] border-2 border-[#d1a847]/60 shadow-lg focus:outline-none cursor-pointer group transition-transform duration-300 hover:scale-105"
                aria-label="Golden Group Travels"
              >
                <img
                  src="/assets/aistudio/Golden_Group_Travel_Logo__1__824306ae.png"
                  alt="Golden Group - Travel Services & Events"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </button>
              <p className="text-xs text-slate-300/90 leading-relaxed">{t.hero.subtitle}</p>

              <div className="pt-1 flex items-center gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE_INTERNATIONAL}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg bg-[#071429] border border-[#d1a847]/35 flex items-center justify-center text-emerald-400 hover:border-emerald-400 transition-all hover:scale-105"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-[#071429] border border-[#d1a847]/35 flex items-center justify-center text-slate-200 hover:text-[#d1a847] hover:border-[#d1a847] transition-all hover:scale-105"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-[#071429] border border-[#d1a847]/35 flex items-center justify-center text-slate-200 hover:text-[#d1a847] hover:border-[#d1a847] transition-all hover:scale-105"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.69 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Services Column Connected to Dedicated Service Routes */}
            <div>
              <div className="font-serif-crest text-base font-semibold text-[#fceda2] tracking-wider uppercase mb-4">
                {t.footer.servicesTitle}
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {SERVICE_ORDER.map((srvId) => (
                  <li key={srvId}>
                    <button
                      type="button"
                      onClick={() => navigateToServiceRoute(srvId)}
                      className="hover:text-[#fceda2] transition-colors cursor-pointer"
                    >
                      {t.servicesSection.services[srvId].label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToCategoryRoute('tours')}
                    className="hover:text-[#fceda2] transition-colors cursor-pointer"
                  >
                    {SEARCH_ENGINE_PACKS[lang].categories.tours.tabLabel}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToCategoryRoute('car-transfers')}
                    className="hover:text-[#fceda2] transition-colors cursor-pointer"
                  >
                    {SEARCH_ENGINE_PACKS[lang].categories['car-transfers'].tabLabel}
                  </button>
                </li>
              </ul>
            </div>

            {/* Agency Location & Exact Google Maps */}
            <div className="space-y-3">
              <div className="font-serif-crest text-base font-semibold text-[#fceda2] tracking-wider uppercase mb-4">
                {t.footer.agencyTitle}
              </div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="block p-3.5 rounded-lg bg-[#071429] border border-[#d1a847]/35 hover:border-[#d1a847] transition-colors space-y-2 group"
              >
                <div className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#d1a847] shrink-0 mt-0.5" />
                  <span>{AGENCY_ADDRESS}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#fceda2] group-hover:underline ps-6">
                  <span>{t.footer.mapsCta}</span>
                  <ArrowRight className={`w-3 h-3 text-[#d1a847] ${isRtl ? 'rotate-180' : ''}`} />
                </div>
              </a>
            </div>

            {/* Direct Contact Lines */}
            <div className="space-y-3">
              <div className="font-serif-crest text-base font-semibold text-[#fceda2] tracking-wider uppercase mb-4">
                {t.footer.conciergeTitle}
              </div>
              <a
                href="tel:0666484815"
                className="flex items-start gap-2.5 text-white hover:text-[#fceda2] transition-colors group p-2.5 rounded-lg bg-[#071429] border border-[#d1a847]/35 hover:border-[#d1a847]"
              >
                <Phone className="w-4 h-4 text-[#d1a847] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-base text-[#fceda2] tracking-wider" dir="ltr">
                    {DISPLAY_PHONE}
                  </div>
                  <div className="text-[11px] text-slate-400">{t.footer.phoneDesc}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_PHONE_INTERNATIONAL}`}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors p-2.5 rounded-lg bg-[#071429] border border-emerald-500/35 hover:border-emerald-500"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-sm tracking-wider text-white" dir="ltr">
                    {DISPLAY_PHONE}
                  </div>
                  <div className="text-[11px] text-emerald-400/85">{t.footer.whatsappDesc}</div>
                </div>
              </a>

              <a
                href={`mailto:${AGENCY_EMAIL}`}
                className="flex items-center gap-2 text-xs text-slate-200 hover:text-[#fceda2] transition-colors p-2.5 rounded-lg bg-[#071429] border border-[#d1a847]/30 hover:border-[#d1a847]"
              >
                <Mail className="w-4 h-4 text-[#d1a847] shrink-0" />
                <span className="font-mono text-xs truncate">{AGENCY_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="pt-7 border-t border-[#d1a847]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div>
              &copy; {new Date().getFullYear()}{' '}
              <strong className="text-slate-200">Golden Group Travels</strong>. {t.footer.rights}
            </div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#d1a847]/80">
              {t.footer.discoverLine}
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
