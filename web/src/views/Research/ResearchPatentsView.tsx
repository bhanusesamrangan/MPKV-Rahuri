'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  FileBadge2,
  Hash,
  LayoutGrid,
  ListOrdered,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  PATENT_CATEGORIES,
  REGISTERED_PATENTS,
  type PatentCategoryId,
  type PatentRecord
} from '@/data/patentsData';
import { ResearchBreadcrumb } from './components/ResearchBreadcrumb';
import { ResearchHero } from './components/ResearchHero';

interface ResearchPatentsViewProps {
  pageData?: any;
}

const CATEGORY_BADGE_STYLES: Record<PatentCategoryId, string> = {
  'fruit-beverage': 'bg-amber-50 text-amber-950 border-amber-300',
  dairy: 'bg-cyan-50 text-cyan-950 border-cyan-300',
  'machinery-ai': 'bg-purple-50 text-purple-950 border-purple-300',
  'bakery-nutrition': 'bg-emerald-50 text-emerald-950 border-emerald-300'
};

export const ResearchPatentsView: React.FC<ResearchPatentsViewProps> = () => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'gallery' | 'table'>('gallery');
  const [activePatent, setActivePatent] = useState<PatentRecord | null>(null);
  const [zoomLevel, setZoomLevel] = useState<1 | 1.5 | 2>(1);

  const filteredPatents = REGISTERED_PATENTS.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCategory;
    const matchesSearch =
      p.patentNo.toLowerCase().includes(q) ||
      p.applicationNo.toLowerCase().includes(q) ||
      p.nameOfPatent.toLowerCase().includes(q) ||
      p.nameMr.toLowerCase().includes(q) ||
      p.dateOfGrant.toLowerCase().includes(q) ||
      p.categoryEn.toLowerCase().includes(q) ||
      (p.inventors && p.inventors.some((inv) => inv.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });

  const openCertificateModal = (patent: PatentRecord) => {
    setActivePatent(patent);
    setZoomLevel(1);
  };

  const navigateModal = (direction: -1 | 1) => {
    if (!activePatent || filteredPatents.length === 0) return;
    const currentIdx = filteredPatents.findIndex((item) => item.id === activePatent.id);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx = (baseIdx + direction + filteredPatents.length) % filteredPatents.length;
    setActivePatent(filteredPatents[nextIdx]);
    setZoomLevel(1);
  };

  useEffect(() => {
    if (!activePatent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePatent(null);
      if (e.key === 'ArrowLeft') navigateModal(-1);
      if (e.key === 'ArrowRight') navigateModal(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const granted2026Count = REGISTERED_PATENTS.filter((p) => p.grantYear === '2026').length;

  return (
    <div className="w-full bg-[#fbf9f4] min-h-screen text-slate-800">
      <ResearchBreadcrumb currentPageTitle={{ en: 'Registered Patents', mr: 'नोंदणीकृत पेटंट्स' }} />

      <ResearchHero
        theme="patents"
        badge={{ en: 'Intellectual Property Rights (IPR)', mr: 'बौद्धिक संपदा अधिकार व पेटंट्स' }}
        title={{
          en: 'Registered Patents & Official Certificates',
          mr: 'नोंदणीकृत पेटंट्स व अधिकृत प्रमाणपत्रे'
        }}
        subtitle={{
          en: 'Verified showcase of all 13 patents granted to Mahatma Phule Krishi Vidyapeeth, Rahuri by the Patent Office, Government of India — inspect each official patent certificate below.',
          mr: 'भारत सरकारच्या पेटंट कार्यालयाने महात्मा फुले कृषी विद्यापीठ, राहुरीला प्रदान केलेल्या सर्व १३ अधिकृत पेटंट्सची मूळ प्रमाणपत्रांसह सचित्र माहिती.'
        }}
        quickChips={[
          { label: language === 'mr' ? '१३ प्रमाणित पेटंट्स' : '13 Official Certificates', icon: FileBadge2 },
          { label: language === 'mr' ? '२० वर्षे वैधानिक मुदत' : '20-Year Protection Term', icon: Clock },
          { label: language === 'mr' ? 'भारत सरकार पेटंट कार्यालय' : 'Patent Office, Govt. of India', icon: ShieldCheck },
          { label: language === 'mr' ? 'अन्न, दुग्ध व यांत्रिकीकरण' : 'Food, Dairy & AI Tech', icon: Cpu }
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-7">
        {/* ================================================================= */}
        {/* 1. COMPACT METRIC SUMMARY BAR                                     */}
        {/* ================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'एकूण पेटंट्स' : 'Granted Patents'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif mt-0.5">
                {REGISTERED_PATENTS.length}
              </div>
              <div className="text-[11px] font-semibold text-emerald-800">
                {language === 'mr' ? 'क्रमांक २७१४१७ – ६००३२३' : 'No. 271417 – 600323'}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-emerald-700" />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? '२०२६ मधील पेटंट्स' : 'Granted in 2026'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif mt-0.5">
                {granted2026Count}
              </div>
              <div className="text-[11px] font-semibold text-purple-800">
                {language === 'mr' ? 'नवीनतम वर्षात विक्रमी वाढ' : 'Latest Research Wave'}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-purple-700" />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'संरक्षण कालावधी' : 'Protection Term'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif mt-0.5">
                20 {language === 'mr' ? 'वर्षे' : 'Yrs'}
              </div>
              <div className="text-[11px] font-semibold text-amber-800">
                {language === 'mr' ? 'पेटंट कायदा १९७० नुसार' : 'Under Patents Act, 1970'}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-amber-700" />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'प्रमाणित संग्रह' : 'Verified Archive'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif mt-0.5">
                13 / 13
              </div>
              <div className="text-[11px] font-semibold text-cyan-900">
                {language === 'mr' ? 'मूळ प्रमाणपत्रे उपलब्ध' : 'High-Res Certificates'}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-cyan-800" />
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. FILTER BAR, SEARCH & GALLERY / TABLE SWITCHER                  */}
        {/* ================================================================= */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200/90 shadow-2xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {PATENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#185226] text-white shadow-xs'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200'
                }`}
              >
                {language === 'mr' ? cat.labelMr : cat.labelEn}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial min-w-[240px] sm:w-72">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'mr'
                    ? 'पेटंट क्र., नाव, वर्ष किंवा संशोधक शोधा...'
                    : 'Search Patent No., title, inventor, year...'
                }
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-emerald-700 font-medium"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-stone-100 border border-stone-200">
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'gallery'
                    ? 'bg-[#185226] text-white shadow-xs'
                    : 'text-stone-700 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{language === 'mr' ? 'प्रमाणपत्र दालन' : 'Certificates'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#185226] text-white shadow-xs'
                    : 'text-stone-700 hover:text-slate-900'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>{language === 'mr' ? 'अधिकृत तक्ता' : 'Registry Table'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 3. VIEW 1 (DEFAULT): VISUAL PATENT CERTIFICATES GALLERY           */}
        {/* ================================================================= */}
        {viewMode === 'gallery' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-600 px-1">
              <span className="font-semibold">
                {language === 'mr'
                  ? `${filteredPatents.length} पैकी १३ अधिकृत पेटंट प्रमाणपत्रे दर्शवत आहे — मोठ्या स्वरूपात पाहण्यासाठी प्रमाणपत्रावर क्लिक करा`
                  : `Showing ${filteredPatents.length} of 13 official Government of India patent certificates — click any certificate to zoom & inspect`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredPatents.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCertificateModal(item)}
                  aria-label={`Open full patent details and certificate for Patent ${item.patentNo}`}
                  className="group rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-lg hover:border-emerald-400 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {/* Compact Certificate Thumbnail */}
                  <div className="relative w-full bg-gradient-to-b from-stone-100 via-amber-50/30 to-stone-100 p-2.5 border-b border-stone-200/80">
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold tracking-wide">
                        <Hash className="w-2.5 h-2.5 text-amber-300" />
                        <span>{item.patentNo}</span>
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-bold">
                        {item.grantYear}
                      </span>
                    </div>

                    <div className="relative mx-auto w-full aspect-[1/1.36] rounded-lg overflow-hidden bg-white shadow-xs ring-1 ring-stone-300/80 group-hover:ring-emerald-600/60 transition-all">
                      <img
                        src={item.certificateImage}
                        alt={`Government of India Patent Certificate No. ${item.patentNo} — ${item.nameOfPatent}`}
                        loading="lazy"
                        className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.04]"
                      />

                      <div
                        className="
                          absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35
                          transition-colors duration-200 flex items-center justify-center
                        "
                      >
                        <span
                          className="
                            opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0
                            transition-all duration-200 inline-flex items-center gap-1.5
                            px-3 py-1.5 rounded-full bg-white text-slate-900 font-bold text-[11px] shadow-md
                          "
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{language === 'mr' ? 'पूर्ण पहा' : 'View Full'}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Minimal Card Caption */}
                  <div className="p-3 flex-1 flex flex-col justify-between gap-2 w-full">
                    <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 font-serif leading-snug line-clamp-2 group-hover:text-[#185226] transition-colors">
                      {language === 'mr' ? item.nameMr : item.nameOfPatent}
                    </h3>

                    <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-stone-100 text-[10px] text-stone-600">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Calendar className="w-3 h-3 text-emerald-700 shrink-0" />
                        <span>{item.dateOfGrant}</span>
                      </span>
                      <span className="font-bold text-emerald-800 group-hover:underline">
                        {language === 'mr' ? 'तपशील →' : 'Details →'}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {filteredPatents.length === 0 && (
              <div className="p-12 rounded-3xl bg-white border border-stone-200 text-center text-stone-500 text-sm">
                {language === 'mr'
                  ? 'तुमच्या शोधाशी जुळणारे कोणतेही पेटंट प्रमाणपत्र आढळले नाही.'
                  : 'No patent certificates match your current filter or search query.'}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 4. VIEW 2: REGISTRY LEDGER WITH INTERACTIVE THUMBNAILS            */}
        {/* ================================================================= */}
        {viewMode === 'table' && (
          <div className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden">
            <div className="w-full bg-[#1e824c] border-b-4 border-red-600 text-white px-6 py-3.5 font-bold text-sm sm:text-base tracking-wide flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-amber-300" />
                <span>{language === 'mr' ? 'नोंदणीकृत पेटंट्स (अधिकृत तक्ता)' : 'Registered Patents Registry'}</span>
              </div>
              <span className="text-xs bg-white/20 text-white px-2.5 py-0.5 rounded-full font-semibold">
                {filteredPatents.length} / {REGISTERED_PATENTS.length}
              </span>
            </div>

            <div className="divide-y divide-stone-200">
              {filteredPatents.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 hover:bg-stone-50/90 transition-colors flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => openCertificateModal(item)}
                    className="w-20 h-28 rounded-xl overflow-hidden border border-stone-300 bg-white shadow-2xs shrink-0 relative group cursor-pointer self-start"
                    title="Inspect Certificate"
                  >
                    <img
                      src={item.certificateImage}
                      alt={`Patent ${item.patentNo}`}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </button>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-bold">
                        Patent No. {item.patentNo}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200 text-[11px] font-semibold">
                        App: {item.applicationNo}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${
                          CATEGORY_BADGE_STYLES[item.category]
                        }`}
                      >
                        {language === 'mr' ? item.categoryMr : item.categoryEn}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 font-serif leading-snug">
                      {language === 'mr' ? item.nameMr : item.nameOfPatent}
                    </h3>

                    {language === 'mr' && (
                      <div className="text-xs text-stone-500 font-medium">{item.nameOfPatent}</div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-700 pt-0.5">
                      <div>
                        <span className="text-stone-500 font-medium">Filed: </span>
                        <span className="font-bold text-slate-900">{item.dateOfFiling}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 font-medium">Granted: </span>
                        <span className="font-bold text-emerald-800">{item.dateOfGrant}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 font-medium">Term: </span>
                        <span className="font-semibold text-stone-700">
                          {language === 'mr' ? item.periodMr : item.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCertificateModal(item)}
                    className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-[#185226] text-emerald-900 hover:text-white border border-emerald-200 font-bold text-xs transition-colors shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'प्रमाणपत्र पहा' : 'View Certificate'}</span>
                  </button>
                </div>
              ))}
            </div>

            {filteredPatents.length === 0 && (
              <div className="p-12 text-center text-stone-500 text-sm">
                No patents match your filter or search query.
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 5. PATENT FACILITATION CELL (PFC) & LICENSING DESK                */}
        {/* ================================================================= */}
        <section className="p-6 sm:p-7 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3.5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                <span>{language === 'mr' ? 'पेटंट सुविधा केंद्र' : 'Patent Facilitation Cell (PFC)'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif">
                {language === 'mr'
                  ? 'विद्यापीठ पेटंट व तंत्रज्ञान हस्तांतरण कक्ष'
                  : 'Intellectual Property Commercialization & Licensing Desk'}
              </h2>
            </div>
            <span className="text-xs font-bold text-emerald-900 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 shrink-0">
              {language === 'mr' ? '१३ अधिकृत पेटंट्स बहाल' : '13 Official Patents Granted'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {language === 'mr'
              ? 'म.फु.कृ.वि. राहुरीच्या संशोधन संचालनालयांतर्गत कार्यरत पेटंट सुविधा कक्ष शास्त्रज्ञांच्या नवनवीन संशोधनाचे राष्ट्रीय बौद्धिक संपदा अधिकारात रूपांतर करतो. विद्यापीठाची ही १३ पेटंट तंत्रज्ञाने व्यावसायिक उत्पादनासाठी कृषी-उद्योजक, शेतकरी उत्पादक कंपन्या (FPOs) व अन्न प्रक्रिया उद्योगांना परवान्याद्वारे उपलब्ध आहेत.'
              : 'The Patent Facilitation Cell under the Directorate of Research protects innovations developed by MPKV scientists. Spanning fruit pulp preservation, functional nutrition, dairy engineering, and orchard sensing, these 13 granted technologies are available for licensing to agri-entrepreneurs, FPOs, and agro-processing enterprises.'}
          </p>
        </section>

        {/* ================================================================= */}
        {/* 6. EXPLORE OTHER RESEARCH SECTIONS                                */}
        {/* ================================================================= */}
        <section className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-stone-50 via-emerald-50/70 to-amber-50/70 text-slate-900 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
              {language === 'mr' ? 'शेती अवजारे व विकसित पीक वाण पहा' : 'Explore University Farm Implements & Released Varieties'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-700 max-w-2xl leading-relaxed font-medium">
              {language === 'mr'
                ? '३५ विकसित शेती अवजारे व ३४२+ अधिकृत पीक वाणांची संपूर्ण यादी.'
                : 'Browse our catalog of 35 engineered agricultural implements and 342+ released crop varieties.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/farm-implements"
              className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-xs inline-flex items-center gap-2"
            >
              <span>{language === 'mr' ? 'शेती अवजारे (३५)' : 'Farm Implements (35)'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/research/varieties"
              className="px-5 py-2.5 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 font-bold text-xs sm:text-sm transition-all border border-emerald-300 shadow-2xs inline-flex items-center gap-2"
            >
              <span>{language === 'mr' ? 'पीक वाण (३४२+)' : 'Crop Varieties (342+)'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* FULL-RESOLUTION CERTIFICATE LIGHTBOX MODAL                          */}
      {/* =================================================================== */}
      {activePatent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActivePatent(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Patent Certificate ${activePatent.patentNo}`}
        >
          <div
            className="w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-stone-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left / Top: Zoomable Certificate Canvas */}
            <div className="lg:w-[63%] bg-slate-900 flex flex-col max-h-[55vh] lg:max-h-[92vh]">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 text-white">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <FileBadge2 className="w-4 h-4 text-amber-400" />
                  <span>Patent No. {activePatent.patentNo}</span>
                  <span className="text-slate-400 font-normal hidden sm:inline">
                    · Sl. No. {activePatent.slNo}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => (z === 2 ? 1.5 : 1))}
                    disabled={zoomLevel === 1}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-bold px-2 min-w-[44px] text-center text-amber-300">
                    {zoomLevel}x
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => (z === 1 ? 1.5 : 2))}
                    disabled={zoomLevel === 2}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <a
                    href={activePatent.certificateImage}
                    download={`MPKV_Patent_${activePatent.patentNo}.jpg`}
                    className="ml-1 px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold inline-flex items-center gap-1"
                    title="Download Enhanced Certificate"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Save</span>
                  </a>
                  <a
                    href={activePatent.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                    title="Open Full Image in New Tab"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-start justify-center bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]">
                <img
                  src={activePatent.certificateImage}
                  alt={`Patent Certificate ${activePatent.patentNo}`}
                  style={{ width: `${zoomLevel * 100}%`, maxWidth: zoomLevel === 1 ? '540px' : 'none' }}
                  className="rounded-lg shadow-2xl bg-white transition-all duration-200"
                />
              </div>
            </div>

            {/* Right / Bottom: Official Scanned Metadata */}
            <div className="lg:w-[37%] flex flex-col justify-between p-5 sm:p-6 overflow-y-auto max-h-[37vh] lg:max-h-[92vh] bg-white">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border ${
                      CATEGORY_BADGE_STYLES[activePatent.category]
                    }`}
                  >
                    {language === 'mr' ? activePatent.categoryMr : activePatent.categoryEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePatent(null)}
                    className="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif leading-snug">
                    {language === 'mr' ? activePatent.nameMr : activePatent.nameOfPatent}
                  </h2>
                  {language === 'mr' && (
                    <p className="text-xs text-stone-500 font-semibold mt-1">
                      {activePatent.nameOfPatent}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
                  {language === 'mr' ? activePatent.descMr : activePatent.descEn}
                </p>

                <dl className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <dt className="text-stone-500 font-medium">Patent Number</dt>
                    <dd className="font-extrabold text-slate-950 text-sm mt-0.5">{activePatent.patentNo}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <dt className="text-stone-500 font-medium">Application No.</dt>
                    <dd className="font-bold text-slate-900 mt-0.5 break-all">{activePatent.applicationNo}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <dt className="text-stone-500 font-medium">Date of Filing</dt>
                    <dd className="font-bold text-slate-900 mt-0.5">{activePatent.dateOfFiling}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200">
                    <dt className="text-emerald-800 font-semibold">Date of Grant</dt>
                    <dd className="font-extrabold text-emerald-950 mt-0.5">{activePatent.dateOfGrant}</dd>
                  </div>
                  <div className="col-span-2 p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <dt className="text-stone-500 font-medium">Statutory Term &amp; Patentee</dt>
                    <dd className="font-bold text-slate-900 mt-0.5">
                      {activePatent.period} · {activePatent.patentee}
                    </dd>
                  </div>
                </dl>

                {activePatent.inventors && activePatent.inventors.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                      <Users className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{language === 'mr' ? 'शोधकर्ते / आविष्कारक' : 'Named Inventors on Certificate'}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                      {activePatent.inventors.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              {/* Prev / Next Certificate Bar */}
              <div className="pt-4 mt-5 border-t border-stone-200 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => navigateModal(-1)}
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{language === 'mr' ? 'मागील' : 'Prev'}</span>
                </button>
                <span className="text-xs font-bold text-stone-500">
                  #{activePatent.id} / {REGISTERED_PATENTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => navigateModal(1)}
                  className="px-3.5 py-2 rounded-xl bg-[#185226] hover:bg-emerald-900 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{language === 'mr' ? 'पुढील' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
