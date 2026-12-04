'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Droplets,
  ExternalLink,
  FileBadge2,
  FileText,
  Flame,
  Home,
  Medal,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { AWARD_CERTIFICATES_SLIDES } from '@/data/awardsCertificatesCarousel';
import { CertificateGalleryModal } from '@/components/awards/CertificateGalleryModal';
import {
  HonourCategory,
  HonourIconKey,
  NATIONAL_RECOGNITIONS,
  RecognitionItem,
} from '@/data/honoursAwardsData';

type CategoryFilter = 'all' | HonourCategory;
type CertEraFilter = 'all' | '2025-2026' | '2021-2024' | '2002-2017';

const VALID_CATEGORIES: CategoryFilter[] = ['all', 'icar', 'ppvfra', 'aicrp', 'history'];

function renderHonourIcon(iconKey: HonourIconKey, className = 'w-6 h-6') {
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'sprout':
      return <Sprout className={className} />;
    case 'medal':
      return <Medal className={className} />;
    case 'droplets':
      return <Droplets className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'trophy':
    default:
      return <Trophy className={className} />;
  }
}

export const NationalHonoursAwardsView: React.FC = () => {
  const { language, getBilingual } = useLanguage();
  const isMr = language === 'mr';

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAward, setSelectedAward] = useState<RecognitionItem | null>(null);

  // Interactive Certificates Carousel + Fullscreen Gallery Lightbox State
  const [activeCertIndex, setActiveCertIndex] = useState<number>(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState<boolean>(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState<boolean>(false);
  const [certEraFilter, setCertEraFilter] = useState<CertEraFilter>('all');
  const [certSearchQuery, setCertSearchQuery] = useState<string>('');

  const totalCertSlides = AWARD_CERTIFICATES_SLIDES.length;
  const activeCert = AWARD_CERTIFICATES_SLIDES[activeCertIndex] ?? AWARD_CERTIFICATES_SLIDES[0];

  useEffect(() => {
    if (isCarouselPaused || isGalleryModalOpen || totalCertSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveCertIndex((prev) => (prev + 1) % totalCertSlides);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isCarouselPaused, isGalleryModalOpen, totalCertSlides]);

  // Sync initial category / award deep links from URL query params
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category') as CategoryFilter | null;
    const awardParam = params.get('award');

    if (catParam && VALID_CATEGORIES.includes(catParam)) {
      setActiveCategory(catParam);
    }

    if (awardParam) {
      const match = NATIONAL_RECOGNITIONS.find((item) => item.id === awardParam);
      if (match) {
        setSelectedAward(match);
      }
    }
  }, []);

  // Close citation modal on Escape key
  useEffect(() => {
    if (!selectedAward) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAward(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAward]);

  const filteredCertificates = useMemo(() => {
    const q = certSearchQuery.trim().toLowerCase();
    return AWARD_CERTIFICATES_SLIDES.map((slide, globalIndex) => ({
      slide,
      globalIndex,
    })).filter(({ slide }) => {
      const y = Number(slide.year) || 0;
      const matchesEra =
        certEraFilter === 'all' ||
        (certEraFilter === '2025-2026' && y >= 2025) ||
        (certEraFilter === '2021-2024' && y >= 2021 && y <= 2024) ||
        (certEraFilter === '2002-2017' && y <= 2017);
      if (!matchesEra) return false;
      if (!q) return true;
      const haystack = [
        slide.title.en,
        slide.title.mr,
        slide.issuer.en,
        slide.issuer.mr,
        slide.details.en,
        slide.details.mr,
        slide.year,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [certEraFilter, certSearchQuery]);

  const categoryTabs: Array<{
    id: CategoryFilter;
    label: { en: string; mr: string };
    count: number;
  }> = useMemo(
    () => [
      {
        id: 'all',
        label: { en: 'All Recognitions', mr: 'सर्व राष्ट्रीय सन्मान' },
        count: NATIONAL_RECOGNITIONS.length,
      },
      {
        id: 'icar',
        label: { en: 'ICAR & NIRF Standing', mr: 'ICAR व NIRF मानांकन' },
        count: NATIONAL_RECOGNITIONS.filter((i) => i.category === 'icar').length,
      },
      {
        id: 'ppvfra',
        label: { en: 'PPV & FRA Honours', mr: 'PPV & FRA पुरस्कार' },
        count: NATIONAL_RECOGNITIONS.filter((i) => i.category === 'ppvfra').length,
      },
      {
        id: 'aicrp',
        label: { en: 'AICRP Excellence', mr: 'AICRP संशोधन उत्कृष्टता' },
        count: NATIONAL_RECOGNITIONS.filter((i) => i.category === 'aicrp').length,
      },
      {
        id: 'history',
        label: { en: 'State & Legacy', mr: 'राज्य व ऐतिहासिक सन्मान' },
        count: NATIONAL_RECOGNITIONS.filter((i) => i.category === 'history').length,
      },
    ],
    []
  );

  const filteredRecognitions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NATIONAL_RECOGNITIONS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        item.title.en,
        item.title.mr,
        item.authority.en,
        item.authority.mr,
        item.tag.en,
        item.tag.mr,
        item.year.en,
        item.year.mr,
        item.description.en,
        item.description.mr,
        item.details.en,
        item.details.mr,
        ...item.highlights.map((h) => `${h.en} ${h.mr}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const openRecognitionById = (id: string) => {
    const found = NATIONAL_RECOGNITIONS.find((item) => item.id === id);
    if (found) setSelectedAward(found);
  };

  const selectedIndex = selectedAward
    ? filteredRecognitions.findIndex((item) => item.id === selectedAward.id)
    : -1;

  const navigateModal = (direction: -1 | 1) => {
    if (!filteredRecognitions.length) return;
    if (selectedIndex === -1) {
      setSelectedAward(filteredRecognitions[0]);
      return;
    }
    const nextIndex =
      (selectedIndex + direction + filteredRecognitions.length) % filteredRecognitions.length;
    setSelectedAward(filteredRecognitions[nextIndex]);
  };

  const heroHighlights: Array<{
    id: string;
    stat: { en: string; mr: string };
    title: { en: string; mr: string };
    subtitle: { en: string; mr: string };
    icon: React.ReactNode;
    accentBorder: string;
    badgeBg: string;
    spanFull?: boolean;
  }> = [
    {
      id: 'icar_accreditation',
      stat: { en: 'Grade "A"', mr: 'श्रेणी "अ"' },
      title: { en: 'ICAR Institutional Accreditation', mr: 'ICAR राष्ट्रीय मानांकन' },
      subtitle: { en: 'NAEAB Certified • Valid thru 2028', mr: '२०२८ पर्यंत वैध • सर्वोच्च मानांकन' },
      icon: <ShieldCheck className="w-4 h-4 text-emerald-700" />,
      accentBorder: 'border-l-emerald-600 hover:border-emerald-400',
      badgeBg: 'bg-emerald-100 text-emerald-900',
    },
    {
      id: 'ppvfra_record',
      stat: { en: '121 Varieties', mr: '१२१ वाण विक्रम' },
      title: { en: 'PPV & FRA All-India Record', mr: 'PPV & FRA राष्ट्रीय विक्रम' },
      subtitle: { en: 'Highest Among SAUs • New Delhi (2026)', mr: 'राज्य कृषी विद्यापीठांत सर्वोच्च • नवी दिल्ली (२०२६)' },
      icon: <Crown className="w-4 h-4 text-amber-700" />,
      accentBorder: 'border-l-amber-500 hover:border-amber-400',
      badgeBg: 'bg-amber-100 text-amber-950',
    },
    {
      id: 'water_management',
      stat: { en: `${totalCertSlides} Certificates`, mr: `${totalCertSlides} प्रमाणपत्रे` },
      title: { en: 'AICRP National Centre Awards', mr: 'AICRP राष्ट्रीय केंद्र पुरस्कार' },
      subtitle: { en: 'Water, Vegetables, Pulses, Bajra & Oilseeds', mr: 'सिंचन, भाजीपाला, कडधान्ये व तेलबिया' },
      icon: <Droplets className="w-4 h-4 text-cyan-700" />,
      accentBorder: 'border-l-cyan-600 hover:border-cyan-400',
      badgeBg: 'bg-cyan-100 text-cyan-950',
    },
    {
      id: 'seed_research',
      stat: { en: '56+ Years', mr: '५६+ वर्षे' },
      title: { en: 'Centre of Excellence in Seed & Crops', mr: 'बियाणे व पीक संशोधन उत्कृष्टता' },
      subtitle: { en: 'ICAR, ICRISAT, CGIAR, FAI & NHB Honours', mr: 'ICAR, ICRISAT, CGIAR व FAI सन्मान' },
      icon: <Sprout className="w-4 h-4 text-teal-700" />,
      accentBorder: 'border-l-teal-600 hover:border-teal-400',
      badgeBg: 'bg-teal-100 text-teal-950',
    },
    {
      id: 'nirf_ranking_2023',
      stat: { en: 'Rank 36 (2023)', mr: 'क्रम ३६ (२०२३)' },
      title: {
        en: 'NIRF Ranking — Agriculture & Allied Sectors',
        mr: 'NIRF मानांकन — कृषी व संलग्न क्षेत्रे प्रवर्ग',
      },
      subtitle: {
        en: 'Ranking under Agriculture & Allied Sectors - 36 (2023) • Govt. of India',
        mr: 'कृषी व संलग्न क्षेत्रे प्रवर्गात देशात ३६ वे स्थान (२०२३) • भारत सरकार',
      },
      icon: <Trophy className="w-4 h-4 text-blue-700" />,
      accentBorder: 'border-l-blue-600 hover:border-blue-400',
      badgeBg: 'bg-blue-100 text-blue-950',
      spanFull: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7f4]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-emerald-700 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isMr ? 'मुख्यपृष्ठ' : 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href="/#recognitions"
              className="hover:text-emerald-700 transition-colors"
            >
              {isMr ? 'यश व सन्मान' : 'Achievements & Awards'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-emerald-800">
              {isMr ? 'राष्ट्रीय सन्मान व पुरस्कार' : 'National Honours & Awards'}
            </span>
          </nav>
        </div>
      </div>

      {/* UNIFIED SPLIT HERO: LEFT HEADER + KEY HIGHLIGHTS | RIGHT CERTIFICATES CAROUSEL */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fdfbf6] via-[#f4f8f4] to-[#e9f2ea] border-b-4 border-[#185226]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT HALF: TITLE, SUMMARY & IMPORTANT HIGHLIGHTS */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-extrabold uppercase tracking-wider shadow-2xs">
                <Trophy className="w-4 h-4 text-amber-700" />
                <span>
                  {isMr
                    ? 'महात्मा फुले कृषी विद्यापीठ, राहुरी • गौरव गाथा'
                    : 'MPKV Rahuri • National Roll of Honour'}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-serif tracking-tight text-slate-900 leading-[1.2]">
                  {isMr
                    ? 'राष्ट्रीय सन्मान, प्रमाणपत्रे आणि उत्कृष्टता पुरस्कार'
                    : 'National Honours, Official Certificates & Awards'}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl font-medium">
                  {isMr
                    ? 'ICAR "अ" श्रेणी राष्ट्रीय मानांकन, NIRF २०२३ कृषी व संलग्न क्षेत्रांत देशात ३६ वे स्थान, PPV&FRA अंतर्गत १२१ पीक वाण नोंदणीचा विक्रम आणि २० मूळ प्रमाणपत्रे व पुरस्कारांची सचित्र नोंद.'
                    : 'Celebrating MPKV Rahuri’s ICAR Grade "A" national accreditation, NIRF Rank 36 (2023) in Agriculture & Allied Sectors, all-India PPV & FRA record of 121 registered varieties, and 20 verified award certificates.'}
                </p>
              </div>

              {/* Key Highlight Cards (Important Points) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {heroHighlights.map((point) => (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => openRecognitionById(point.id)}
                    className={`group text-left p-3.5 rounded-xl bg-white border border-stone-200 border-l-4 ${point.accentBorder} ${
                      point.spanFull ? 'sm:col-span-2' : ''
                    } shadow-2xs hover:shadow-md transition-all cursor-pointer`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="p-1.5 rounded-lg bg-stone-50 border border-stone-200">
                        {point.icon}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${point.badgeBg}`}
                      >
                        {isMr ? point.stat.mr : point.stat.en}
                      </span>
                    </div>
                    <h2 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                      {isMr ? point.title.mr : point.title.en}
                    </h2>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {isMr ? point.subtitle.mr : point.subtitle.en}
                    </p>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#certificates-gallery-heading"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#185226] hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
                >
                  <FileBadge2 className="w-4 h-4 text-amber-300" />
                  <span>{isMr ? 'सर्व २० प्रमाणपत्रे पहा' : 'Browse All 20 Certificates'}</span>
                </a>
                <a
                  href="#honours-directory-heading"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 border border-emerald-300 text-xs sm:text-sm font-bold shadow-2xs transition-colors"
                >
                  <span>{isMr ? 'सन्मान नोंदी वाचा' : 'Read Official Citations'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* RIGHT HALF: ARCHIVAL CERTIFICATE CAROUSEL + INFO BELOW */}
            <div className="lg:col-span-6 w-full min-w-0">
              <div
                className="relative group w-full rounded-3xl bg-white p-3.5 sm:p-4 border border-stone-200/90 shadow-xl min-w-0"
                onMouseEnter={() => setIsCarouselPaused(true)}
                onMouseLeave={() => setIsCarouselPaused(false)}
              >
                <div className="relative z-10 w-full aspect-[4/3] rounded-2xl border border-stone-200 overflow-hidden bg-[#0a2015] shadow-inner">
                  {AWARD_CERTIFICATES_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeCertIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setIsGalleryModalOpen(true)}
                        aria-hidden={!isActive}
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`Open full gallery view for ${slide.title.en}`}
                        className={`absolute inset-0 w-full h-full cursor-zoom-in transition-all duration-700 ease-in-out ${
                          isActive
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={slide.src}
                          alt={getBilingual(slide.title)}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          className={`w-full h-full ${
                            slide.isPortrait
                              ? 'object-contain p-1.5 bg-[#0a2015]'
                              : 'object-fill'
                          }`}
                        />
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setIsGalleryModalOpen(true)}
                    className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/25 text-[11px] font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>{isMr ? 'मोठे पहा' : 'View Large'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveCertIndex((prev) => (prev - 1 + totalCertSlides) % totalCertSlides)
                    }
                    aria-label={isMr ? 'मागील प्रमाणपत्र' : 'Previous certificate'}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/75 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveCertIndex((prev) => (prev + 1) % totalCertSlides)}
                    aria-label={isMr ? 'पुढील प्रमाणपत्र' : 'Next certificate'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/75 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/25 flex items-center justify-center transition-all shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-xs border border-white/20 text-[10px] font-bold text-amber-300">
                    <span>
                      {String(activeCertIndex + 1).padStart(2, '0')} / {totalCertSlides}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsCarouselPaused((p) => !p)}
                      aria-label={isCarouselPaused ? 'Play carousel' : 'Pause carousel'}
                      className="text-white/90 hover:text-amber-300 cursor-pointer"
                    >
                      {isCarouselPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Certificate Information Below the Carousel Box */}
                <div className="mt-3 w-full min-w-0 overflow-hidden rounded-2xl bg-stone-50 border border-stone-200 px-4 py-3 text-left space-y-1.5">
                  <div className="w-full min-w-0 flex items-center gap-1.5 text-[11px] font-bold text-emerald-900 uppercase tracking-wider">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                    <span className="shrink-0">{activeCert.year}</span>
                    <span className="text-stone-400 shrink-0">·</span>
                    <span className="min-w-0 flex-1 truncate">{getBilingual(activeCert.issuer)}</span>
                  </div>

                  <div className="w-full min-w-0 text-xs sm:text-sm font-bold text-slate-900 font-serif leading-snug line-clamp-2 break-words">
                    {getBilingual(activeCert.title)}
                  </div>

                  <p className="w-full min-w-0 text-[11px] text-stone-600 leading-relaxed line-clamp-2 break-words">
                    {getBilingual(activeCert.details)}
                  </p>

                  <div className="flex items-center justify-center gap-1 pt-1 flex-wrap">
                    {AWARD_CERTIFICATES_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveCertIndex(idx)}
                        aria-label={`View slide ${idx + 1}: ${slide.title.en}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeCertIndex
                            ? 'w-5 bg-[#185226]'
                            : 'w-1.5 bg-stone-300 hover:bg-emerald-500'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">

        {/* 2. IMAGE-CENTRIC OFFICIAL CERTIFICATES GALLERY GRID */}
        <section aria-labelledby="certificates-gallery-heading" className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-950 text-[11px] font-bold uppercase tracking-wider mb-2">
                <FileBadge2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>{isMr ? 'सचित्र प्रमाणपत्र दालन' : 'Official Visual Archive'}</span>
              </div>
              <h2
                id="certificates-gallery-heading"
                className="text-xl sm:text-2xl font-extrabold text-slate-900"
              >
                {isMr
                  ? 'पुरस्कार प्रमाणपत्रे व सन्मान छायाचित्र संग्रह (२०)'
                  : 'Award Certificates & Ceremony Photo Gallery (20)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isMr
                  ? 'कोणत्याही प्रमाणपत्रावर क्लिक करा — पूर्ण स्क्रीन फोटो गॅलरीमध्ये सविस्तर माहितीसह पाहता येईल.'
                  : 'Click any certificate card below to inspect it in fullscreen photo gallery mode with full details.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', labelEn: 'All (20)', labelMr: 'सर्व (२०)' },
                  { id: '2025-2026', labelEn: '2025–2026', labelMr: '२०२५–२०२६' },
                  { id: '2021-2024', labelEn: '2021–2024', labelMr: '२०२१–२०२४' },
                  { id: '2002-2017', labelEn: '2002–2017', labelMr: '२००२–२०१७' },
                ] as const
              ).map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setCertEraFilter(era.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    certEraFilter === era.id
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  {isMr ? era.labelMr : era.labelEn}
                </button>
              ))}

              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={certSearchQuery}
                  onChange={(e) => setCertSearchQuery(e.target.value)}
                  placeholder={isMr ? 'प्रमाणपत्र शोधा...' : 'Filter certificates...'}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white focus:border-emerald-600 outline-none"
                />
              </div>
            </div>
          </div>

          {filteredCertificates.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <FileBadge2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                {isMr
                  ? 'तुमच्या शोधाशी जुळणारे कोणतेही प्रमाणपत्र आढळले नाही.'
                  : 'No certificates match your current filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredCertificates.map(({ slide, globalIndex }) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setActiveCertIndex(globalIndex);
                    setIsGalleryModalOpen(true);
                  }}
                  aria-label={`Open certificate gallery: ${slide.title.en}`}
                  className="group rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-emerald-400 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#0a2015] border-b border-slate-200 overflow-hidden">
                    <img
                      src={slide.src}
                      alt={getBilingual(slide.title)}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        slide.isPortrait ? 'object-contain p-1.5' : 'object-fill'
                      }`}
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-950/80 text-amber-300 text-[10px] font-bold border border-white/15">
                      {slide.year}
                    </span>
                    <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-slate-900 font-bold text-[11px] shadow-md">
                        <ZoomIn className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{isMr ? 'पहा' : 'View'}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between gap-1.5 w-full min-w-0">
                    <h3 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-800 transition-colors break-words">
                      {getBilingual(slide.title)}
                    </h3>
                    <p className="text-[10px] font-medium text-slate-500 truncate">
                      {getBilingual(slide.issuer)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 3. FILTER BAR + SEARCH + INSTITUTIONAL CITATIONS DIRECTORY */}
        <section aria-labelledby="honours-directory-heading" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-wrap gap-2">
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    <span>{isMr ? tab.label.mr : tab.label.en}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isMr ? 'पुरस्कार किंवा वर्ष शोधा...' : 'Search award, authority or year...'
                }
                aria-label={isMr ? 'पुरस्कार शोधा' : 'Search honours and awards'}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h2
              id="honours-directory-heading"
              className="text-xl sm:text-2xl font-extrabold text-slate-900"
            >
              {isMr ? 'राष्ट्रीय सन्मान व पुरस्कार यादी' : 'National Honours & Citations Directory'}
            </h2>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              {isMr
                ? `${filteredRecognitions.length} पैकी ${NATIONAL_RECOGNITIONS.length} नोंदी दर्शविल्या आहेत`
                : `Showing ${filteredRecognitions.length} of ${NATIONAL_RECOGNITIONS.length} recognitions`}
            </span>
          </div>

          {filteredRecognitions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <Trophy className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-700 font-semibold">
                {isMr
                  ? 'तुमच्या शोधाशी जुळणारे पुरस्कार सापडले नाहीत.'
                  : 'No honours matched your current filter or search.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                {isMr ? 'सर्व नोंदी पुन्हा दर्शवा' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecognitions.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedAward(item)}
                  className={`group rounded-2xl border ${item.styles.border} ${item.styles.cardBg} p-6 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`p-3 rounded-xl ${item.styles.iconBg} shadow-sm ring-1 ring-black/5`}
                      >
                        {renderHonourIcon(item.iconKey, 'w-6 h-6')}
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-sm ${item.styles.yearBg}`}
                      >
                        {isMr ? item.year.mr : item.year.en}
                      </span>
                    </div>

                    <div
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold mb-2.5 ${item.styles.tagBg}`}
                    >
                      {isMr ? item.tag.mr : item.tag.en}
                    </div>

                    <h3
                      className={`text-lg font-extrabold text-slate-900 leading-snug transition-colors ${item.styles.titleHover}`}
                    >
                      {isMr ? item.title.mr : item.title.en}
                    </h3>

                    <p className="mt-1.5 text-xs font-semibold text-slate-600">
                      {isMr ? item.authority.mr : item.authority.en}
                    </p>

                    <p className="mt-3 text-sm text-slate-700 leading-relaxed line-clamp-3">
                      {isMr ? item.description.mr : item.description.en}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs font-bold text-emerald-800">
                    <span className="inline-flex items-center gap-1.5">
                      <span>{isMr ? 'सविस्तर सन्मानपत्र पहा' : 'View Full Citation'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    {item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-[11px] font-bold transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{isMr ? 'अधिकृत PDF' : 'Official PDF'}</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 4. PRINTABLE / EXPORTABLE REGISTER TABLE */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-emerald-50/70">
            <h2 className="text-lg sm:text-xl font-extrabold text-emerald-950">
              {isMr
                ? 'राष्ट्रीय सन्मान व पुरस्कार संक्षिप्त नोंदवही'
                : 'National Honours & Awards Summary Register'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {isMr
                ? 'प्रिंट आणि एक्सेल निर्यातीसाठी तयार केलेली अधिकृत सन्मान तालिका.'
                : 'Structured register ready for print and Excel export via the table toolbar.'}
            </p>
          </div>

          <div className="p-4 sm:p-6 overflow-x-auto">
            <table
              data-table-title={
                isMr
                  ? 'राष्ट्रीय सन्मान व पुरस्कार नोंदवही'
                  : 'National Honours & Awards Register'
              }
              className="w-full text-left border-collapse text-sm"
            >
              <thead>
                <tr className="bg-emerald-900 text-white">
                  <th className="py-3 px-4 font-bold rounded-tl-lg">
                    {isMr ? 'क्र.' : 'Sr. No.'}
                  </th>
                  <th className="py-3 px-4 font-bold">{isMr ? 'वर्ष / कालावधी' : 'Year / Term'}</th>
                  <th className="py-3 px-4 font-bold">
                    {isMr ? 'सन्मान / पुरस्कार नाव' : 'Honour / Award Title'}
                  </th>
                  <th className="py-3 px-4 font-bold">
                    {isMr ? 'प्रदान करणारी संस्था' : 'Conferring Authority'}
                  </th>
                  <th className="py-3 px-4 font-bold">
                    {isMr ? 'प्रवर्ग' : 'Category'}
                  </th>
                  <th className="py-3 px-4 font-bold rounded-tr-lg">
                    {isMr ? 'तपशील' : 'Details'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {NATIONAL_RECOGNITIONS.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="hover:bg-emerald-50/50 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-semibold text-slate-600">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-900 whitespace-nowrap">
                      {isMr ? item.year.mr : item.year.en}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {isMr ? item.title.mr : item.title.en}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {isMr ? item.authority.mr : item.authority.en}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold ${item.styles.tagBg}`}
                      >
                        {isMr ? item.tag.mr : item.tag.en}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => setSelectedAward(item)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-2 cursor-pointer"
                      >
                        <span>{isMr ? 'पहा' : 'Inspect'}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Full Citation Modal */}
      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-modal-title"
          onClick={() => setSelectedAward(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white p-6 flex items-start justify-between gap-4 border-b-4 border-amber-400">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl shrink-0 ${selectedAward.styles.iconBg}`}>
                  {renderHonourIcon(selectedAward.iconKey, 'w-7 h-7')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white ${selectedAward.styles.yearBg}`}
                    >
                      {isMr ? selectedAward.year.mr : selectedAward.year.en}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30">
                      {isMr ? selectedAward.tag.mr : selectedAward.tag.en}
                    </span>
                  </div>
                  <h3 id="award-modal-title" className="text-xl sm:text-2xl font-extrabold leading-snug">
                    {isMr ? selectedAward.title.mr : selectedAward.title.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                    {isMr ? selectedAward.authority.mr : selectedAward.authority.en}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label={isMr ? 'बंद करा' : 'Close dialog'}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
                {isMr ? selectedAward.description.mr : selectedAward.description.en}
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  {isMr ? 'सविस्तर पार्श्वभूमी व योगदान' : 'Citation Details & Institutional Impact'}
                </h4>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {isMr ? selectedAward.details.mr : selectedAward.details.en}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                  {isMr ? 'प्रमुख ठळक वैशिष्ट्ये' : 'Key Highlights'}
                </h4>
                <ul className="space-y-2">
                  {selectedAward.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{isMr ? highlight.mr : highlight.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateModal(-1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{isMr ? 'मागील' : 'Prev'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateModal(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <span>{isMr ? 'पुढील' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedAward.pdfUrl && (
                  <a
                    href={selectedAward.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {selectedAward.pdfLabel
                        ? isMr
                          ? selectedAward.pdfLabel.mr
                          : selectedAward.pdfLabel.en
                        : isMr
                          ? 'अधिकृत दस्तऐवज पहा (PDF)'
                          : 'View Official PDF'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {isMr ? 'बंद करा' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Photo Gallery Lightbox Modal */}
      <CertificateGalleryModal
        isOpen={isGalleryModalOpen}
        slides={AWARD_CERTIFICATES_SLIDES}
        activeIndex={activeCertIndex}
        onChangeIndex={setActiveCertIndex}
        onClose={() => setIsGalleryModalOpen(false)}
      />
    </div>
  );
};
