'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Trees,
  MapPin,
  Phone,
  Search,
  Calendar,
  Sprout,
  LayoutGrid,
  Table2,
  ExternalLink,
  Info,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FarmerBreadcrumb } from './components/FarmerBreadcrumb';
import { TableActionToolbar } from '@/components/TableActionToolbar';
import type { StructuredTableData } from '@/lib/tableExport';

type BilingualText = string | { en: string; mr: string };

interface PlantLot {
  srNo: string;
  plantName: BilingualText;
  category?: string;
  rate: string;
  availableQty: string;
  updatedOn: string;
}

interface NurseryCenter {
  id: string;
  srNo: number;
  centerName: BilingualText;
  shortName?: BilingualText;
  location?: BilingualText;
  phone: string;
  phoneMr?: string;
  items: PlantLot[];
}

const CROP_CATEGORIES: Array<{ id: string; label: { en: string; mr: string } }> = [
  { id: 'all', label: { en: 'All Crops & Plants', mr: 'सर्व रोपे व कलमे' } },
  { id: 'pomegranate', label: { en: 'Pomegranate', mr: 'डाळिंब' } },
  { id: 'mango', label: { en: 'Mango', mr: 'आंबा' } },
  { id: 'lime', label: { en: 'Acid Lime', mr: 'लिंबू' } },
  { id: 'custard-apple', label: { en: 'Custard Apple', mr: 'सीताफळ' } },
  { id: 'guava', label: { en: 'Guava', mr: 'पेरू' } },
  { id: 'mosambi', label: { en: 'Sweet Orange (Mosambi)', mr: 'मोसंबी' } },
  { id: 'sapota', label: { en: 'Sapota (Chikoo)', mr: 'चिकू' } },
  { id: 'coconut', label: { en: 'Coconut', mr: 'नारळ' } },
  { id: 'ornamental', label: { en: 'Ornamental', mr: 'शोभिवंत रोपे' } },
  { id: 'other', label: { en: 'Other Fruits (Fig, Aonla, Tamarind, Jamun)', mr: 'इतर फळझाडे व रोपे' } },
];

export const FarmerNurseryView: React.FC<{ pageData: any }> = ({ pageData }) => {
  const { language } = useLanguage();
  const [selectedCenter, setSelectedCenter] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'centers' | 'master'>('centers');
  const [query, setQuery] = useState('');

  const nurseries: NurseryCenter[] = pageData?.nurseries || [];

  const getTxt = (v: any): string =>
    typeof v === 'string'
      ? v
      : language === 'mr'
      ? v?.mr || v?.en || ''
      : v?.en || v?.mr || '';

  const getAllSearchText = (v: any): string =>
    typeof v === 'string' ? v : `${v?.en || ''} ${v?.mr || ''}`;

  const totalCenters = nurseries.length;
  const totalLotsAll = useMemo(
    () => nurseries.reduce((sum, n) => sum + n.items.length, 0),
    [nurseries]
  );
  const totalQtyAll = useMemo(
    () =>
      nurseries.reduce(
        (sum, n) => sum + n.items.reduce((s, it) => s + (parseInt(it.availableQty, 10) || 0), 0),
        0
      ),
    [nurseries]
  );

  const filteredNurseries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return nurseries
      .filter((n) => selectedCenter === 'all' || n.id === selectedCenter)
      .map((n) => ({
        ...n,
        items: n.items.filter((it) => {
          const okCategory = selectedCategory === 'all' || it.category === selectedCategory;
          if (!okCategory) return false;
          if (!q) return true;
          const haystack = [
            getAllSearchText(it.plantName),
            getAllSearchText(n.centerName),
            getAllSearchText(n.shortName),
            getAllSearchText(n.location),
            n.phone || '',
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(q);
        }),
      }))
      .filter((n) => n.items.length > 0);
  }, [nurseries, selectedCenter, selectedCategory, query]);

  const filteredLotsCount = useMemo(
    () => filteredNurseries.reduce((sum, n) => sum + n.items.length, 0),
    [filteredNurseries]
  );

  const filteredQtyTotal = useMemo(
    () =>
      filteredNurseries.reduce(
        (sum, n) => sum + n.items.reduce((s, it) => s + (parseInt(it.availableQty, 10) || 0), 0),
        0
      ),
    [filteredNurseries]
  );

  const consolidatedExportData: StructuredTableData = useMemo(() => {
    const headers =
      language === 'mr'
        ? ['केंद्र क्र.', 'रोपवाटिका केंद्र', 'संपर्क क्र.', 'रोपांचे / कलमांचे नाव', 'दर (₹)', 'उपलब्ध संख्या', 'दिनांक']
        : ['Center #', 'Nursery Center', 'Phone', 'Plant / Graft Name', 'Rate (₹)', 'Available Qty', 'Updated On'];

    const rows: string[][] = [];
    filteredNurseries.forEach((n) => {
      n.items.forEach((item) => {
        rows.push([
          String(n.srNo),
          getTxt(n.centerName),
          (language === 'mr' ? n.phoneMr || n.phone : n.phone) || '—',
          getTxt(item.plantName),
          item.rate === '--' ? '—' : `₹${item.rate}`,
          (parseInt(item.availableQty, 10) || 0).toLocaleString('en-IN'),
          item.updatedOn,
        ]);
      });
    });

    return { headers, rows };
  }, [filteredNurseries, language]);

  const hasActiveFilters =
    selectedCenter !== 'all' || selectedCategory !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedCenter('all');
    setSelectedCategory('all');
    setQuery('');
  };

  const formatPhoneHref = (phone: string) => {
    const first = phone.split('/')[0].split(',')[0].replace(/[^\d]/g, '');
    return first ? `tel:${first}` : undefined;
  };

  return (
    <div className="w-full min-h-screen bg-[#f2f9f5] text-slate-800">
      <FarmerBreadcrumb
        currentTitle={{ en: 'Planting Materials & Nursery Stock', mr: 'रोपवाटिका व कलमे उपलब्धता' }}
      />

      {/* BOTANICAL EMERALD 11-NURSERY HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#042f1e] via-[#064e3b] to-[#047857] text-white border-b-4 border-emerald-300">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-12 flex flex-col xl:flex-row xl:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-300/15 border border-emerald-200/40 text-emerald-200 text-xs font-bold uppercase tracking-wider">
              <Trees className="w-4 h-4" />
              <span>{getTxt(pageData?.hero?.badge)}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.45]">
              {getTxt(pageData?.hero?.title)}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {getTxt(pageData?.hero?.subtitle)}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={pageData?.url || 'https://mpkv.ac.in/Farmer/FarmerInputes'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-emerald-100 font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>
                  {language === 'mr'
                    ? 'अधिकृत स्रोत: mpkv.ac.in/Farmer/FarmerInputes'
                    : 'Official Source: mpkv.ac.in/Farmer/FarmerInputes'}
                </span>
              </a>
            </div>
          </div>

          {/* Right KPI Strip + Search */}
          <div className="w-full xl:w-[460px] shrink-0 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                  {language === 'mr' ? 'रोपवाटिका' : 'Nurseries'}
                </p>
                <p className="text-xl font-extrabold text-white mt-0.5 tabular-nums">
                  {totalCenters}
                </p>
                <p className="text-[11px] text-emerald-100/75">
                  {language === 'mr' ? `${totalLotsAll} रोप नोंदी` : `${totalLotsAll} Plant Lots`}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                  {language === 'mr' ? 'एकूण साठा' : 'Total Stock'}
                </p>
                <p className="text-xl font-extrabold text-white mt-0.5 tabular-nums">
                  {totalQtyAll.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-emerald-100/75">
                  {language === 'mr' ? 'उपलब्ध रोपे' : 'Saplings'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-300 text-slate-950">
                <p className="text-[10px] uppercase tracking-wider font-extrabold flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {language === 'mr' ? 'नवीनतम नोंद' : 'Latest Date'}
                </p>
                <p className="text-sm sm:text-base font-extrabold mt-1 font-mono">
                  {pageData?.latestStockDate || '15/10/2026'}
                </p>
                <p className="text-[10px] font-bold text-emerald-950/80">
                  {language === 'mr' ? 'राहुरी केंद्र' : 'Rahuri Campus'}
                </p>
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-emerald-200 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'mr'
                    ? 'रोप, वाण किंवा केंद्र शोधा (उदा. डाळिंब, केशर, पुणे, राहुरी)...'
                    : 'Search Pomegranate, Kesar Mango, Pune, Rahuri, Nashik...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white placeholder:text-emerald-100/70 text-sm focus:outline-emerald-300"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-10 space-y-6">
        {/* Filter & Export Controls Card */}
        <div className="bg-white rounded-3xl border border-emerald-200/80 shadow-xs p-5 sm:p-6 space-y-5">
          {/* Top bar: Status summary + View toggle + Consolidated Print/Excel */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-100">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 font-bold">
                <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                {language === 'mr'
                  ? `${filteredNurseries.length} केंद्रे • ${filteredLotsCount} रोप नोंदी • ${filteredQtyTotal.toLocaleString('en-IN')} एकूण रोपे`
                  : `Showing ${filteredNurseries.length} Nurseries • ${filteredLotsCount} Lots • ${filteredQtyTotal.toLocaleString('en-IN')} Saplings`}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-700 font-semibold transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{language === 'mr' ? 'फिल्टर काढा' : 'Reset'}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* View Switcher */}
              <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200">
                <button
                  type="button"
                  onClick={() => setViewMode('centers')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'centers'
                      ? 'bg-[#064e3b] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'केंद्रनिहाय' : 'By Nursery'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('master')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'master'
                      ? 'bg-[#064e3b] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'एकत्रित यादी' : 'Master Table'}</span>
                </button>
              </div>

              {/* Consolidated Print & Excel Export for all filtered nurseries */}
              <TableActionToolbar
                data={consolidatedExportData}
                title={
                  language === 'mr'
                    ? 'मफुकृवि राहुरी - सर्व ११ रोपवाटिका एकत्रित साठा'
                    : 'MPKV Rahuri - Consolidated Nursery Stock Directory'
                }
                compact
              />
            </div>
          </div>

          {/* 11-Center Filter Pills */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {language === 'mr' ? 'रोपवाटिका केंद्रानुसार निवडा (११ केंद्रे):' : 'Filter by Nursery Center (11 Centers):'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCenter('all')}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  selectedCenter === 'all'
                    ? 'bg-[#064e3b] text-white border-[#064e3b]'
                    : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-50'
                }`}
              >
                {language === 'mr' ? `सर्व ११ केंद्रे (${totalLotsAll})` : `All 11 Nurseries (${totalLotsAll})`}
              </button>
              {nurseries.map((n) => (
                <button
                  type="button"
                  key={n.id}
                  onClick={() => setSelectedCenter(n.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedCenter === n.id
                      ? 'bg-[#064e3b] text-emerald-100 border-[#064e3b]'
                      : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  #{n.srNo} • {n.shortName ? getTxt(n.shortName) : getTxt(n.centerName)}{' '}
                  <span className="opacity-70">({n.items.length})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Crop / Fruit Type Filter Pills */}
          <div className="space-y-2 pt-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {language === 'mr' ? 'फळपीक / रोपाच्या प्रकारानुसार शोधा:' : 'Filter by Crop / Fruit Species:'}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {CROP_CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-emerald-50/70 text-emerald-950 border-emerald-200/80 hover:bg-emerald-100'
                  }`}
                >
                  {getTxt(cat.label)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredNurseries.length === 0 ? (
          <div className="bg-white rounded-3xl border border-emerald-200/80 p-12 text-center space-y-3">
            <Trees className="w-10 h-10 text-emerald-600/60 mx-auto" />
            <h2 className="text-lg font-bold text-slate-900">
              {language === 'mr' ? 'निवडलेल्या निकषानुसार कोणताही साठा आढळला नाही' : 'No matching plant lots found'}
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              {language === 'mr'
                ? 'कृपया शोध शब्द किंवा केंद्र/पीक फिल्टर बदलून पुन्हा पहा.'
                : 'Try clearing the search query or selecting All Nurseries & All Crops.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#064e3b] text-white text-xs font-bold hover:bg-[#047857]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'सर्व साठा दाखवा' : 'Show All Nurseries'}</span>
            </button>
          </div>
        ) : viewMode === 'master' ? (
          /* MASTER CONSOLIDATED COMPARISON TABLE */
          <div className="bg-white rounded-3xl border border-emerald-200/80 shadow-xs overflow-hidden">
            <div className="p-5 sm:p-6 bg-emerald-50/70 border-b border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {language === 'mr'
                    ? 'सर्व रोपवाटिका एकत्रित साठा व दरपत्रक'
                    : 'Consolidated MPKV Nursery Planting Material Stock'}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  {language === 'mr'
                    ? `${filteredLotsCount} नोंदी • एकूण ${filteredQtyTotal.toLocaleString('en-IN')} रोपे उपलब्ध`
                    : `${filteredLotsCount} plant lots across ${filteredNurseries.length} centers • ${filteredQtyTotal.toLocaleString('en-IN')} saplings total`}
                </p>
              </div>
              <TableActionToolbar
                tableId="nursery-master-table"
                title={
                  language === 'mr'
                    ? 'मफुकृवि राहुरी - एकत्रित रोपवाटिका साठा'
                    : 'MPKV Rahuri - Consolidated Nursery Stock'
                }
                compact
              />
            </div>

            <div className="overflow-x-auto">
              <table
                id="nursery-master-table"
                data-manual-toolbar="true"
                className="w-full text-left border-collapse text-sm"
              >
                <thead>
                  <tr className="bg-stone-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-stone-200">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">{language === 'mr' ? 'रोपवाटिका केंद्र' : 'Nursery Center'}</th>
                    <th className="py-3 px-4">{language === 'mr' ? 'संपर्क क्र.' : 'Phone'}</th>
                    <th className="py-3 px-4">{language === 'mr' ? 'रोपांचे / कलमांचे नाव' : 'Plant / Graft Name'}</th>
                    <th className="py-3 px-4 text-right">{language === 'mr' ? 'दर (₹)' : 'Rate (₹)'}</th>
                    <th className="py-3 px-4 text-right">{language === 'mr' ? 'उपलब्ध संख्या' : 'Available Qty'}</th>
                    <th className="py-3 px-4 text-right">{language === 'mr' ? 'दिनांक' : 'Updated On'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredNurseries.flatMap((nursery) =>
                    nursery.items.map((item) => {
                      const displayPhone =
                        (language === 'mr' ? nursery.phoneMr || nursery.phone : nursery.phone) || '—';
                      return (
                        <tr
                          key={`${nursery.id}-${item.srNo}-${getTxt(item.plantName)}`}
                          className="hover:bg-emerald-50/30 transition-colors"
                        >
                          <td className="py-3 px-4 font-mono text-xs text-slate-500">
                            {nursery.srNo}.{item.srNo}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-800 max-w-xs">
                            {getTxt(nursery.centerName)}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-emerald-900 whitespace-nowrap">
                            {displayPhone}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-900">
                            {getTxt(item.plantName)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 whitespace-nowrap">
                            {item.rate === '--' ? '—' : `₹${item.rate}`}
                          </td>
                          <td className="py-3 px-4 text-right font-extrabold text-emerald-800 tabular-nums">
                            {(parseInt(item.availableQty, 10) || 0).toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-right text-xs text-slate-500 font-mono whitespace-nowrap">
                            {item.updatedOn}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* NURSERY INVENTORY CARDS (11 CENTERS) */
          <div className="space-y-6">
            {filteredNurseries.map((nursery) => {
              const displayPhone =
                language === 'mr' ? nursery.phoneMr || nursery.phone : nursery.phone;
              const telHref = nursery.phone ? formatPhoneHref(nursery.phone) : undefined;
              const centerQty = nursery.items.reduce(
                (s, it) => s + (parseInt(it.availableQty, 10) || 0),
                0
              );

              return (
                <div
                  key={nursery.id}
                  className="bg-white rounded-3xl border border-emerald-200/80 shadow-xs overflow-hidden"
                >
                  <div className="p-5 sm:p-6 bg-emerald-50/70 border-b border-emerald-200/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-xl bg-[#064e3b] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {nursery.srNo}
                      </span>
                      <div className="space-y-1">
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                          <span>{getTxt(nursery.centerName)}</span>
                        </h2>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pl-6">
                          {nursery.location && (
                            <span className="font-semibold text-emerald-900">
                              {getTxt(nursery.location)}
                            </span>
                          )}
                          <span>•</span>
                          <span className="font-semibold">
                            {language === 'mr'
                              ? `${nursery.items.length} नोंदी (${centerQty.toLocaleString('en-IN')} रोपे)`
                              : `${nursery.items.length} lots (${centerQty.toLocaleString('en-IN')} saplings)`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {displayPhone && (
                        <a
                          href={telHref}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-emerald-100 border border-emerald-200 text-xs font-mono font-bold text-emerald-900 shrink-0 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-700" />
                          {displayPhone}
                        </a>
                      )}
                      <TableActionToolbar
                        tableId={`nursery-table-${nursery.id}`}
                        title={getTxt(nursery.centerName)}
                        compact
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table
                      id={`nursery-table-${nursery.id}`}
                      data-manual-toolbar="true"
                      className="w-full text-left border-collapse text-sm"
                    >
                      <thead>
                        <tr className="bg-stone-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-stone-200">
                          <th className="py-3 px-5">{language === 'mr' ? 'अ.क्र.' : 'Sr.'}</th>
                          <th className="py-3 px-5">
                            {language === 'mr' ? 'रोपांचे / कलमांचे नाव' : 'Plant / Graft Name'}
                          </th>
                          <th className="py-3 px-5 text-right">
                            {language === 'mr' ? 'दर (₹)' : 'Rate (₹)'}
                          </th>
                          <th className="py-3 px-5 text-right">
                            {language === 'mr' ? 'उपलब्ध संख्या' : 'Available Qty'}
                          </th>
                          <th className="py-3 px-5 text-right">
                            {language === 'mr' ? 'उपलब्धता दिनांक' : 'Updated On'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {nursery.items.map((item) => (
                          <tr
                            key={item.srNo + getTxt(item.plantName)}
                            className="hover:bg-emerald-50/30 transition-colors"
                          >
                            <td className="py-3 px-5 font-mono text-xs text-slate-500">{item.srNo}</td>
                            <td className="py-3 px-5 font-semibold text-slate-900">
                              {getTxt(item.plantName)}
                            </td>
                            <td className="py-3 px-5 text-right font-mono text-slate-700">
                              {item.rate === '--' ? '—' : `₹${item.rate}`}
                            </td>
                            <td className="py-3 px-5 text-right font-extrabold text-emerald-800 tabular-nums">
                              {(parseInt(item.availableQty, 10) || 0).toLocaleString('en-IN')}
                            </td>
                            <td className="py-3 px-5 text-right text-xs text-slate-500 font-mono">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {item.updatedOn}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Farmer Advisory Note & Cross-Portal Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-white rounded-2xl border border-emerald-200/80 p-6 flex items-start gap-3 shadow-xs">
            <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                {language === 'mr'
                  ? 'शेतकऱ्यांसाठी महत्त्वाची सूचना'
                  : 'Farmer Advisory & Stock Verification'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {language === 'mr'
                  ? 'प्रत्यक्ष रोपे व कलमे खरेदीसाठी केंद्रावर जाण्यापूर्वी संबंधित रोपवाटिका केंद्राच्या दूरध्वनी क्रमांकावर संपर्क साधून सद्यस्थितीतील उपलब्धतेची खात्री करावी.'
                  : 'Stock levels change with daily field sales. Farmers are advised to call the respective nursery center phone number above to confirm live availability before visiting.'}
              </p>
            </div>
          </div>

          <div className="bg-[#064e3b] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold">
                {language === 'mr'
                  ? 'इतर कृषि निविष्ठा व यंत्रसामग्री'
                  : 'Other Farmer Inputs & Machinery'}
              </h3>
              <p className="text-xs text-emerald-100/80 mt-1">
                {language === 'mr'
                  ? 'प्रमाणित बियाणे, जैविक खते व शेती अवजारे दरपत्रक पहा'
                  : 'Explore Certified Seeds, Bio-Fertilizers & Farm Implements'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/seeds-availability"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-300 text-slate-950 text-xs font-bold hover:bg-emerald-200 transition-colors"
              >
                <span>{language === 'mr' ? 'बियाणे' : 'Seeds'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/farm-implements"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 text-white border border-white/25 text-xs font-bold hover:bg-white/25 transition-colors"
              >
                <span>{language === 'mr' ? 'अवजारे' : 'Implements'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
