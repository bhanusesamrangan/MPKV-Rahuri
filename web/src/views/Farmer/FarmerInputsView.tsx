'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FlaskConical,
  Download,
  ExternalLink,
  ArrowRight,
  PackageCheck,
  Sparkles,
  Droplets,
  Sprout,
  ShieldAlert,
  Phone,
  ZoomIn,
  X,
  CheckCircle2,
  Beaker,
  IndianRupee,
  Clock,
  Bug,
  MapPin,
  Percent,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FarmerBreadcrumb } from './components/FarmerBreadcrumb';
import {
  BIO_PESTICIDES_CHART1_PRODUCTS,
  BIO_PESTICIDES_PDF_DIRECTORY,
  BIO_PESTICIDES_PRECAUTIONS,
  BIO_PESTICIDES_CENTRES,
  BIO_FERTILIZER_RATES,
  BIO_FERTILIZER_METHODS,
  BIO_FERTILIZER_BENEFITS,
  BIO_FERTILIZER_TRICHODERMA_METHODS,
  PHULE_SUPER_BIOMIX_PROTOCOLS,
  BIO_FERTILIZER_CENTRES,
  BioPesticideProduct,
} from '@/data/farmerInputsCatalogData';

interface ProductItem {
  id: string;
  title: { en: string; mr: string };
  desc: { en: string; mr: string };
  posterImage?: string;
  pdfs: Array<{ label: { en: string; mr: string }; href: string }>;
}

const MICROGRADE_COMPOSITION = [
  { symbol: 'Fe', name: { en: 'Iron', mr: 'लोह' }, pct: '2.5%' },
  { symbol: 'Zn', name: { en: 'Zinc', mr: 'जस्त' }, pct: '3.0%' },
  { symbol: 'B', name: { en: 'Boron', mr: 'बोरॉन' }, pct: '0.5%' },
  { symbol: 'Mn', name: { en: 'Manganese', mr: 'मंगल' }, pct: '1.0%' },
  { symbol: 'Cu', name: { en: 'Copper', mr: 'तांबे' }, pct: '1.0%' },
  { symbol: 'Mo', name: { en: 'Molybdenum', mr: 'मॉलिब्डेनम' }, pct: '0.1%' },
];

const MICROGRADE_SCHEDULES = [
  {
    crop: { en: 'Cereals, Pulses & Oilseeds', mr: 'तृणधान्य, कडधान्य व गळीतधान्य' },
    timing: {
      en: 'Spray twice at 30 and 45 days after sowing.',
      mr: 'पेरणीपासून ३० व ४५ दिवसांनी दोन फवारण्या कराव्यात.',
    },
  },
  {
    crop: { en: 'Vegetable Crops', mr: 'भाजीपाला पिके' },
    timing: {
      en: '1st spray at vegetative stage and 2nd spray at flowering stage.',
      mr: 'पहिली फवारणी शाकीय अवस्थेत व दुसरी फुलोऱ्यात करावी.',
    },
  },
  {
    crop: { en: 'Fruit Crops (Orchards)', mr: 'फळझाडे' },
    timing: {
      en: 'Spray after stress release, prior to flowering & during fruit setting.',
      mr: 'ताण संपल्यानंतर, फुले येण्यापूर्वी व फळधारणेच्या वेळी फवारणी करावी.',
    },
  },
];

const MICROGRADE_PRECAUTIONS = [
  {
    en: 'Store the Phule Liquid Micrograde II bottle away from direct sunlight and heat.',
    mr: 'सूक्ष्म अन्नद्रव्येयुक्त फुले मायक्रो ग्रेड II ची बाटली सूर्यप्रकाश व उष्णतेपासून दूर ठेवावी.',
  },
  {
    en: 'Do not mix with phosphorus- or calcium-based chemical fertilizers, insecticides, or fungicides.',
    mr: 'स्फुरद व कॅल्शियमयुक्त रासायनिक खते, कीटकनाशके अथवा बुरशीनाशकात मिसळू नये.',
  },
  {
    en: 'Spray only in cooler hours: before 11:00 AM or after 4:00 PM.',
    mr: 'फवारणीसाठी वेळ सकाळी ११ च्या अगोदर किंवा दुपारी ४ नंतर निवडावी.',
  },
];

interface PortalCard {
  id: string;
  title: { en: string; mr: string };
  href: string;
  tag: string;
}

export const FarmerInputsView: React.FC<{ pageData: any; focusProduct?: string }> = ({
  pageData,
  focusProduct = 'all',
}) => {
  const { language } = useLanguage();
  const [selectedProd, setSelectedProd] = useState<string>(focusProduct || 'all');
  const [zoomPoster, setZoomPoster] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    setSelectedProd(focusProduct || 'all');
  }, [focusProduct]);

  const products: ProductItem[] = pageData?.products || [];
  const modalPortals: PortalCard[] = pageData?.modalPortals || [];

  const visibleProducts =
    selectedProd === 'all' ? products : products.filter((p) => p.id === selectedProd);

  const getTxt = (v: any) => (typeof v === 'string' ? v : language === 'mr' ? v?.mr || v?.en || '' : v?.en || '');

  const renderCentresCard = (titleEn: string, titleMr: string, centres: Array<{ en: string; mr: string }>) => (
    <div className="lg:col-span-7 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-950">
        <MapPin className="w-4 h-4 text-emerald-700" />
        <span>{language === 'mr' ? titleMr : titleEn}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
        {centres.map((c, idx) => (
          <div key={idx} className="flex items-start gap-1.5">
            <span className="text-emerald-700 font-bold">{idx + 1}.</span>
            <span>{getTxt(c)}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPdfLinks = (pdfs: ProductItem['pdfs'], twoCol = false) =>
    pdfs.length > 0 ? (
      <div
        className={`pt-4 border-t border-stone-200 ${
          twoCol ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-2.5'
        }`}
      >
        {pdfs.map((pdf, pIdx) => (
          <div
            key={pIdx}
            className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-[#f2f7fb] border border-sky-200/80"
          >
            <span className="text-xs font-bold text-slate-800">{getTxt(pdf.label)}</span>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={pdf.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0c4a6e] hover:bg-sky-800 text-white text-xs font-bold"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{language === 'mr' ? 'पहा' : 'View'}</span>
              </a>
              <a
                href={pdf.href}
                download
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold"
              >
                <Download className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    ) : null;

  const renderBioPesticideCard = (item: BioPesticideProduct) => (
    <div
      key={item.id}
      className="rounded-2xl border border-stone-200/90 bg-white hover:border-emerald-400 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
    >
      <div>
        {item.image ? (
          <button
            type="button"
            onClick={() => setZoomPoster({ src: item.image!, title: getTxt(item.name) })}
            className="group relative w-full h-56 bg-white border-b border-stone-100 overflow-hidden cursor-zoom-in block"
          >
            <img
              src={item.image}
              alt={getTxt(item.name)}
              className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow-xs">
              {getTxt(item.price)}
            </span>
          </button>
        ) : (
          <div className="relative w-full h-48 bg-gradient-to-br from-[#eef6f0] via-[#e4f0e8] to-[#d8e8dd] border-b border-stone-100 flex flex-col items-center justify-center p-4 text-center">
            <div className="p-3.5 rounded-2xl bg-white/90 border border-emerald-200 text-emerald-800 shadow-xs mb-2">
              <Bug className="w-8 h-8" />
            </div>
            <div className="text-sm font-extrabold text-emerald-950">{getTxt(item.name)}</div>
            <div className="text-[11px] font-semibold text-emerald-800 italic mt-0.5">
              {item.scientificName}
            </div>
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow-xs">
              {getTxt(item.price)}
            </span>
          </div>
        )}

        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                {getTxt(item.name)}
              </h4>
              <p className="text-[11px] font-semibold text-emerald-800 italic">
                {item.scientificName} • {item.formulation}
              </p>
            </div>
            <span className="shrink-0 px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-[10px] font-bold text-slate-700">
              {getTxt(item.shelfLife)}
            </span>
          </div>

          <div className="p-2 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-[11px] font-semibold text-emerald-950 leading-snug">
            {getTxt(item.targetPests)}
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">{getTxt(item.shortInfo)}</p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-stone-100 text-[11px] text-slate-700 bg-stone-50/60">
        <span className="font-bold text-slate-900">
          {language === 'mr' ? 'प्रमाण: ' : 'Dosage: '}
        </span>
        <span>{getTxt(item.dosage)}</span>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-[#f2f7fb] text-slate-800">
      <FarmerBreadcrumb currentTitle={{ en: 'Agro Inputs & MPKV Products', mr: 'कृषि निविष्ठा व विद्यापीठ उत्पादने' }} />

      {/* SAPPHIRE-BLUE AGRO-INPUTS SHOWROOM HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#072138] via-[#0c4a6e] to-[#0284c7] text-white border-b-4 border-amber-400">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
            <FlaskConical className="w-4 h-4 text-amber-300" />
            <span>{getTxt(pageData?.hero?.badge)}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl leading-[1.45]">
            {getTxt(pageData?.hero?.title)}
          </h1>
          <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl leading-relaxed">
            {getTxt(pageData?.hero?.subtitle)}
          </p>
        </div>
      </section>

      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-12 space-y-10">
        {/* TOP 3 DEDICATED LIVE INPUT DASHBOARD CARDS (Seeds, 11 Nurseries, Farm Implements) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {modalPortals.map((mp) => (
            <Link
              key={mp.id}
              href={mp.href}
              className="group p-6 rounded-3xl bg-[#072138] hover:bg-[#0c4a6e] text-white shadow-sm transition-all flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live Inventory Portal
                </span>
                <h2 className="text-base sm:text-lg font-bold">{getTxt(mp.title)}</h2>
              </div>
              <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
          ))}
        </div>

        {/* PRODUCT FILTER PILLS */}
        <div
          className="flex flex-wrap items-center gap-2"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', width: '100%' }}
        >
          <button
            onClick={() => setSelectedProd('all')}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
              selectedProd === 'all'
                ? 'bg-[#0c4a6e] text-amber-200 border-[#0c4a6e]'
                : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
            }`}
          >
            {language === 'mr' ? `सर्व उत्पादने (${products.length})` : `All Products (${products.length})`}
          </button>
          {products.map((pr) => (
            <button
              key={pr.id}
              onClick={() => setSelectedProd(pr.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                selectedProd === pr.id
                  ? 'bg-[#0c4a6e] text-amber-200 border-[#0c4a6e]'
                  : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
              }`}
            >
              {getTxt(pr.title)}
            </button>
          ))}
        </div>

        {/* PRODUCT BROCHURE & POSTER DECK */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProducts.map((pr) => {
            if (pr.id === 'bio-fertilizers') {
              const biomixPhoto = '/media/images/farmer/phule_super_biomix.jpg';
              return (
                <div
                  key={pr.id}
                  className="md:col-span-2 bg-white rounded-3xl border border-indigo-200 shadow-sm overflow-hidden"
                >
                  {/* Top Featured Ribbon */}
                  <div className="bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#0c4a6e] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-indigo-800/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-amber-400 text-slate-950 shrink-0 shadow-xs">
                        <Sprout className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          {language === 'mr'
                            ? 'वनस्पती रोगशास्त्र व अणुजीवशास्त्र विभाग • मफुकृवि राहुरी'
                            : 'Dept. of Plant Pathology & Agricultural Microbiology • MPKV Rahuri'}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                          {getTxt(pr.title)}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-amber-200">
                        <Percent className="w-3.5 h-3.5" />
                        {language === 'mr' ? '१०% – २०% सवलत योजना' : '10%–20% Bulk Discount'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-300/35 text-emerald-100">
                        {language === 'mr' ? '१० अधिकृत जैविक उत्पादने' : '10 Official Formulations'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-7">
                    {/* Top Spotlight: Phule Super Biomix Photo + Key Benefits & Specs */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                      <div className="lg:col-span-4 space-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            setZoomPoster({
                              src: biomixPhoto,
                              title:
                                language === 'mr'
                                  ? 'फुले सुपर बायोमिक्स (द्रवरूप जैविक खत)'
                                  : 'Phule Super Biomix (Liquid Bio-Fertilizer Consortium)',
                            })
                          }
                          className="group relative w-full rounded-2xl overflow-hidden border-2 border-indigo-200/80 bg-[#5d090f] shadow-sm hover:border-indigo-500 transition-all cursor-zoom-in block"
                        >
                          <img
                            src={biomixPhoto}
                            alt={
                              language === 'mr'
                                ? 'फुले सुपर बायोमिक्स द्रवरूप जैविक खत बाटली'
                                : 'Phule Super Biomix Liquid Bio-Fertilizer Bottle - MPKV Rahuri'
                            }
                            className="w-full max-h-[380px] object-contain mx-auto group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-bold shadow-md backdrop-blur-xs">
                            <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                            <span>{language === 'mr' ? 'फोटो मोठा पहा' : 'Zoom Product'}</span>
                          </span>
                        </button>

                        {/* Phule Super Biomix Specs */}
                        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2.5 text-xs">
                          <div className="font-bold text-indigo-950 flex items-center justify-between gap-2">
                            <span>{language === 'mr' ? 'फुले सुपर बायोमिक्स तपशील' : 'Phule Super Biomix Specs'}</span>
                            <span className="px-2 py-0.5 rounded-full bg-indigo-900 text-amber-200 text-[10px]">
                              {language === 'mr' ? 'प्रभावी मिश्रण' : 'Consortium'}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2.5 rounded-xl bg-white border border-indigo-100">
                              <div className="text-[10.5px] text-slate-500 font-semibold">
                                {language === 'mr' ? 'पावडर (₹२५०/किलो)' : 'Powder (₹250/kg)'}
                              </div>
                              <div className="font-bold text-slate-900 mt-0.5">
                                {language === 'mr' ? '६ महिने • 1×10⁸ CFU' : '6 Months • 1×10⁸ CFU'}
                              </div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-white border border-indigo-100">
                              <div className="text-[10.5px] text-slate-500 font-semibold">
                                {language === 'mr' ? 'द्रवरूप (₹३००/लि.)' : 'Liquid (₹300/L)'}
                              </div>
                              <div className="font-bold text-slate-900 mt-0.5">
                                {language === 'mr' ? '१ वर्ष • 2×10⁸ CFU' : '1 Year • 2×10⁸ CFU'}
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {language === 'mr'
                              ? 'आळवणी: २०० ग्रॅम/मि.ली. प्रति १० लि. पाणी • फवारणी: १०० ग्रॅम/मि.ली. प्रति १० लि. • ठिबक: ४ लि./एकरी • बीजप्रक्रिया: १० ग्रॅम/मि.ली. प्रति किलो.'
                              : 'Drench: 200 g or ml / 10 L water • Foliar: 100 g or ml / 10 L • Drip: 4 L / acre • Seed: 10 g or ml / kg.'}
                          </p>
                        </div>
                      </div>

                      {/* Right 8 Cols: Complete 10-Product Rate Table */}
                      <div className="lg:col-span-8 space-y-5">
                        <p className="text-sm text-slate-700 leading-relaxed bg-[#f4f8fb] border border-sky-200/70 rounded-2xl p-4">
                          {language === 'mr'
                            ? 'नत्र स्थिरीकरण (रायझोबियम, अॅझोटोबॅक्टर, अॅझोस्पिरिलम, अॅसिटोबॅक्टर), स्फुरद विरघळणारे (PSB), पालाश उपलब्ध करणारे (KSB), फुले सुपर बायोमिक्स व कंपोस्ट कल्चर — २५–५०% रासायनिक नत्र खतांची बचत व १५–२०% उत्पादन वाढ.'
                            : 'Official MPKV bio-fertilizer cultures (Rhizobium, Azotobacter, Azospirillum, Acetobacter, PSB, KSB, Compost Culture & Phule Super Biomix) — saving 25–50% chemical nitrogen and boosting crop yields by 15–20%.'}
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-indigo-200/80">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-[#1e1b4b] text-amber-200 text-[11px] uppercase tracking-wider">
                                <th className="py-3 px-3.5">#</th>
                                <th className="py-3 px-3.5">{language === 'mr' ? 'जैविक खत / उत्पादन' : 'Bio-Fertilizer Product'}</th>
                                <th className="py-3 px-3.5">{language === 'mr' ? 'शिफारस केलेली पिके' : 'Recommended Crops'}</th>
                                <th className="py-3 px-3.5 text-right">{language === 'mr' ? 'घनरूप (पावडर)' : 'Powder (/kg)'}</th>
                                <th className="py-3 px-3.5 text-right">{language === 'mr' ? 'द्रवरूप' : 'Liquid (/L)'}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                              {BIO_FERTILIZER_RATES.map((row) => (
                                <tr key={row.sr} className="hover:bg-indigo-50/40 transition-colors">
                                  <td className="py-2.5 px-3.5 font-bold text-indigo-900">{row.sr}</td>
                                  <td className="py-2.5 px-3.5 font-bold text-slate-900">{getTxt(row.name)}</td>
                                  <td className="py-2.5 px-3.5 text-slate-600 text-xs leading-snug">{getTxt(row.crops)}</td>
                                  <td className="py-2.5 px-3.5 text-right font-bold text-slate-900 whitespace-nowrap">{row.powderPrice}</td>
                                  <td className="py-2.5 px-3.5 text-right font-bold text-emerald-800 whitespace-nowrap">{row.liquidPrice}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Application Methods & Dosages */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-950 flex items-center gap-1.5">
                        <Beaker className="w-4 h-4 text-indigo-700" />
                        <span>{language === 'mr' ? 'जैविक खते वापरण्याची पद्धत व प्रमाण' : 'Application Methods & Recommended Dosages'}</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        {BIO_FERTILIZER_METHODS.map((m, idx) => (
                          <div key={idx} className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                              <span>{getTxt(m.method)}</span>
                            </div>
                            <div className="text-[11px] font-bold text-emerald-800">{getTxt(m.dosage)}</div>
                            <p className="text-[11px] text-slate-600 leading-snug">{getTxt(m.cultures)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PDF Pages 2-3 Details: Benefits + Phule Super Biomix Field Protocols + Trichoderma Plus */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className="lg:col-span-5 p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-950">
                          <Sparkles className="w-4 h-4 text-sky-700" />
                          <span>{language === 'mr' ? 'जैविक खतांची उपयुक्तता व कंपोस्ट कल्चर' : 'Bio-Fertilizer Benefits & Compost Culture'}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {BIO_FERTILIZER_BENEFITS.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{getTxt(b)}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="p-2.5 rounded-xl bg-white border border-sky-200/70 text-[11px] text-slate-700">
                          <span className="font-bold text-sky-950">
                            {language === 'mr' ? 'फुले कंपोस्ट कल्चर: ' : 'Phule Compost Culture: '}
                          </span>
                          <span>
                            {language === 'mr'
                              ? '१ किलो पाकिटातील जिवाणू १ टन सेंद्रिय पदार्थ कुजवण्यासाठी पुरेसे आहेत.'
                              : '1 kg packet decomposes 1 ton of agricultural organic waste into rich compost.'}
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-7 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-950">
                          <Droplets className="w-4 h-4 text-indigo-700" />
                          <span>{language === 'mr' ? 'फुले सुपर बायोमिक्स — सविस्तर वापर पद्धत' : 'Phule Super Biomix — Detailed Field Protocols'}</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                          {PHULE_SUPER_BIOMIX_PROTOCOLS.map((p, pIdx) => (
                            <div key={pIdx} className="p-2.5 rounded-xl bg-white border border-indigo-100 leading-snug">
                              {getTxt(p)}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Phule Trichoderma Plus 3-Method Table */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                        <Sprout className="w-4 h-4 text-emerald-700" />
                        <span>{language === 'mr' ? 'फुले ट्रायकोडर्मा प्लस वापरण्याची पद्धत' : 'Phule Trichoderma Plus — Crop & Disease Guide'}</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {BIO_FERTILIZER_TRICHODERMA_METHODS.map((tm, tIdx) => (
                          <div key={tIdx} className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-emerald-950">{getTxt(tm.method)}</span>
                              <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-900">
                                {getTxt(tm.crops)}
                              </span>
                            </div>
                            <div className="text-[11px] font-semibold text-rose-800">{getTxt(tm.diseases)}</div>
                            <p className="text-xs text-slate-700 leading-snug">{getTxt(tm.dosage)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Discount Scheme + 8 Centres + PDFs */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className="lg:col-span-5 p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-950">
                          <Percent className="w-4 h-4 text-amber-700" />
                          <span>{language === 'mr' ? 'खरेदी सवलत योजना' : 'Bulk Purchase Discount Scheme'}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-800 font-medium">
                          <li>• {language === 'mr' ? '₹५,००० किमतीच्या जैविक खतांच्या खरेदीवर १०% सवलत.' : '10% discount on purchase of bio-fertilizers worth ₹5,000+.'}</li>
                          <li>• {language === 'mr' ? '₹१०,००० किमतीच्या जैविक खतांच्या खरेदीवर २०% सवलत.' : '20% discount on purchase of bio-fertilizers worth ₹10,000+.'}</li>
                        </ul>
                      </div>

                      {renderCentresCard(
                        '8 Authorized Availability Centres',
                        'जैविक खते उपलब्ध होणारी ८ केंद्रे',
                        BIO_FERTILIZER_CENTRES
                      )}
                    </div>

                    {renderPdfLinks(pr.pdfs, true)}
                  </div>
                </div>
              );
            }

            if (pr.id === 'bio-pesticides') {
              const bannerRate = '/media/images/farmer/bio_pesticides_banner_rate.jpg';
              const bannerWide = '/media/images/farmer/bio_pesticides_banner_wide.jpg';
              return (
                <div
                  key={pr.id}
                  className="md:col-span-2 bg-white rounded-3xl border border-emerald-200 shadow-sm overflow-hidden"
                >
                  {/* Top Featured Ribbon */}
                  <div className="bg-gradient-to-r from-[#123c24] via-[#1b5735] to-[#0c4a6e] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-amber-400 text-slate-950 shrink-0 shadow-xs">
                        <Bug className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          {language === 'mr'
                            ? 'कृषी कीटकशास्त्र विभाग • जैविक कीड नियंत्रण प्रयोगशाळा, मफुकृवि राहुरी'
                            : 'Dept. of Entomology • Biocontrol Research Laboratory, MPKV Rahuri'}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                          {getTxt(pr.title)}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-amber-200">
                        <Percent className="w-3.5 h-3.5" />
                        {language === 'mr' ? '₹५,०००+ वर १०% • ₹१०,०००+ वर २०% सवलत' : '10% off ₹5,000+ • 20% off ₹10,000+'}
                      </span>
                      <a
                        href="tel:02426243911"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>02426-243911</span>
                      </a>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-8">
                    {/* Intro Summary */}
                    <p className="text-sm text-slate-700 leading-relaxed bg-[#f4faf5] border border-emerald-200/80 rounded-2xl p-4">
                      {language === 'mr'
                        ? 'रासायनिक कीटकनाशकांना पर्यावरणपूरक व सुरक्षित पर्याय म्हणून महात्मा फुले कृषी विद्यापीठाच्या जैविक कीड नियंत्रण प्रयोगशाळेतर्फे प्रमाणित जैविक कीटकनाशके व बुरशीनाशके उपलब्ध आहेत. उत्पादनाचे लेबल किंवा छायाचित्र झूम करून पाहण्यासाठी त्यावर क्लिक करा.'
                        : 'Eco-friendly, residue-free biological pest and disease control products developed and produced by the Biocontrol Research Laboratory, Dept. of Entomology, MPKV Rahuri. Click any product image to view full size.'}
                    </p>

                    {/* Section 1: 7 Official Real-Photo Bio-Pesticide Products */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                        <Bug className="w-4 h-4 text-emerald-700" />
                        <span>
                          {language === 'mr'
                            ? 'उपलब्ध जैविक कीटकनाशके (अधिकृत लेबल व बाटली छायाचित्रे)'
                            : 'Available Bio-Pesticide Products (Official Pack Labels & Bottles)'}
                        </span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {BIO_PESTICIDES_CHART1_PRODUCTS.map(renderBioPesticideCard)}
                      </div>
                    </div>

                    {/* Complete Bio-Pesticides Rate & Specification Table */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                        <PackageCheck className="w-4 h-4 text-emerald-700" />
                        <span>
                          {language === 'mr'
                            ? 'सर्व जैविक कीटकनाशकांचे दरपत्रक व वापर तपशील'
                            : 'Complete Bio-Pesticides Rate & Usage Directory'}
                        </span>
                      </h4>
                      <div className="overflow-x-auto rounded-2xl border border-emerald-200/80">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#123c24] text-amber-200 text-[11px] uppercase tracking-wider">
                              <th className="py-3 px-3.5">#</th>
                              <th className="py-3 px-3.5">{language === 'mr' ? 'उत्पादनाचे नाव' : 'Product Name'}</th>
                              <th className="py-3 px-3.5">{language === 'mr' ? 'घटक व सीएफयू / पीओबी' : 'Active Microbe & Strength'}</th>
                              <th className="py-3 px-3.5">{language === 'mr' ? 'मुख्य उपयोग व प्रमाण' : 'Target Pests & Dosage'}</th>
                              <th className="py-3 px-3.5">{language === 'mr' ? 'साठवण / नोंदणी' : 'Shelf Life / Reg.'}</th>
                              <th className="py-3 px-3.5 text-right">{language === 'mr' ? 'किंमत' : 'Rate'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100">
                            {BIO_PESTICIDES_PDF_DIRECTORY.map((row) => (
                              <tr key={row.sr} className="hover:bg-emerald-50/40 transition-colors">
                                <td className="py-2.5 px-3.5 font-bold text-emerald-900">{row.sr}</td>
                                <td className="py-2.5 px-3.5 font-bold text-slate-900">{getTxt(row.name)}</td>
                                <td className="py-2.5 px-3.5 text-emerald-900 text-xs font-medium">{row.activeAgent}</td>
                                <td className="py-2.5 px-3.5 text-slate-600 text-xs leading-snug">{getTxt(row.usageSummary)}</td>
                                <td className="py-2.5 px-3.5 text-slate-700 text-xs whitespace-nowrap">{getTxt(row.shelfLife)}</td>
                                <td className="py-2.5 px-3.5 text-right font-extrabold text-slate-900 whitespace-nowrap">{getTxt(row.rate)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Precautions from Bio-Pesticides-3.pdf Labels */}
                      <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-900">
                          <ShieldAlert className="w-4 h-4 text-rose-700" />
                          <span>{language === 'mr' ? 'फवारणी व साठवणुकीची काळजी (PDF लेबलनुसार)' : 'Label Precautions & Storage Guidelines (from PDF)'}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                          {BIO_PESTICIDES_PRECAUTIONS.map((pre, pIdx) => (
                            <li key={pIdx}>{getTxt(pre)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Official Reference Banners (Click to Zoom) */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-emerald-700" />
                        <span>
                          {language === 'mr'
                            ? 'अधिकृत जैविक कीटकनाशके माहिती फलक व दरपत्रक (झूम करून पहा)'
                            : 'Official Bio-Pesticides Rate & Information Banners (Click to Zoom)'}
                        </span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setZoomPoster({
                              src: bannerRate,
                              title: language === 'mr' ? 'जैविक कीटकनाशके दरपत्रक व फायदे' : 'Bio-Pesticides Price Chart & Benefits',
                            })
                          }
                          className="group relative rounded-2xl overflow-hidden border border-emerald-200 bg-stone-50 hover:border-emerald-500 transition-all cursor-zoom-in text-left"
                        >
                          <img
                            src={bannerRate}
                            alt="MPKV Bio-Pesticides Price List and Benefits Banner"
                            className="w-full h-64 object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-bold shadow-md">
                            <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                            <span>{language === 'mr' ? 'दरपत्रक मोठे पहा' : 'Zoom Rate Banner'}</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setZoomPoster({
                              src: bannerWide,
                              title: language === 'mr' ? 'जैविक कीटकनाशके उपलब्ध केंद्रे व सवलत' : 'Bio-Pesticides Centres & Discount Banner',
                            })
                          }
                          className="group relative rounded-2xl overflow-hidden border border-emerald-200 bg-stone-50 hover:border-emerald-500 transition-all cursor-zoom-in text-left"
                        >
                          <img
                            src={bannerWide}
                            alt="MPKV Bio-Pesticides Available Centres and Discount Banner"
                            className="w-full h-64 object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-bold shadow-md">
                            <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                            <span>{language === 'mr' ? 'संपूर्ण माहिती फलक पहा' : 'Zoom Centres Banner'}</span>
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Discount Scheme + 8 Centres + Helplines */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className="lg:col-span-5 space-y-3">
                        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-950">
                            <Percent className="w-4 h-4 text-amber-700" />
                            <span>{language === 'mr' ? 'जैविक कीटकनाशकांवरील सवलत योजना' : 'Farmer Bulk Discount Scheme'}</span>
                          </div>
                          <ul className="space-y-1 text-xs text-slate-800 font-medium">
                            <li>• {language === 'mr' ? '₹५,००० किमतीच्या जैविक कीटकनाशकांच्या खरेदीवर १०% सवलत.' : '10% discount on purchase of bio-pesticides worth ₹5,000+.'}</li>
                            <li>• {language === 'mr' ? '₹१०,००० किमतीच्या जैविक कीटकनाशकांच्या खरेदीवर २०% सवलत.' : '20% discount on purchase of bio-pesticides worth ₹10,000+.'}</li>
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-2 text-xs">
                          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-sky-950">
                            <Phone className="w-4 h-4 text-sky-700" />
                            <span>{language === 'mr' ? 'थेट संपर्क क्रमांक (राहुरी प्रयोगशाळा)' : 'Biocontrol Lab Contact Helplines'}</span>
                          </div>
                          <div className="flex flex-wrap gap-2 font-bold text-slate-900">
                            <a href="tel:02426243911" className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 hover:bg-sky-100">02426-243911</a>
                            <a href="tel:7588604043" className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 hover:bg-sky-100">7588604043</a>
                            <a href="tel:8830512132" className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 hover:bg-sky-100">8830512132</a>
                          </div>
                        </div>
                      </div>

                      {renderCentresCard(
                        '8 Authorized Availability Centres',
                        'जैविक कीटकनाशके उपलब्ध होणारी ८ केंद्रे',
                        BIO_PESTICIDES_CENTRES
                      )}
                    </div>

                    {renderPdfLinks(pr.pdfs, true)}
                  </div>
                </div>
              );
            }

            if (pr.id === 'phule-micrograde') {
              const posterSrc =
                pr.posterImage || '/media/images/farmer/phule_liquid_micrograde_2_poster.jpg';
              return (
                <div
                  key={pr.id}
                  className="md:col-span-2 bg-white rounded-3xl border border-emerald-200 shadow-sm overflow-hidden"
                >
                  {/* Top Featured Ribbon */}
                  <div className="bg-gradient-to-r from-[#0f472c] via-[#155d3a] to-[#0c4a6e] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-emerald-800/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-amber-400 text-slate-950 shrink-0 shadow-xs">
                        <Droplets className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          {language === 'mr'
                            ? 'मफुकृवि राहुरी • शासकीय मान्यताप्राप्त ग्रेड II'
                            : 'MPKV Rahuri • Govt. Approved Micronutrient Grade II'}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                          {getTxt(pr.title)}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-amber-200">
                        <Sprout className="w-3.5 h-3.5" />
                        {language === 'mr' ? '१०–१५% उत्पादन वाढ' : '10–15% Yield Boost'}
                      </span>
                      <a
                        href="tel:02426243345"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>02426-243345</span>
                      </a>
                    </div>
                  </div>

                  {/* Main Poster + Infographic Grid */}
                  <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                    {/* Left Column: Official Poster / Product Photo (5 Cols) */}
                    <div className="lg:col-span-5 space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setZoomPoster({ src: posterSrc, title: getTxt(pr.title) })
                        }
                        className="group relative w-full rounded-2xl overflow-hidden border-2 border-emerald-200/80 bg-[#f6faf6] shadow-sm hover:border-emerald-500 transition-all cursor-zoom-in text-left block"
                      >
                        <img
                          src={posterSrc}
                          alt={
                            language === 'mr'
                              ? 'फुले द्रवरूप मायक्रो ग्रेड II अधिकृत माहिती पोस्टर व उत्पादन छायाचित्र'
                              : 'Phule Liquid Micrograde II Official Product Poster and Packs'
                          }
                          className="w-full h-auto object-contain group-hover:scale-[1.015] transition-transform duration-300"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-bold shadow-md backdrop-blur-xs">
                          <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                          <span>{language === 'mr' ? 'मोठे पोस्टर पहा' : 'Zoom Poster'}</span>
                        </span>
                      </button>

                      <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-emerald-950 space-y-1">
                        <p className="font-bold">
                          {language === 'mr' ? 'उत्पादक विभाग:' : 'Produced By:'}
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                          {language === 'mr'
                            ? 'सूक्ष्म अन्नद्रव्ये संशोधन योजना, मृदविज्ञान व कृषि रसायनशास्त्र विभाग, महात्मा फुले कृषि विद्यापीठ, राहुरी - ४१३ ७२२'
                            : 'Micronutrient Research Scheme, Dept. of Soil Science & Agricultural Chemistry, MPKV, Rahuri - 413 722'}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Structured PDF Content Highlights (7 Cols) */}
                    <div className="lg:col-span-7 space-y-5">
                      {/* Role & Benefits */}
                      <p className="text-sm text-slate-700 leading-relaxed bg-[#f4f8fb] border border-sky-200/70 rounded-2xl p-4">
                        {language === 'mr'
                          ? 'लोह, जस्त, बोरॉन, मंगल, तांबे व मॉलिब्डेनम ही आवश्यक सूक्ष्म अन्नद्रव्ये वनस्पतींमध्ये संप्रेरक निर्मिती, हरितद्रव्य निर्मिती, प्रथिने संश्लेषण तसेच फुल व फळधारणेस मदत करतात. दोन फवारण्यांद्वारे सर्व पिकांमध्ये १० ते १५ टक्के उत्पादन वाढ होते.'
                          : 'Essential micronutrients (Fe, Zn, B, Mn, Cu, Mo) vital for crop lifecycle completion — promoting plant hormone activity, chlorophyll formation, protein synthesis, flowering, and fruit setting. Two foliar sprays increase crop yields by 10–15%.'}
                      </p>

                      {/* MRP & Pack Availability */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                            <IndianRupee className="w-3.5 h-3.5" />
                            <span>{language === 'mr' ? 'अधिकृत किंमत (MRP) व पॅकिंग' : 'Official MRP & Pack Sizes'}</span>
                          </div>
                          <div className="flex flex-wrap items-baseline gap-4 pt-0.5">
                            <div>
                              <span className="text-xs text-slate-600 block">
                                {language === 'mr' ? '१ लिटर पॅक' : '1 Litre Pack'}
                              </span>
                              <span className="text-lg font-extrabold text-slate-900">₹380/-</span>
                            </div>
                            <div className="h-7 w-px bg-amber-300/70" />
                            <div>
                              <span className="text-xs text-slate-600 block">
                                {language === 'mr' ? '५ लिटर कॅन' : '5 Litre Can'}
                              </span>
                              <span className="text-lg font-extrabold text-slate-900">₹1,410/-</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/90 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-900">
                            <Beaker className="w-3.5 h-3.5" />
                            <span>{language === 'mr' ? 'फवारणीचे प्रमाण' : 'Recommended Foliar Dosage'}</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-snug pt-0.5">
                            {language === 'mr'
                              ? 'शाकीय वाढीच्या अवस्थेत ५० मिली व फुलोऱ्यात १०० मिली प्रति १० लिटर पाण्यातून दोन फवारण्या.'
                              : '1st Spray (Vegetative): 50 ml / 10 L water • 2nd Spray (Flowering): 100 ml / 10 L water.'}
                          </p>
                        </div>
                      </div>

                      {/* 6 Micronutrients Composition */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                          <FlaskConical className="w-3.5 h-3.5 text-emerald-700" />
                          <span>
                            {language === 'mr'
                              ? 'शासकीय मान्यताप्राप्त ग्रेड II घटक प्रमाण'
                              : 'Govt.-Approved Grade II Composition'}
                          </span>
                        </h4>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                          {MICROGRADE_COMPOSITION.map((item) => (
                            <div
                              key={item.symbol}
                              className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-center"
                            >
                              <div className="text-[11px] font-bold text-emerald-800">{item.symbol}</div>
                              <div className="text-sm sm:text-base font-extrabold text-slate-900">{item.pct}</div>
                              <div className="text-[11px] text-slate-600">{getTxt(item.name)}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Crop-Wise Spray Schedule */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-sky-700" />
                          <span>
                            {language === 'mr'
                              ? 'पिकांनुसार फवारणीचे वेळापत्रक'
                              : 'Crop-Wise Application Schedule'}
                          </span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {MICROGRADE_SCHEDULES.map((sch, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1"
                            >
                              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                <span>{getTxt(sch.crop)}</span>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed pl-5">
                                {getTxt(sch.timing)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Precautions */}
                      <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-900">
                          <ShieldAlert className="w-4 h-4 text-rose-700" />
                          <span>{language === 'mr' ? 'घ्यावयाची काळजी' : 'Precautions & Handling'}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                          {MICROGRADE_PRECAUTIONS.map((pre, pIdx) => (
                            <li key={pIdx}>{getTxt(pre)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={pr.id}
                className="bg-white rounded-3xl border border-sky-200/80 p-7 shadow-xs flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-sky-50 text-sky-800 border border-sky-100">
                      <PackageCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{getTxt(pr.title)}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{getTxt(pr.desc)}</p>
                </div>

                {pr.pdfs.length > 0 ? (
                  <div className="pt-4 border-t border-stone-100 space-y-2.5">
                    {pr.pdfs.map((pdf, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#f2f7fb] border border-sky-200/70"
                      >
                        <span className="text-xs font-bold text-slate-800">{getTxt(pdf.label)}</span>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={pdf.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0c4a6e] hover:bg-sky-800 text-white text-xs font-bold"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>{language === 'mr' ? 'पहा' : 'View'}</span>
                          </a>
                          <a
                            href={pdf.href}
                            download
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold"
                          >
                            <Download className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="pt-4 border-t border-stone-100 text-xs text-slate-500 italic">
                    {language === 'mr' ? 'अधिकृत संकेतस्थळावर स्वतंत्र PDF उपलब्ध नाही.' : 'Listed item without PDF brochure on source portal.'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Poster Zoom Lightbox */}
      {zoomPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomPoster(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl p-4 sm:p-6 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">{zoomPoster.title}</h3>
              <button
                type="button"
                onClick={() => setZoomPoster(null)}
                className="p-2 rounded-full bg-stone-100 text-slate-700 hover:bg-stone-200 transition-colors"
                aria-label="Close poster"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomPoster.src}
              alt={zoomPoster.title}
              className="w-full max-h-[78vh] object-contain rounded-2xl bg-[#f6faf6]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
