'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  X,
  ChevronRight,
  ExternalLink,
  Phone,
  FileText,
  Sparkles,
  ArrowRight,
  Sprout,
  GraduationCap,
  Microscope,
  FileSpreadsheet,
  Building2,
  BookOpen,
  HelpCircle
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  ensureFullCorpusLoaded,
  getSearchSuggestions,
  getPopularSearches,
  isFullCorpusLoaded,
  SearchResult,
  SearchCategory
} from '@/lib/searchService';

interface SearchAutocompleteProps {
  variant?: 'topbar' | 'mobile' | 'page';
  placeholder?: string;
  autoFocus?: boolean;
  initialQuery?: string;
  onSelect?: () => void;
  onClose?: () => void;
  className?: string;
}

export const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  variant = 'topbar',
  placeholder,
  autoFocus = false,
  initialQuery = '',
  onSelect,
  onClose,
  className = ''
}) => {
  const { language } = useLanguage();
  const router = useRouter();
  const listboxId = useId();

  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [corpusReady, setCorpusReady] = useState<boolean>(() => isFullCorpusLoaded());

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isMr = language === 'mr';

  useEffect(() => {
    if (corpusReady) return;
    if (!isOpen && !isFocused && !query.trim()) return;
    let active = true;
    ensureFullCorpusLoaded().then((loaded) => {
      if (active && loaded) setCorpusReady(true);
    });
    return () => {
      active = false;
    };
  }, [corpusReady, isOpen, isFocused, query]);

  // Compute word-to-word suggestions across the full website corpus
  const suggestions: SearchResult[] = query.trim()
    ? getSearchSuggestions(query, 8, language)
    : [];

  const popularSearches = getPopularSearches(language);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
        if (onClose && variant === 'topbar') {
          onClose();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, variant]);

  // Reset selected index when suggestions change
  useEffect(() => {
    setSelectedIndex(-1);
  }, [query]);

  // Sync initial query
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const handleNavigate = (href: string, external?: boolean) => {
    setIsOpen(false);
    setIsFocused(false);
    if (onSelect) onSelect();

    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      window.location.href = href;
    } else {
      router.push(href);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      const selected = suggestions[selectedIndex];
      handleNavigate(selected.href, selected.external);
    } else {
      setIsOpen(false);
      setIsFocused(false);
      if (onSelect) onSelect();
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      if (suggestions.length > 0) {
        setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      if (suggestions.length > 0) {
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setIsFocused(false);
      inputRef.current?.blur();
      if (onClose) onClose();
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

  const getCategoryIcon = (category: SearchCategory) => {
    switch (category) {
      case 'farmer':
        return <Sprout className="w-3 h-3 text-emerald-600" />;
      case 'research':
        return <Microscope className="w-3 h-3 text-purple-600" />;
      case 'academics':
        return <GraduationCap className="w-3 h-3 text-blue-600" />;
      case 'notices':
        return <FileSpreadsheet className="w-3 h-3 text-amber-600" />;
      case 'facilities':
        return <BookOpen className="w-3 h-3 text-rose-600" />;
      case 'governance':
        return <Building2 className="w-3 h-3 text-slate-600" />;
      default:
        return <HelpCircle className="w-3 h-3 text-stone-500" />;
    }
  };

  const defaultPlaceholder = isMr
    ? 'विद्यापीठ पोर्टलवर शोधा (बियाणे, भरती, महाविद्यालये...)'
    : 'Search portal (seeds, recruitment, colleges, varieties...)';

  // Sizing by variant
  const isPage = variant === 'page';
  const isMobile = variant === 'mobile';

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
    >
      <form onSubmit={handleSubmit} className="relative w-full flex items-center">
        {/* Search Icon */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
          <Search className={isPage ? 'w-5 h-5 text-emerald-700' : 'w-3.5 h-3.5 text-slate-500'} />
        </div>

        {/* Input Box */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          placeholder={placeholder || defaultPlaceholder}
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls={listboxId}
          className={`w-full bg-white transition-all text-slate-800 placeholder-slate-400 border focus:outline-none ${
            isPage
              ? 'pl-11 pr-24 py-3.5 text-base sm:text-lg rounded-2xl border-slate-300 shadow-md focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20'
              : isMobile
              ? 'pl-9 pr-16 py-2.5 text-sm rounded-xl border-slate-200 shadow-2xs focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/30'
              : 'pl-8 pr-16 py-1.5 w-48 sm:w-64 md:w-72 lg:w-80 text-xs rounded-xl border-slate-200/90 shadow-2xs focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/30 focus:w-64 sm:focus:w-80 md:focus:w-96'
          }`}
        />

        {/* Right side buttons inside input */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
                inputRef.current?.focus();
              }}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {isPage && (
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#2d6445] hover:bg-[#214f35] text-white text-sm font-semibold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isMr ? 'शोधा' : 'Search'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className={`absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150 ${
            variant === 'topbar' ? 'min-w-[320px] sm:min-w-[420px] md:min-w-[480px] max-w-[calc(100vw-2rem)] right-0 sm:right-auto' : 'w-full'
          }`}
        >
          {/* Case 1: Suggestions when user has typed text */}
          {query.trim().length > 0 && suggestions.length > 0 && (
            <div className="flex flex-col">
              <div className="px-3.5 py-2 bg-slate-50/80 border-b border-slate-150 flex items-center justify-between text-[11px] text-slate-500 font-medium select-none">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>
                    {isMr
                      ? `'${query}' साठी सुचवलेले निकाल (${suggestions.length})`
                      : `Suggestions for '${query}' (${suggestions.length})`}
                  </span>
                </span>
                <span className="text-[10px] text-slate-400 hidden sm:inline">
                  {isMr ? 'नेव्हिगेट करण्यासाठी ↑↓ वापरा' : 'Use ↑↓ to navigate'}
                </span>
              </div>

              <div className="max-h-[360px] overflow-y-auto divide-y divide-slate-100 overscroll-contain">
                {suggestions.map((item, idx) => {
                  const isSelected = selectedIndex === idx;
                  const primaryTitle = isMr ? item.title.mr : item.title.en;
                  const secondaryTitle = isMr ? item.title.en : item.title.mr;
                  const categoryName = isMr ? item.categoryLabel.mr : item.categoryLabel.en;
                  const badgeText = item.badge ? (isMr ? item.badge.mr : item.badge.en) : null;

                  return (
                    <div
                      key={item.id}
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleNavigate(item.href, item.external)}
                      className={`px-3.5 py-2.5 flex items-start justify-between gap-3 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-emerald-50/90 text-slate-900'
                          : 'hover:bg-slate-50/80 text-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="mt-0.5 p-1 rounded-md bg-white border border-slate-200/80 shrink-0 shadow-2xs">
                          {getCategoryIcon(item.category)}
                        </div>

                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-xs sm:text-[13px] text-slate-900 leading-snug line-clamp-1">
                              {primaryTitle}
                            </span>
                            {badgeText && (
                              <span className="text-[9.5px] font-semibold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                                {badgeText}
                              </span>
                            )}
                          </div>

                          {item.matchedSnippet ? (
                            <span className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                              {item.matchedSnippet}
                            </span>
                          ) : (
                            secondaryTitle &&
                            secondaryTitle !== primaryTitle && (
                              <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {secondaryTitle}
                              </span>
                            )
                          )}

                          <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-400">
                            <span
                              className={`px-1.5 py-0.2 rounded-md font-medium border text-[9.5px] ${getCategoryBadgeClass(
                                item.category
                              )}`}
                            >
                              {categoryName}
                            </span>
                            {item.subtitle && (
                              <span className="truncate">
                                • {isMr ? item.subtitle.mr : item.subtitle.en}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center text-slate-400 mt-1">
                        {item.external ? (
                          <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
                        ) : item.href.startsWith('tel:') ? (
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        ) : item.href.endsWith('.pdf') ? (
                          <FileText className="w-3.5 h-3.5 text-rose-600" />
                        ) : (
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isSelected ? 'text-emerald-700 translate-x-0.5' : 'text-slate-300'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* View all results button */}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-emerald-50 text-[#2d6445] text-xs font-semibold flex items-center justify-between border-t border-slate-200/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5" />
                  <span>
                    {isMr
                      ? `'${query}' साठी सर्व निकाल पहा`
                      : `View all results for '${query}'`}
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Case 2: No suggestions found for query */}
          {query.trim().length > 0 && suggestions.length === 0 && (
            <div className="p-5 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
                <Search className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                {isMr
                  ? `'${query}' साठी कोणतेही थेट निकाल आढळले नाहीत`
                  : `No direct matches found for '${query}'`}
              </p>
              <p className="text-[11px] text-slate-500 mt-1 max-w-xs">
                {isMr
                  ? 'कृपया वेगळा शब्द टाकून पहा किंवा संपूर्ण पोर्टलवर शोधा.'
                  : 'Try alternate keywords or search the comprehensive portal index.'}
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="mt-3 px-3.5 py-1.5 bg-[#2d6445] hover:bg-[#214f35] text-white text-xs font-medium rounded-xl transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <span>{isMr ? 'संपूर्ण पोर्टलवर शोधा' : 'Search Entire Portal'}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Case 3: Empty query (Popular quick search tags) */}
          {!query.trim() && (
            <div className="p-3.5 flex flex-col">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{isMr ? 'लोकप्रिय शोध' : 'Popular Searches'}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {popularSearches.map((pop, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setQuery(pop.query);
                      inputRef.current?.focus();
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 hover:bg-emerald-50 hover:text-[#2d6445] hover:border-emerald-200 border border-slate-200/80 text-slate-700 transition-all cursor-pointer flex items-center gap-1"
                  >
                    <span>{pop.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-400">
                <span>{isMr ? 'मफुकृवि राहुरी अधिकृत शोध' : 'MPKV Rahuri Official Search'}</span>
                <Link
                  href="/search"
                  onClick={() => {
                    setIsOpen(false);
                    if (onSelect) onSelect();
                  }}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {isMr ? 'प्रगत शोध पृष्ठ →' : 'Advanced Search →'}
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
