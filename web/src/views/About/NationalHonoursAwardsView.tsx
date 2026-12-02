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
  Flame,
  Home,
  Medal,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  HonourCategory,
  HonourIconKey,
  NATIONAL_RECOGNITIONS,
  RecognitionItem,
} from '@/data/honoursAwardsData';

type CategoryFilter = 'all' | HonourCategory;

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
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAward, setSelectedAward] = useState<RecognitionItem | null>(null);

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
        label: { en: 'ICAR Standing', mr: 'ICAR मानांकन' },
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

  const apexBadges: Array<{
    id: string;
    label: { en: string; mr: string };
    icon: React.ReactNode;
    pillClass: string;
  }> = [
    {
      id: 'ppvfra_record',
      label: { en: 'PPV&FRA Record Holder', mr: 'PPV&FRA राष्ट्रीय विक्रम' },
      icon: <Crown className="w-3.5 h-3.5" />,
      pillClass: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
    },
    {
      id: 'icar_accreditation',
      label: { en: 'ICAR Grade "A" Accredited', mr: 'ICAR "अ" श्रेणी मानांकित' },
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      pillClass: 'bg-emerald-100 hover:bg-white text-emerald-950',
    },
    {
      id: 'seed_research',
      label: { en: 'National Seed Leader', mr: 'राष्ट्रीय बियाणे नेतृत्व' },
      icon: <Sprout className="w-3.5 h-3.5" />,
      pillClass: 'bg-teal-100 hover:bg-white text-teal-950',
    },
  ];

  const apexPillars: Array<{
    id: string;
    badge: { en: string; mr: string };
    title: { en: string; mr: string };
    subtitle: { en: string; mr: string };
    icon: React.ReactNode;
    badgeClass: string;
    accentText: string;
  }> = [
    {
      id: 'icar_accreditation',
      badge: { en: 'Grade "A"', mr: 'श्रेणी "अ"' },
      title: { en: 'ICAR National Standing', mr: 'ICAR राष्ट्रीय मानांकन' },
      subtitle: {
        en: 'Valid thru 2028 • Top Agricultural Rank',
        mr: '२०२८ पर्यंत वैध • सर्वोच्च कृषी मानांकन',
      },
      icon: <ShieldCheck className="w-4 h-4 text-emerald-700" />,
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      accentText: 'group-hover:text-emerald-700',
    },
    {
      id: 'ppvfra_record',
      badge: { en: '2-Time Winner', mr: 'दुहेरी विजेता' },
      title: { en: 'PPV & FRA Leadership', mr: 'PPV & FRA राष्ट्रीय नेतृत्व' },
      subtitle: {
        en: 'Highest Plant Genome Registrations',
        mr: 'विक्रमी वाण नोंदणी व शेतकरी संरक्षण',
      },
      icon: <Crown className="w-4 h-4 text-amber-700" />,
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      accentText: 'group-hover:text-amber-700',
    },
    {
      id: 'water_management',
      badge: { en: '2024 National', mr: '२०२४ राष्ट्रीय' },
      title: { en: 'Best AICRP Water Centre', mr: 'सर्वोत्कृष्ट जल व्यवस्थापन केंद्र' },
      subtitle: {
        en: 'Micro-Irrigation & Precision Tech',
        mr: 'सूक्ष्म सिंचन व जलसंधारण तंत्रज्ञान',
      },
      icon: <Droplets className="w-4 h-4 text-sky-700" />,
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
      accentText: 'group-hover:text-sky-700',
    },
    {
      id: 'vegetable_aicrp',
      badge: { en: '2023 Best Centre', mr: '२०२३ सर्वोत्कृष्ट' },
      title: { en: 'Best AICRP Vegetable Unit', mr: 'सर्वोत्कृष्ट भाजीपाला संशोधन केंद्र' },
      subtitle: {
        en: 'Phule Hybrid Vegetable Innovations',
        mr: 'फुले संकरित भाजीपाला वाण संशोधन',
      },
      icon: <Sparkles className="w-4 h-4 text-teal-700" />,
      badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
      accentText: 'group-hover:text-teal-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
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

      {/* Emerald-and-Gold Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white border-b-4 border-amber-400">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider mb-4">
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>
                  {isMr
                    ? 'महात्मा फुले कृषी विद्यापीठ, राहुरी • गौरव गाथा'
                    : 'Mahatma Phule Krishi Vidyapeeth, Rahuri • Roll of Honour'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.45]">
                {isMr
                  ? 'राष्ट्रीय सन्मान, मानांकने आणि उत्कृष्टता पुरस्कार'
                  : 'National Honours, Accreditations & Excellence Awards'}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-emerald-100 leading-relaxed max-w-2xl">
                {isMr
                  ? 'ICAR "अ" श्रेणी राष्ट्रीय मानांकन, PPV&FRA वाण नोंदणीतील विक्रम आणि भारतीय कृषी संशोधन परिषदेच्या अखिल भारतीय समन्वित संशोधन प्रकल्पांमधून मिळालेल्या राष्ट्रीय पुरस्कारांची सविस्तर नोंद.'
                  : 'Verified record of MPKV Rahuri’s ICAR Grade "A" national standing, Plant Genome Saviour & PPV&FRA leadership, Best AICRP Research Centre awards, and historic Golden Jubilee honours.'}
              </p>
            </div>

            {/* Hero Quick Stat Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3">
                <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  {isMr ? 'ICAR मानांकन' : 'ICAR Standing'}
                </div>
                <div className="text-xl font-extrabold text-white mt-0.5">
                  {isMr ? 'श्रेणी "अ"' : 'Grade "A"'}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3">
                <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  {isMr ? 'नोंदवलेले सन्मान' : 'Verified Honours'}
                </div>
                <div className="text-xl font-extrabold text-white mt-0.5">
                  {NATIONAL_RECOGNITIONS.length} {isMr ? 'राष्ट्रीय/राज्य' : 'Citations'}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3">
                <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  {isMr ? 'PPV&FRA पुरस्कार' : 'PPV & FRA'}
                </div>
                <div className="text-xl font-extrabold text-white mt-0.5">
                  {isMr ? 'दुहेरी विजेता' : '2x National'}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3">
                <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  {isMr ? 'समर्पित वारसा' : 'Legacy'}
                </div>
                <div className="text-xl font-extrabold text-white mt-0.5">
                  {isMr ? '५६+ वर्षे' : '56+ Years'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Dual Apex Trophy Showcase */}
        <section className="rounded-2xl overflow-hidden bg-white border border-emerald-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Trophy Image Column */}
            <div className="lg:col-span-5 relative bg-emerald-950 min-h-[260px] flex items-center justify-center p-5">
              <img
                src="/media/images/icar_ppvfra_excellence_award.jpg"
                alt={
                  isMr
                    ? 'ICAR आणि PPV&FRA राष्ट्रीय उत्कृष्टता सन्मानचिन्ह'
                    : 'ICAR Grade A Accreditation and PPV&FRA National Excellence Trophy'
                }
                className="w-full h-full max-h-[340px] object-cover rounded-xl border border-amber-400/30 shadow-lg"
              />
              <div className="absolute bottom-7 left-7 right-7 bg-emerald-950/90 backdrop-blur-md border border-amber-400/40 rounded-lg px-4 py-2.5 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>
                    {isMr
                      ? 'राष्ट्रीय कृषी संशोधन आणि वाण संवर्धन सर्वोच्च सन्मान'
                      : 'Apex National Recognition in Agricultural Research & Germplasm'}
                  </span>
                </div>
              </div>
            </div>

            {/* Apex Highlights Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-emerald-50/60 via-white to-amber-50/40">
              <div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {apexBadges.map((badge) => (
                    <button
                      key={badge.id}
                      type="button"
                      onClick={() => openRecognitionById(badge.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs tracking-wide shadow-sm transition-transform hover:scale-105 cursor-pointer ${badge.pillClass}`}
                    >
                      {badge.icon}
                      <span>{isMr ? badge.label.mr : badge.label.en}</span>
                    </button>
                  ))}
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {isMr
                    ? 'सर्वोच्च राष्ट्रीय मानांकने व प्रकल्प उत्कृष्टता'
                    : 'Apex National Accreditations & Centre Excellence'}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isMr
                    ? 'संपूर्ण प्रकल्प व सन्मानाची सविस्तर माहिती पाहण्यासाठी खालील मुख्य स्तंभांवर क्लिक करा.'
                    : 'Select any flagship pillar below to inspect official awarding bodies, dates, and research impact.'}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {apexPillars.map((pillar) => (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => openRecognitionById(pillar.id)}
                      className="group text-left p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                          {pillar.icon}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${pillar.badgeClass}`}
                        >
                          {isMr ? pillar.badge.mr : pillar.badge.en}
                        </span>
                      </div>
                      <h3
                        className={`font-bold text-sm sm:text-base text-slate-900 transition-colors ${pillar.accentText}`}
                      >
                        {isMr ? pillar.title.mr : pillar.title.en}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        {isMr ? pillar.subtitle.mr : pillar.subtitle.en}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar + Search */}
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
              {isMr ? 'राष्ट्रीय सन्मान व पुरस्कार यादी' : 'National Honours & Awards Directory'}
            </h2>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              {isMr
                ? `${filteredRecognitions.length} पैकी ${NATIONAL_RECOGNITIONS.length} नोंदी दर्शविल्या आहेत`
                : `Showing ${filteredRecognitions.length} of ${NATIONAL_RECOGNITIONS.length} recognitions`}
            </span>
          </div>

          {/* Connected Recognitions Grid */}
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

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-bold text-emerald-800">
                    <span>{isMr ? 'सविस्तर सन्मानपत्र पहा' : 'View Full Citation'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Printable / Exportable Register Table */}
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
            {/* Modal Header */}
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

            {/* Modal Body */}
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

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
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
      )}
    </div>
  );
};
