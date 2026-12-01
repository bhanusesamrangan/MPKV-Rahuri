'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface PillarCard {
  id: string;
  category: 'education' | 'research' | 'extension';
  kicker: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  title: string;
  desc: string;
  link: string;
  linkText: string;
  styles: {
    border: string;
    kicker: string;
    linkText: string;
  };
}

export const UniversityBentoGrid: React.FC = () => {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'education' | 'research' | 'extension'>('all');

  const bentoCards: PillarCard[] = [
    {
      id: 'education',
      category: 'education',
      kicker: language === 'mr' ? 'शिक्षण • ७,५००+ विद्यार्थी' : 'Education • 7,500+ Students',
      image: '/media/images/3_20200108022721.jpg',
      imageAlt: 'Post Graduate Institute (PGI) Campus Building at MPKV Rahuri',
      imageClass: 'object-center',
      title: language === 'mr' ? 'पदव्युत्तर महाविद्यालय व अभियांत्रिकी संकुल' : 'PG Institute & Engineering Colleges',
      desc: language === 'mr'
        ? 'PGI राहुरी येथे १० विषयांत M.Sc. व Ph.D. अध्यापन. डॉ. अण्णासाहेब शिंदे कृषि अभियांत्रिकी (CAET) व घटक महाविद्यालये.'
        : 'PGI Rahuri across 10 PG departments, Dr. A.S. CAET Engineering, and constituent colleges at Pune, Dhule & Kolhapur.',
      link: '/education/constituent-colleges',
      linkText: language === 'mr' ? 'महाविद्यालये पहा' : 'Explore Colleges',
      styles: {
        border: 'border-emerald-200/90 hover:border-emerald-400',
        kicker: 'text-emerald-800',
        linkText: 'text-emerald-800 group-hover:text-emerald-950',
      },
    },
    {
      id: 'research',
      category: 'research',
      kicker: language === 'mr' ? 'संशोधन • २७०+ वाण व १३+ पेटंट्स' : 'Research • 270+ Varieties & Patents',
      image: '/media/images/crop_breeding_mpkv.jpg',
      imageAlt: 'Phule Revati Sorghum Panicles — MPKV Rahuri Crop Breeding & Seed Heritage',
      imageClass: 'object-center',
      title: language === 'mr' ? 'पीक पैदास, बियाणे तंत्रज्ञान व पेटंट्स' : 'Crop Breeding, Seed Heritage & Patents',
      desc: language === 'mr'
        ? '२७०+ सुधारित वाण (फुले वरदान, समाधान, भगवा), PPV&FRA राष्ट्रीय विक्रमी नोंदणी व २७ संशोधन केंद्रे.'
        : 'Over 270 notified crop varieties, national PPV&FRA record holder (36 registered varieties), and 27 stations.',
      link: '/research/varieties',
      linkText: language === 'mr' ? 'वाण व तंत्रज्ञान' : 'View Varieties',
      styles: {
        border: 'border-amber-200/90 hover:border-amber-400',
        kicker: 'text-amber-800',
        linkText: 'text-amber-800 group-hover:text-amber-950',
      },
    },
    {
      id: 'precision',
      category: 'research',
      kicker: language === 'mr' ? 'NAHEP · CAAST-CSAWM' : 'World Bank · NAHEP',
      image: '/media/images/WhatsApp_Image_2026-06-10_at_2.33.12_PM__2__20260612124946.jpeg',
      imageAlt: 'Agricultural Drone Pilot Training and Precision Farming at MPKV Rahuri',
      imageClass: 'object-[46%_45%]',
      title: language === 'mr' ? 'हवामान शेती व कृषी ड्रोन्स (CAAST)' : 'Climate Ag & Drones (CAAST-CSAWM)',
      desc: language === 'mr'
        ? 'DGCA प्रमाणित ड्रोन पायलट प्रशिक्षण अकॅडमी (RPTO), सेन्सर आधारित अचूक शेती व IoT सूक्ष्म सिंचन ऑटोमेशन.'
        : 'DGCA certified drone pilot academy (RPTO), precision aerial spraying, and IoT climate-smart irrigation.',
      link: 'https://www.mpkv-caast.ac.in/',
      linkText: language === 'mr' ? 'mpkv-caast.ac.in' : 'Visit CAAST Portal',
      styles: {
        border: 'border-sky-200/90 hover:border-sky-400',
        kicker: 'text-sky-800',
        linkText: 'text-sky-800 group-hover:text-sky-950',
      },
    },
    {
      id: 'extension',
      category: 'extension',
      kicker: language === 'mr' ? 'विस्तार · १० जिल्हे' : 'Extension • 10 Districts',
      image: '/media/images/Aticc_20200109041808.jpg',
      imageAlt: 'Agricultural Technology Information Centre (ATIC) at MPKV Rahuri',
      imageClass: 'object-center',
      title: language === 'mr' ? 'KVK नेटवर्क व ATIC केंद्र' : 'KVK Outreach & ATIC Hub',
      desc: language === 'mr'
        ? '१० जिल्ह्यांत थेट शेतकरी प्रात्यक्षिके, ATIC एक खिडकी केंद्र, तंत्रज्ञान हस्तांतरण व कृषी मेळावे.'
        : 'Direct farmer extension through KVKs, ATIC single-window center, and field training camps.',
      link: '/extension/krishi-vigyan-kendras',
      linkText: language === 'mr' ? 'KVK विस्तार सेवा' : 'View KVK Centers',
      styles: {
        border: 'border-rose-200/90 hover:border-rose-400',
        kicker: 'text-rose-800',
        linkText: 'text-rose-800 group-hover:text-rose-950',
      },
    },
    {
      id: 'livestock',
      category: 'research',
      kicker: language === 'mr' ? 'RKVY उत्कृष्टता केंद्र · पुणे' : 'RKVY Centre • Pune',
      image: '/media/images/icrtc_indigenous_cattle.jpg',
      imageAlt: 'Indigenous Gir and Sahiwal Cattle at ICRTC MPKV Pune',
      imageClass: 'object-[55%_44%]',
      title: language === 'mr' ? 'देशी गोवंश संशोधन व प्रशिक्षण (ICRTC)' : 'Indigenous Cattle (ICRTC Pune)',
      desc: language === 'mr'
        ? 'गीर, साहिवाल, लाल सिंधी, राठी व थारपारकर गोवंश संवर्धन, OPU-IVF भ्रूण प्रत्यारोपण आणि दुग्ध प्रशिक्षण.'
        : 'Conservation of Gir, Sahiwal, Red Sindhi, Rathi & Tharparkar breeds, OPU-IVF embryo transfer & dairy training.',
      link: 'https://www.icrtcmpkv.com/home',
      linkText: language === 'mr' ? 'icrtcmpkv.com' : 'Visit ICRTC Portal',
      styles: {
        border: 'border-amber-200/90 hover:border-amber-400',
        kicker: 'text-amber-800',
        linkText: 'text-amber-800 group-hover:text-amber-950',
      },
    },
    {
      id: 'library',
      category: 'education',
      kicker: language === 'mr' ? 'ज्ञानभांडार · १.५ लाख+ ग्रंथ' : 'Knowledge Hub • 1.5L+ Volumes',
      image: '/media/images/library/05_A.jpg',
      imageAlt: 'University Library Building, MPKV, Rahuri',
      imageClass: 'object-center',
      title: language === 'mr' ? 'मध्यवर्ती ग्रंथालय व ई-रिसोर्सेस' : 'Central Library & Digital Archive',
      desc: language === 'mr'
        ? '१.५ लाख+ ग्रंथ, CeRA राष्ट्रीय ई-जर्नल्स, कृषिकोश डिजिटल प्रबंध व अभ्यास कक्ष.'
        : 'Over 150,000 volumes, CeRA e-journals, KrishiKosh repository, and modern reading halls.',
      link: '/central-library-rahuri',
      linkText: language === 'mr' ? 'ग्रंथालय पोर्टल' : 'Library Portal',
      styles: {
        border: 'border-purple-200/90 hover:border-purple-400',
        kicker: 'text-purple-800',
        linkText: 'text-purple-800 group-hover:text-purple-950',
      },
    },
  ];

  const filteredCards = bentoCards.filter((card) => {
    if (activeFilter === 'all') return true;
    return card.category === activeFilter;
  });

  const splitIndex = Math.ceil(filteredCards.length / 2);
  const leftCards = filteredCards.slice(0, splitIndex);
  const rightCards = filteredCards.slice(splitIndex);

  const atAGlanceFacts = [
    {
      value: language === 'mr' ? '१९६८' : '1968',
      label: language === 'mr' ? 'स्थापना वर्ष (ICAR ‘अ’ श्रेणी)' : 'Est. Year (ICAR “A” Grade)',
    },
    {
      value: language === 'mr' ? '१० जिल्हे' : '10 Districts',
      label: language === 'mr' ? '११६.६७ लाख हे. कार्यक्षेत्र (३८% राज्य)' : '116.67 Lakh Ha (38% of State)',
    },
    {
      value: language === 'mr' ? '२७ केंद्रे' : '27 Stations',
      label: language === 'mr' ? '५ कृषी हवामान विभागांत विस्तार' : 'Across 5 Agro-Climatic Zones',
    },
    {
      value: language === 'mr' ? '२७०+ वाण' : '270+ Varieties',
      label: language === 'mr' ? '१,५७७+ तंत्रज्ञान व ३९ अवजारे' : '1,577+ Tech & 39 Implements',
    },
  ];

  const renderPillarCard = (card: PillarCard) => {
    const isExternal = card.link.startsWith('http');
    return (
      <Link
        key={card.id}
        href={card.link}
        title={card.title}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={`flex-1 bg-white rounded-2xl overflow-hidden border ${card.styles.border} transition-all duration-300 hover:-translate-y-0.5 shadow-xs hover:shadow-md flex flex-col sm:flex-row items-stretch group cursor-pointer no-underline`}
      >
        {/* Flush Left Image with Uniform Proportion */}
        <div className="relative w-full h-32 sm:w-36 xl:w-40 sm:h-auto sm:min-h-[132px] overflow-hidden bg-stone-100 shrink-0">
          <img
            src={card.image}
            alt={card.imageAlt}
            className={`w-full h-full sm:absolute sm:inset-0 object-cover ${card.imageClass} group-hover:scale-105 transition-transform duration-500`}
            loading="lazy"
          />
        </div>

        {/* Right Editorial Content */}
        <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-1.5 min-w-0">
          <div>
            <span
              className={`block text-[10px] font-bold uppercase tracking-wider mb-0.5 ${card.styles.kicker}`}
            >
              {card.kicker}
            </span>
            <h3 className="text-[13.5px] sm:text-sm font-bold text-slate-900 leading-snug group-hover:text-slate-950 transition-colors">
              {card.title}
            </h3>
            <p className="text-[11.5px] text-slate-600 mt-1 leading-snug font-medium line-clamp-2">
              {card.desc}
            </p>
          </div>

          <div className="pt-1.5 border-t border-stone-100 flex items-center justify-end">
            <span
              className={`text-[11.5px] font-bold inline-flex items-center gap-1 transition-all ${card.styles.linkText}`}
            >
              <span>{card.linkText}</span>
              {isExternal ? (
                <ExternalLink className="w-3 h-3" />
              ) : (
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              )}
            </span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className="w-full py-8 sm:py-9 bg-[#edf3ed] relative overflow-hidden border-t border-stone-300">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] relative z-10 space-y-5">
        {/* Clean Section Header with Pillar Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-stone-300">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-1">
              {language === 'mr' ? 'मफुकृवि राहुरी: एक दृष्टिक्षेप' : 'MPKV Rahuri at a Glance'}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {language === 'mr' ? 'प्रमुख शक्तिस्थळे व कार्यक्षेत्र' : 'Core Institutional Pillars'}
            </h2>
          </div>

          {/* Clean View Filter Tabs */}
          <div className="flex flex-wrap gap-1 bg-stone-200/90 p-1 rounded-xl border border-stone-300 select-none text-xs">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {language === 'mr' ? 'सर्व (६)' : 'All (6)'}
            </button>
            <button
              onClick={() => setActiveFilter('education')}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                activeFilter === 'education'
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {language === 'mr' ? 'शिक्षण' : 'Education'}
            </button>
            <button
              onClick={() => setActiveFilter('research')}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                activeFilter === 'research'
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {language === 'mr' ? 'संशोधन' : 'Research'}
            </button>
            <button
              onClick={() => setActiveFilter('extension')}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                activeFilter === 'extension'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {language === 'mr' ? 'विस्तार' : 'Extension'}
            </button>
          </div>
        </div>

        {/* Symmetrical 3-Column Hub: Left Cards | Center "MPKV Rahuri at a Glance" | Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* LEFT COLUMN: Balanced Pillar Cards */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            {leftCards.map(renderPillarCard)}
          </div>

          {/* CENTER SHOWCASE: MPKV Rahuri at a Glance */}
          <div
            className={`${
              rightCards.length > 0 ? 'lg:col-span-4' : 'lg:col-span-8'
            } flex flex-col rounded-2xl overflow-hidden bg-gradient-to-br from-[#042f1e] via-[#064e3b] to-[#0a5c44] text-white border border-emerald-700/80 shadow-md`}
          >
            {/* Campus Administrative Landmark Photo */}
            <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-emerald-950 shrink-0">
              <img
                src="/media/images/Administration_Building_only_20200102043951.jpg"
                alt="Central Administrative Building, Mahatma Phule Krishi Vidyapeeth, Rahuri"
                className="w-full h-full object-cover object-[50%_46%]"
                loading="lazy"
              />
            </div>

            {/* Institutional Overview & At-A-Glance Numbers */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-300 block">
                  {language === 'mr' ? 'दृष्टीक्षेपात महात्मा फुले कृषि विद्यापीठ' : 'MPKV Rahuri at a Glance'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {language === 'mr'
                    ? 'पश्चिम महाराष्ट्राच्या कृषि क्रांतीचे प्रमुख केंद्र'
                    : 'Premier Agricultural University of Western Maharashtra'}
                </h3>
                <p className="text-xs sm:text-[13px] text-emerald-100/90 leading-relaxed">
                  {language === 'mr'
                    ? '१९६८ मध्ये स्थापित मफुकृवि राहुरी हे राज्याच्या ३८% भौगोलिक क्षेत्रात (१० जिल्हे, ५ हवामान विभाग) शिक्षण, पीक संशोधन व शेतकरी विस्तार सेवा देणारे ‘अ’ श्रेणीचे अग्रगण्य विद्यापीठ आहे.'
                    : 'Established in 1968 and accredited ICAR “A” Grade, MPKV Rahuri serves 38% of Maharashtra across 10 districts and 5 agro-climatic zones through integrated education, research, and extension.'}
                </p>
              </div>

              {/* Crisp 2x2 Key Institutional Facts */}
              <div className="grid grid-cols-2 gap-2.5">
                {atAGlanceFacts.map((fact) => (
                  <div
                    key={fact.value}
                    className="p-2.5 rounded-xl bg-white/10 border border-white/15"
                  >
                    <div className="text-sm sm:text-base font-extrabold text-amber-300 leading-tight">
                      {fact.value}
                    </div>
                    <div className="text-[11px] text-emerald-100/85 mt-0.5 leading-snug">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Footer */}
              <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-3">
                <Link
                  href="/about-mahatma-phule"
                  className="text-xs font-semibold text-emerald-100 hover:text-white transition-colors"
                >
                  {language === 'mr' ? 'महात्मा फुले वारसा' : 'Mahatma Phule Heritage'}
                </Link>
                <Link
                  href="/mpkv-at-a-glance"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-xs shrink-0"
                >
                  <span>{language === 'mr' ? 'सविस्तर परिचय' : 'Explore MPKV'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Balanced Pillar Cards */}
          {rightCards.length > 0 && (
            <div className="lg:col-span-4 flex flex-col gap-3.5">
              {rightCards.map(renderPillarCard)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
