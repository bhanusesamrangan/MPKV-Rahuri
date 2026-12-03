'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  ExternalLink,
  Phone,
  FileText,
  ChevronRight,
  Sparkles,
  BookOpen,
  Sprout,
  GraduationCap,
  Microscope,
  FileSpreadsheet,
  Building2,
  HelpCircle,
  RotateCcw,
  Home
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  ensureFullCorpusLoaded,
  isFullCorpusLoaded,
  searchPortal,
  getAllCategories,
  getPopularSearches,
  SearchResult,
  SearchCategory
} from '@/lib/searchService';
import { SearchAutocomplete } from '@/components/SearchAutocomplete';

function SearchResultsInner() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const isMr = language === 'mr';

  // Read ?q= or ?search=
  const initialQuery = searchParams.get('q') || searchParams.get('search') || '';
  const initialCat = (searchParams.get('category') as SearchCategory) || 'all';

  const [activeQuery, setActiveQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>(initialCat);
  const [corpusReady, setCorpusReady] = useState<boolean>(() => isFullCorpusLoaded());

  useEffect(() => {
    if (corpusReady) return;
    let active = true;
    ensureFullCorpusLoaded().then((loaded) => {
      if (active && loaded) setCorpusReady(true);
    });
    return () => {
      active = false;
    };
  }, [corpusReady]);

  // Sync with URL query parameter changes
  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('search') || '';
    const cat = (searchParams.get('category') as SearchCategory) || 'all';
    setActiveQuery(q);
    setSelectedCategory(cat);
  }, [searchParams]);

  const allCategories = getAllCategories(language);

  // Perform word-to-word search across all website pages & categories
  const allResults = useMemo(() => {
    return activeQuery.trim() ? searchPortal(activeQuery, 'all', language) : [];
  }, [activeQuery, language, corpusReady]);

  // Filter by selected category
  const filteredResults = useMemo(() => {
    if (selectedCategory === 'all') return allResults;
    return allResults.filter((r) => r.category === selectedCategory);
  }, [allResults, selectedCategory]);

  // Compute count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allResults.length };
    allResults.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, [allResults]);

  const handleCategoryChange = (cat: SearchCategory) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'all') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    router.replace(`/search?${params.toString()}`);
  };

  const getCategoryIcon = (category: SearchCategory) => {
    switch (category) {
      case 'farmer':
        return <Sprout className="w-4 h-4 text-emerald-600" />;
      case 'research':
        return <Microscope className="w-4 h-4 text-purple-600" />;
      case 'academics':
        return <GraduationCap className="w-4 h-4 text-blue-600" />;
      case 'notices':
        return <FileSpreadsheet className="w-4 h-4 text-amber-600" />;
      case 'facilities':
        return <BookOpen className="w-4 h-4 text-rose-600" />;
      case 'governance':
        return <Building2 className="w-4 h-4 text-slate-600" />;
      default:
        return <HelpCircle className="w-4 h-4 text-stone-500" />;
    }
  };

  const getCategoryBadgeClass = (category: SearchCategory) => {
    switch (category) {
      case 'farmer':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'research':
        return 'bg-purple-50 text-purple-800 border-purple-200';
      case 'academics':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'notices':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'extension':
        return 'bg-teal-50 text-teal-800 border-teal-200';
      case 'facilities':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'governance':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'services':
        return 'bg-cyan-50 text-cyan-800 border-cyan-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] py-6 sm:py-10">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          className="flex items-center gap-2 text-xs text-slate-500 mb-6 select-none"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-emerald-800 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{isMr ? 'मुख्यपृष्ठ' : 'Home'}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {isMr ? 'विद्यापीठ शोध दालन' : 'Search Portal'}
          </span>
          {activeQuery && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-emerald-800 font-medium truncate max-w-xs">
                &ldquo;{activeQuery}&rdquo;
              </span>
            </>
          )}
        </nav>

        {/* Hero Search Section */}
        <div className="bg-gradient-to-br from-emerald-900 via-[#1e4832] to-[#143323] text-white rounded-3xl p-6 sm:p-10 shadow-xl mb-8 relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3.5 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isMr ? 'अधिकृत विद्यापीठ शोध' : 'MPKV Rahuri Search'}</span>
            </span>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2 leading-[1.45]">
              {isMr ? 'विद्यापीठ माहिती व सेवा शोध' : 'Search University Portal'}
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 mb-6 max-w-xl">
              {isMr
                ? '१६०+ विद्यापीठ पृष्ठे, संशोधन वाण, बियाणे उपलब्धता, ई-निविदा व भरती जाहिराती शोधा.'
                : 'Search across 160+ university pages, research varieties, seed stock, e-tenders, and recruitment.'}
            </p>

            {/* Main Interactive Search Autocomplete Bar */}
            <div className="w-full max-w-2xl text-left">
              <SearchAutocomplete
                variant="page"
                initialQuery={activeQuery}
                placeholder={
                  isMr
                    ? 'शोधण्यासाठी शब्द टाका (उदा. बियाणे, हरभरा, भरती, महाविद्यालये...)'
                    : 'Search keywords (e.g. seeds, chickpea, recruitment, colleges...)'
                }
                autoFocus={!activeQuery}
              />
            </div>
          </div>
        </div>

        {/* Search Results Area */}
        {activeQuery.trim() ? (
          <div className="w-full flex flex-col gap-6">
            {/* Filter Tabs & Stats Bar */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-150 pb-3.5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
                  <span className="text-sm sm:text-base font-bold text-slate-800">
                    {isMr
                      ? `'${activeQuery}' साठी शोध निकाल`
                      : `Search Results for '${activeQuery}'`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                    {filteredResults.length} {isMr ? 'निकाल' : 'results'}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    onClick={() => {
                      router.push('/search');
                      setActiveQuery('');
                    }}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isMr ? 'शोध पूर्ववत करा' : 'Reset search'}</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Pills with Live Counts */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {allCategories.map((cat) => {
                  const count = categoryCounts[cat.id] || 0;
                  const isSelected = selectedCategory === cat.id;

                  // Only show categories that have results or 'all'
                  if (cat.id !== 'all' && count === 0) return null;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#2d6445] text-white border-[#214f35] shadow-xs'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results Grid / List */}
            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredResults.map((item) => {
                  const primaryTitle = isMr ? item.title.mr : item.title.en;
                  const secondaryTitle = isMr ? item.title.en : item.title.mr;
                  const categoryName = isMr ? item.categoryLabel.mr : item.categoryLabel.en;
                  const description = item.description
                    ? isMr
                      ? item.description.mr
                      : item.description.en
                    : null;
                  const badgeText = item.badge
                    ? isMr
                      ? item.badge.mr
                      : item.badge.en
                    : null;

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {/* Top Metadata Header */}
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${getCategoryBadgeClass(
                              item.category
                            )}`}
                          >
                            {getCategoryIcon(item.category)}
                            <span>{categoryName}</span>
                          </span>

                          {badgeText && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                              {badgeText}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                          {primaryTitle}
                        </h2>

                        {secondaryTitle && secondaryTitle !== primaryTitle && (
                          <p className="text-xs text-slate-500 font-medium mt-0.5">
                            {secondaryTitle}
                          </p>
                        )}

                        {/* Description or Full-Text Matched Snippet */}
                        {(item.matchedSnippet || description) && (
                          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-2.5 line-clamp-2">
                            {item.matchedSnippet || description}
                          </p>
                        )}
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 truncate max-w-[200px]">
                          {item.subtitle ? (isMr ? item.subtitle.mr : item.subtitle.en) : ''}
                        </span>

                        {item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                          >
                            <span>{isMr ? 'बाह्य पोर्टल' : 'Open Portal'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : item.href.startsWith('tel:') ? (
                          <a
                            href={item.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{isMr ? 'कॉल करा' : 'Call Now'}</span>
                          </a>
                        ) : item.href.endsWith('.pdf') ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-900 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>{isMr ? 'दस्तऐवज (PDF)' : 'View Document'}</span>
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2d6445] group-hover:text-[#214f35] transition-colors"
                          >
                            <span>{isMr ? 'पृष्ठ उघडा' : 'Open Page'}</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* No Results in selected category */
              <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-800">
                  {isMr
                    ? `या प्रवर्गात '${activeQuery}' साठी कोणतेही निकाल नाहीत`
                    : `No results found in this category for '${activeQuery}'`}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md">
                  {isMr
                    ? 'कृपया इतर प्रवर्गांमध्ये तपासा किंवा सर्व निकाल पर्याय निवडा.'
                    : 'Try checking other categories or select "All Results" to view all matches.'}
                </p>
                <button
                  onClick={() => handleCategoryChange('all')}
                  className="mt-4 px-4 py-2 bg-[#2d6445] hover:bg-[#214f35] text-white text-xs font-semibold rounded-xl transition-colors shadow-2xs"
                >
                  {isMr ? 'सर्व निकाल पहा' : 'View All Results'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Empty Search State: Popular Categories and Quick Links */
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-2xs">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{isMr ? 'वारंवार शोधले जाणारे विषय' : 'Frequently Searched Topics'}</span>
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                {isMr
                  ? 'खालीलपैकी एका विषयावर क्लिक करून थेट माहिती मिळवा:'
                  : 'Click on any topic below to explore relevant university records:'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {getPopularSearches(language).map((pop, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveQuery(pop.query);
                      router.push(`/search?q=${encodeURIComponent(pop.query)}`);
                    }}
                    className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/80 border border-slate-200/90 hover:border-emerald-300 transition-all text-left group cursor-pointer"
                  >
                    <span className="text-xs sm:text-[13px] font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors block leading-tight">
                      {pop.label}
                    </span>
                    <span className="text-[10px] text-slate-400 group-hover:text-emerald-600 transition-colors mt-1 block">
                      {isMr ? 'शोधण्यासाठी क्लिक करा →' : 'Click to search →'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Portal Jump Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/seeds-availability"
                className="bg-emerald-50/60 hover:bg-emerald-50 rounded-2xl p-5 border border-emerald-200/80 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                  <Sprout className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-emerald-950 group-hover:text-emerald-800">
                  {isMr ? 'थेट बियाणे उपलब्धता पोर्टल' : 'Real-Time Seeds Availability'}
                </h3>
                <p className="text-xs text-emerald-800/80 mt-1">
                  {isMr
                    ? 'हरभरा, गहू, ज्वारी व इतर पिकांचा थेट साठा व विक्री दर.'
                    : 'Check live seed stock, certified varieties, and bag rates.'}
                </p>
              </Link>

              <Link
                href="/tenders"
                className="bg-amber-50/60 hover:bg-amber-50 rounded-2xl p-5 border border-amber-200/80 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-3">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-amber-950 group-hover:text-amber-800">
                  {isMr ? 'ई-निविदा व भरती सूचना' : 'E-Tenders & Recruitments'}
                </h3>
                <p className="text-xs text-amber-800/80 mt-1">
                  {isMr
                    ? 'सध्या सुरू असलेल्या निविदा, कंत्राटी पदे व अधिकृत जाहिराती.'
                    : 'Active procurement tenders, job advertisements, and notices.'}
                </p>
              </Link>

              <Link
                href="/education/constituent-colleges"
                className="bg-blue-50/60 hover:bg-blue-50 rounded-2xl p-5 border border-blue-200/80 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-blue-950 group-hover:text-blue-800">
                  {isMr ? 'घटक व संलग्न महाविद्यालये' : 'Constituent & Affiliated Colleges'}
                </h3>
                <p className="text-xs text-blue-800/80 mt-1">
                  {isMr
                    ? 'पुणे, धुळे, कोल्हापूर, कराड येथील कृषी व अभियांत्रिकी महाविद्यालये.'
                    : 'Agricultural & engineering colleges across Pune, Dhule, Kolhapur.'}
                </p>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SearchResultsClient() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[60vh] flex items-center justify-center text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 animate-spin text-emerald-700" />
            <span>Loading search portal...</span>
          </div>
        </div>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
