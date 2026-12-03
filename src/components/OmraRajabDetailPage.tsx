import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BedDouble,
  Building2,
  Bus,
  Calendar,
  Camera,
  Coffee,
  Compass,
  CreditCard,
  FileCheck2,
  Luggage,
  Plane,
  Users,
  XCircle
} from 'lucide-react';
import { Language } from '../assets/destinations';
import { HERO_CATEGORY_ICONS } from './ServiceIcons';
import {
  OMRA_RAJAB_BACK_ROUTE,
  OMRA_RAJAB_COPY,
  OMRA_RAJAB_IMAGES,
  OMRA_RAJAB_META,
  OMRA_RAJAB_OPTIONS,
  OMRA_RAJAB_ROOM_ORDER,
  OmraRajabOptionId,
  OmraRajabRoomType
} from '../data/omraRajabData';
import { trackServiceSelection } from '../utils/analytics';
import {
  pulseSelection3D,
  setupWindowPopScroll3D,
  useReplayable3DPanel
} from '../utils/tab3DMotion';
import {
  ProgramBottomNav,
  ProgramComparisonTable,
  ProgramConditionsNotesGrid,
  ProgramDivider,
  ProgramHero,
  ProgramInclusionsSection,
  ProgramSectionHeading,
  ProgramSelectorChoiceCard,
  ProgramSelectorInfoCard,
  ProgramSelectorPanel,
  ProgramTopBar
} from './programs/ProgramDetailPrimitives';
import {
  ProgramBookingSection,
  ProgramQuoteNoticeBox,
  ProgramQuoteRateBlock,
  ProgramQuoteRecapBox
} from './programs/ProgramBookingSection';

gsap.registerPlugin(ScrollTrigger);

interface OmraRajabDetailPageProps {
  lang: Language;
  isRtl: boolean;
  whatsappInternational: string;
  displayPhone: string;
  onJumpToHomePlanner: () => void;
}

const INCLUSION_ICONS = {
  visa: FileCheck2,
  guidance: Users,
  flights: Plane,
  transport: Bus,
  accommodation: Building2,
  ziyarat: Compass
} as const;

export const OmraRajabDetailPage: React.FC<OmraRajabDetailPageProps> = ({
  lang,
  isRtl,
  whatsappInternational,
  displayPhone,
  onJumpToHomePlanner
}) => {
  const pageRootRef = useRef<HTMLDivElement>(null);
  const optionsSectionRef = useRef<HTMLElement>(null);
  const inquirySectionRef = useRef<HTMLElement>(null);
  const quoteBoxRef = useRef<HTMLDivElement>(null);
  const readyCardRef = useRef<HTMLDivElement>(null);
  const quoteMountedRef = useRef(false);

  const location = useLocation();
  const uid = useId();
  const copy = OMRA_RAJAB_COPY[lang];
  const UmrahHeroIcon = HERO_CATEGORY_ICONS.umrah;

  const [selectedOptionId, setSelectedOptionId] = useState<OmraRajabOptionId>('option-1');
  const [selectedRoomType, setSelectedRoomType] = useState<OmraRajabRoomType>('quintuple');
  const [travelersCount, setTravelersCount] = useState<number>(2);

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [inquiryReady, setInquiryReady] = useState<boolean>(false);

  useEffect(() => {
    trackServiceSelection('umrah_selected');
  }, []);

  useEffect(() => {
    setFormErrors([]);
  }, [lang]);

  useEffect(() => {
    if (location.hash === '#omra-rajab-inquiry' && inquirySectionRef.current) {
      const id = window.setTimeout(() => {
        inquirySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 160);
      return () => window.clearTimeout(id);
    }
  }, [location.hash]);

  const activeOption = useMemo(
    () =>
      OMRA_RAJAB_OPTIONS.find((opt) => opt.id === selectedOptionId) ?? OMRA_RAJAB_OPTIONS[0],
    [selectedOptionId]
  );

  // Automatically switch away from Quintuple when switching to Option 2 or Option 3 where it is unavailable
  useEffect(() => {
    if (activeOption.pricesMad[selectedRoomType] === null) {
      setSelectedRoomType('quadruple');
    }
  }, [activeOption, selectedRoomType]);

  const selectedRoomPriceMad = activeOption.pricesMad[selectedRoomType];
  const groupSubtotalMad =
    selectedRoomPriceMad !== null ? selectedRoomPriceMad * travelersCount : null;

  useReplayable3DPanel(readyCardRef, inquiryReady, {
    enabled: inquiryReady,
    duration: 0.48,
    staggerEach: 0.045,
    yOffset: 14,
    rotateXDeg: 4
  });

  useEffect(() => {
    if (!quoteMountedRef.current) {
      quoteMountedRef.current = true;
      return;
    }
    pulseSelection3D(quoteBoxRef.current);
  }, [selectedOptionId, selectedRoomType, travelersCount]);

  // 3D Window Pop-Out ScrollTrigger motion — smooth down and up
  useEffect(() => {
    const root = pageRootRef.current;
    if (!root) return;
    return setupWindowPopScroll3D(root, {
      headings: '.ggt-omra-raj-heading',
      cards: '.ggt-omra-raj-card',
      dividers: '.ggt-omra-raj-divider',
      refreshDelayMs: 180
    });
  }, [lang]);

  const handleTableCellSelect = (optId: OmraRajabOptionId, roomId: OmraRajabRoomType) => {
    setSelectedOptionId(optId);
    setSelectedRoomType(roomId);
  };

  const formatMad = (amount: number) => `${amount.toLocaleString('fr-FR')} MAD`;

  const availableRoomsForSelectedOption = useMemo(
    () => OMRA_RAJAB_ROOM_ORDER.filter((rt) => activeOption.pricesMad[rt] !== null),
    [activeOption]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!fullName.trim()) errs.push(copy.errNameRequired);
    if (!phone.trim()) errs.push(copy.errPhoneRequired);

    if (errs.length > 0) {
      setFormErrors(errs);
      setInquiryReady(false);
      return;
    }

    setFormErrors([]);
    setInquiryReady(true);
  };

  const buildWhatsappInquiryUrl = () => {
    const rateDisplay =
      selectedRoomPriceMad !== null
        ? `${formatMad(selectedRoomPriceMad)} / personne (Total ${travelersCount} pers. : ${formatMad(selectedRoomPriceMad * travelersCount)})`
        : 'Indisponible';

    const lines = [
      'Bonjour Golden Group Travels,',
      `Demande de réservation : ${copy.title} (${copy.arabicTitle}) — ${OMRA_RAJAB_META.coverYearPrinted}`,
      `• Dates : Départ ${OMRA_RAJAB_META.dates.departure.fr} — Retour ${OMRA_RAJAB_META.dates.return.fr}`,
      `• Vols : Aller ${OMRA_RAJAB_META.flights.outbound.fr} · Retour ${OMRA_RAJAB_META.flights.returnFlight.fr}`,
      `• Option sélectionnée : ${activeOption.code.fr} — ${activeOption.title.fr}`,
      `• Médine : ${activeOption.madinahHotel.fr}${activeOption.madinahMealNote ? ` (${activeOption.madinahMealNote.fr})` : ''}`,
      `• Makkah : ${activeOption.makkahHotel.fr}${activeOption.makkahMealNote ? ` (${activeOption.makkahMealNote.fr})` : ''}`,
      `• Type de chambre : ${copy.roomLabels[selectedRoomType].name}`,
      `• Nombre de voyageurs : ${travelersCount}`,
      `• Tarif officiel : ${rateDisplay}`,
      `• Nom : ${fullName.trim()}`,
      `• Téléphone : ${phone.trim()}`,
      notes.trim() ? `• Notes : ${notes.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${whatsappInternational}?text=${encodeURIComponent(lines)}`;
  };

  const buildAdvisorWhatsappUrl = () => {
    const priceSuffix =
      selectedRoomPriceMad !== null ? ` — ${formatMad(selectedRoomPriceMad)} / pers.` : '';
    const msg = `Bonjour Golden Group Travels, je souhaite des renseignements pour "${copy.title} · 24 déc. 2026 – 7 janv. 2027" (${activeOption.code.fr}, ${copy.roomLabels[selectedRoomType].name}${priceSuffix}).`;
    return `https://wa.me/${whatsappInternational}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div
      ref={pageRootRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#ede1ce] text-[#0b1d3a]"
    >
      <ProgramTopBar
        backRoute={OMRA_RAJAB_BACK_ROUTE}
        backToCategoryLabel={copy.backToUmrahLabel}
        backToHomeLabel={copy.backToHomeLabel}
        rightBadgeLabel={copy.coverYearBadge}
        isRtl={isRtl}
      />

      {/* SECTION 1: HERO + 14,500 MAD STARTING PRICE + OFFICIAL DATES & FLIGHTS */}
      <ProgramHero
        heroIcon={UmrahHeroIcon}
        eyebrow={copy.heroEyebrow}
        title={`${copy.title} · ${OMRA_RAJAB_META.coverYearPrinted}`}
        arabicTitle={`${copy.arabicTitle} · ${OMRA_RAJAB_META.coverYearPrinted}`}
        summary={copy.cardSummary}
        infoBoxes={[
          {
            label: copy.departureLabel,
            value: `${OMRA_RAJAB_META.dates.departure[lang]} · ${OMRA_RAJAB_META.flights.outbound[lang]}`,
            icon: Calendar
          },
          {
            label: copy.returnLabel,
            value: `${OMRA_RAJAB_META.dates.return[lang]} · ${OMRA_RAJAB_META.flights.returnFlight[lang]}`,
            icon: Calendar
          }
        ]}
        startingFromLabel={copy.startingFromLabel}
        startingPriceDisplay={copy.startingPriceDisplay}
        startingPriceSuffix=" / pers."
        startingPriceScopeNote={copy.startingPriceScopeNote}
        primaryCtaLabel={copy.optionsTitle}
        onPrimaryCta={() =>
          optionsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        secondaryCtaLabel={copy.reserveBtn}
        onSecondaryCta={() =>
          inquirySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        image={OMRA_RAJAB_IMAGES.hero}
        imageAlt={`${copy.title} — ${copy.coverYearBadge}`}
        fallbackGradient={OMRA_RAJAB_IMAGES.fallbackGradient}
        imageBadgeText={copy.flightsSummary}
        imageBadgeIcon={Plane}
        imageBadgeIsWarning={false}
        isRtl={isRtl}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* SECTION 2: FULL 3-OPTION COMPARISON TABLE */}
        <section className="space-y-5">
          <ProgramSectionHeading
            eyebrow={copy.tableEyebrow}
            title={copy.tableTitle}
            subtitle={copy.tableSubtitle}
            headingClassName="ggt-omra-raj-heading"
          />

          <ProgramComparisonTable>
            <thead>
              <tr className="bg-[#0b1d3a] text-[#fceda2] text-xs">
                <th className="py-4 px-5 text-start font-semibold uppercase tracking-[0.14em]">
                  {copy.colOptionHotels}
                </th>
                {OMRA_RAJAB_ROOM_ORDER.map((roomId) => (
                  <th key={roomId} className="py-4 px-4 text-center font-semibold">
                    <div className="uppercase tracking-[0.12em]">
                      {copy.roomLabels[roomId].name}
                    </div>
                    <div className="text-[11px] font-normal text-slate-300 mt-0.5">
                      {copy.roomLabels[roomId].capacity}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d1a847]/25">
              {OMRA_RAJAB_OPTIONS.map((opt) => {
                const isRowActive = opt.id === selectedOptionId;
                return (
                  <tr
                    key={opt.id}
                    className={isRowActive ? 'bg-[#f5ede0]/70' : 'hover:bg-[#f5ede0]/45'}
                  >
                    <td className="py-4 px-5 align-top">
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a7220]">
                        {opt.code[lang]}
                      </div>
                      <div className="text-xs font-bold text-[#0b1d3a] mt-1">
                        {copy.madinahCityLabel} : {opt.madinahHotel[lang]}
                        {opt.madinahMealNote && (
                          <span className="ms-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                            {opt.madinahMealNote[lang]}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[#2c405e] mt-0.5">
                        {copy.makkahCityLabel} : {opt.makkahHotel[lang]}
                        {opt.makkahMealNote && (
                          <span className="ms-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                            {opt.makkahMealNote[lang]}
                          </span>
                        )}
                      </div>
                    </td>

                    {OMRA_RAJAB_ROOM_ORDER.map((roomId) => {
                      const price = opt.pricesMad[roomId];
                      if (price === null) {
                        return (
                          <td key={roomId} className="py-3 px-3 text-center">
                            <div className="py-2.5 px-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-500 text-xs font-semibold">
                              {copy.unavailableLabel}
                            </div>
                          </td>
                        );
                      }

                      const isCellSelected =
                        selectedOptionId === opt.id && selectedRoomType === roomId;
                      return (
                        <td key={roomId} className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleTableCellSelect(opt.id, roomId)}
                            className={`ggt-card-3d-select w-full py-2.5 px-3 rounded-xl border transition-all cursor-pointer ${
                              isCellSelected
                                ? 'bg-[#0b1d3a] text-[#fceda2] border-[#d1a847] shadow-sm font-bold'
                                : 'bg-white hover:bg-[#ede1ce] text-[#0b1d3a] border-[#d1a847]/45 font-semibold'
                            }`}
                          >
                            <div className="font-serif-crest text-base tabular-nums">
                              {formatMad(price)}
                            </div>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </ProgramComparisonTable>
        </section>

        <ProgramDivider className="ggt-omra-raj-divider" />

        {/* SECTION 3: ALL HOTEL OPTIONS STACKED VERTICALLY + ROOM SELECTION */}
        <section ref={optionsSectionRef} className="space-y-6 scroll-mt-28 sm:scroll-mt-36">
          <ProgramSectionHeading
            eyebrow={copy.optionsEyebrow}
            title={copy.optionsTitle}
            subtitle={copy.optionsSubtitle}
            headingClassName="ggt-omra-raj-heading"
          />

          <div className="space-y-6">
            {OMRA_RAJAB_OPTIONS.map((opt) => (
              <ProgramSelectorPanel
                key={opt.id}
                eyebrow={opt.code[lang]}
                title={opt.title[lang]}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ProgramSelectorInfoCard
                    icon={Building2}
                    label={copy.madinahCityLabel}
                    value={opt.madinahHotel[lang]}
                    badge={
                      opt.madinahMealNote ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-950/90 text-emerald-200 border border-emerald-500/45">
                          <Coffee className="w-3 h-3" />
                          <span>{opt.madinahMealNote[lang]}</span>
                        </span>
                      ) : undefined
                    }
                  />

                  <ProgramSelectorInfoCard
                    icon={Building2}
                    label={copy.makkahCityLabel}
                    value={opt.makkahHotel[lang]}
                    badge={
                      opt.makkahMealNote ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-950/90 text-emerald-200 border border-emerald-500/45">
                          <Coffee className="w-3 h-3" />
                          <span>{opt.makkahMealNote[lang]}</span>
                        </span>
                      ) : undefined
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {OMRA_RAJAB_ROOM_ORDER.map((roomId) => {
                    const priceMad = opt.pricesMad[roomId];
                    const isAvailable = priceMad !== null;
                    const isSelected =
                      isAvailable &&
                      selectedOptionId === opt.id &&
                      selectedRoomType === roomId;
                    const roomMeta = copy.roomLabels[roomId];

                    if (!isAvailable) {
                      return (
                        <div
                          key={roomId}
                          aria-disabled="true"
                          className="rounded-2xl bg-[#0b1d3a]/45 border border-slate-600/50 p-5 flex flex-col justify-between gap-3 opacity-80"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-300">
                                {roomMeta.name}
                              </span>
                              <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                            </div>
                            <div className="text-xs text-slate-400">{roomMeta.capacity}</div>
                          </div>

                          <div className="pt-2 border-t border-slate-700/60 space-y-1">
                            <div className="text-sm font-bold text-amber-300 uppercase tracking-wider">
                              {copy.unavailableLabel}
                            </div>
                            <div className="text-[11px] text-slate-300 leading-snug">
                              {copy.unavailableDetail}
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <ProgramSelectorChoiceCard
                        key={roomId}
                        title={roomMeta.name}
                        subtitle={roomMeta.capacity}
                        priceDisplay={formatMad(priceMad)}
                        actionLabel={isSelected ? copy.selectedRoomBtn : copy.selectRoomBtn}
                        isSelected={isSelected}
                        onSelect={() => {
                          setSelectedOptionId(opt.id);
                          setSelectedRoomType(roomId);
                        }}
                        icon={BedDouble}
                      />
                    );
                  })}
                </div>
              </ProgramSelectorPanel>
            ))}
          </div>
        </section>

        <ProgramDivider className="ggt-omra-raj-divider" />

        {/* SECTION 4: STANDARDIZED INCLUSIONS ("Le prix comprend") */}
        <ProgramInclusionsSection
          eyebrow={copy.inclusionsEyebrow}
          title={copy.inclusionsTitle}
          subtitle={copy.inclusionsSubtitle}
          headingClassName="ggt-omra-raj-heading"
          cardClassName="ggt-omra-raj-card"
          columnsClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          items={copy.inclusions.map((item) => ({
            key: item.key,
            icon: INCLUSION_ICONS[item.key],
            title: item.title,
            detail: item.detail
          }))}
        />

        <ProgramDivider className="ggt-omra-raj-divider" />

        {/* SECTION 5: REGISTRATION CONDITIONS + IMPORTANT NOTES */}
        <ProgramConditionsNotesGrid
          conditionsEyebrow={copy.conditionsEyebrow}
          conditionsTitle={copy.conditionsTitle}
          conditions={copy.conditionsList.map((cond) => ({
            key: cond.key,
            icon:
              cond.key === 'passport'
                ? FileCheck2
                : cond.key === 'photo'
                ? Camera
                : CreditCard,
            title: cond.title,
            detail: cond.detail
          }))}
          notesEyebrow={copy.notesEyebrow}
          notesTitle={copy.notesTitle}
          notes={copy.notesList.map((note) => ({
            key: note.key,
            icon: note.key === 'baggage' ? Luggage : Plane,
            title: note.title,
            detail: note.detail
          }))}
          cardClassName="ggt-omra-raj-card"
        />

        <ProgramDivider className="ggt-omra-raj-divider" />

        {/* SECTION 6: WHATSAPP RESERVATION INQUIRY */}
        <ProgramBookingSection
          sectionRef={inquirySectionRef}
          sectionId="omra-rajab-inquiry"
          eyebrow={copy.inquiryEyebrow}
          title={copy.inquiryTitle}
          subtitle={copy.inquirySubtitle}
          headingClassName="ggt-omra-raj-heading"
          uid={uid}
          isRtl={isRtl}
          inquiryReady={inquiryReady}
          readyCardRef={readyCardRef}
          readyProgramTitle={copy.title}
          readyTitle={copy.readyTitle}
          readySubtitle={copy.readySubtitle}
          readyEditBtn={copy.readyEditBtn}
          onEditInquiry={() => setInquiryReady(false)}
          readySummaryItems={[
            { label: copy.formOptionLabel, value: activeOption.code[lang] },
            {
              label: copy.formRoomLabel,
              value: `${copy.roomLabels[selectedRoomType].name} · ${travelersCount} pers.`,
              accent: true
            },
            ...(selectedRoomPriceMad !== null && groupSubtotalMad !== null
              ? [
                  {
                    label: copy.quotePerPersonLabel,
                    value: `${formatMad(selectedRoomPriceMad)} (${formatMad(groupSubtotalMad)})`,
                    accent: true
                  }
                ]
              : [])
          ]}
          whatsappHref={buildWhatsappInquiryUrl()}
          readyWhatsappBtn={copy.readyWhatsappBtn}
          onSubmit={handleSubmit}
          formSpecificChildren={
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor={`${uid}-omra-raj-opt`}
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-[#0b1d3a] mb-1.5"
                >
                  {copy.formOptionLabel}
                </label>
                <select
                  id={`${uid}-omra-raj-opt`}
                  value={selectedOptionId}
                  onChange={(e) => setSelectedOptionId(e.target.value as OmraRajabOptionId)}
                  className="w-full bg-[#f5ede0]/80 border border-[#d1a847]/60 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1d3a] focus:outline-none focus:border-[#0b1d3a]"
                >
                  {OMRA_RAJAB_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.code[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${uid}-omra-raj-room`}
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-[#0b1d3a] mb-1.5"
                >
                  {copy.formRoomLabel}
                </label>
                <select
                  id={`${uid}-omra-raj-room`}
                  value={selectedRoomType}
                  onChange={(e) => setSelectedRoomType(e.target.value as OmraRajabRoomType)}
                  className="w-full bg-[#f5ede0]/80 border border-[#d1a847]/60 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1d3a] focus:outline-none focus:border-[#0b1d3a]"
                >
                  {availableRoomsForSelectedOption.map((rt) => {
                    const p = activeOption.pricesMad[rt];
                    return (
                      <option key={rt} value={rt}>
                        {copy.roomLabels[rt].name} — {p !== null ? formatMad(p) : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${uid}-omra-raj-pax`}
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-[#0b1d3a] mb-1.5"
                >
                  {copy.formTravelersLabel}
                </label>
                <input
                  id={`${uid}-omra-raj-pax`}
                  type="number"
                  min={1}
                  max={20}
                  value={travelersCount}
                  onChange={(e) =>
                    setTravelersCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                  }
                  className="w-full bg-[#f5ede0]/80 border border-[#d1a847]/60 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1d3a] tabular-nums focus:outline-none focus:border-[#0b1d3a]"
                />
              </div>
            </div>
          }
          fullName={fullName}
          onFullNameChange={setFullName}
          nameLabel={copy.formNameLabel}
          namePlaceholder={copy.formNamePlaceholder}
          phone={phone}
          onPhoneChange={setPhone}
          phoneLabel={copy.formPhoneLabel}
          phonePlaceholder={copy.formPhonePlaceholder}
          notes={notes}
          onNotesChange={setNotes}
          notesLabel={copy.formNotesLabel}
          notesPlaceholder={copy.formNotesPlaceholder}
          formErrors={formErrors}
          submitBtnLabel={copy.formSubmitBtn}
          noAutoConfirmNote={copy.formNoAutoConfirm}
          quoteBoxRef={quoteBoxRef}
          quoteEyebrow={copy.quoteEyebrow}
          quoteTitle={copy.quoteTitle}
          quoteSubtitle={`${activeOption.code[lang]} · ${copy.roomLabels[selectedRoomType].name}`}
          quoteBodyChildren={
            <>
              {selectedRoomPriceMad !== null && groupSubtotalMad !== null && (
                <ProgramQuoteRateBlock
                  perPersonLabel={copy.quotePerPersonLabel}
                  perPersonValue={formatMad(selectedRoomPriceMad)}
                  groupLabel={`${copy.quoteGroupSubtotalLabel} (${travelersCount})`}
                  groupValue={formatMad(groupSubtotalMad)}
                />
              )}

              <ProgramQuoteRecapBox
                title={copy.quoteHotelsRecapLabel}
                lines={[
                  `• ${copy.madinahCityLabel} : ${activeOption.madinahHotel[lang]}${
                    activeOption.madinahMealNote ? ` (${activeOption.madinahMealNote[lang]})` : ''
                  }`,
                  `• ${copy.makkahCityLabel} : ${activeOption.makkahHotel[lang]}${
                    activeOption.makkahMealNote ? ` (${activeOption.makkahMealNote[lang]})` : ''
                  }`
                ]}
              />

              <ProgramQuoteNoticeBox text={copy.quoteDatesNotice} variant="neutral" />
            </>
          }
          advisorLabel={copy.advisorLabel}
          advisorTitle={copy.advisorTitle}
          advisorWhatsappHref={buildAdvisorWhatsappUrl()}
          advisorCallLabel={copy.advisorCallLabel}
          advisorMapsLabel={copy.advisorMapsLabel}
          displayPhone={displayPhone}
          whatsappInternational={whatsappInternational}
          onJumpToHomePlanner={onJumpToHomePlanner}
        />

        {/* SECTION 7: RETURN NAVIGATION */}
        <ProgramBottomNav
          backRoute={OMRA_RAJAB_BACK_ROUTE}
          backToCategoryLabel={copy.backToUmrahLabel}
          backToHomeLabel={copy.backToHomeLabel}
          isRtl={isRtl}
          dividerClassName="ggt-omra-raj-divider"
        />
      </div>
    </div>
  );
};
