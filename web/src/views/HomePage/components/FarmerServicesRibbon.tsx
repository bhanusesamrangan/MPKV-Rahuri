'use client';

import React, { useId } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  Calendar,
  CloudRain,
  Download,
  ArrowRight,
  ExternalLink,
  PhoneCall,
  Sparkles
} from 'lucide-react';

interface FarmerServicesRibbonProps {
  calendarMonths: any[];
}

type SeasonKey = 'kharif' | 'rabi' | 'summer';

const SeasonArtwork: React.FC<{ seasonKey: SeasonKey }> = ({ seasonKey }) => {
  const uid = useId();
  if (seasonKey === 'kharif') {
    return (
      <svg
        viewBox="0 0 120 76"
        preserveAspectRatio="xMaxYMax slice"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-kh1`} x1="0" y1="35" x2="120" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`${uid}-kh2`} x1="20" y1="45" x2="120" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Monsoon Clouds */}
        <path
          d="M54 22H97C102.5 22 107 17.8 107 12.6C107 7.7 103.1 3.7 98.1 3.4C96.2 -0.5 91.5 -2 86.2 -1.2C81.8 -0.5 78.2 2.4 76.7 6.3C74.5 5.3 71.9 5.2 69.4 6.2C66.4 7.4 64.4 10.1 64 13.1C58.6 13.5 54 17.3 54 22Z"
          fill="#7DD3FC"
          fillOpacity="0.65"
        />
        <path
          d="M66 25H105C109.4 25 113 21.6 113 17.5C113 13.6 109.8 10.4 105.7 10.2C104.2 6.8 100.5 4.5 96.2 4.5C91.4 4.5 87.3 7.7 86.2 12C82.6 12.4 79.8 15.1 79.8 18.4C79.8 19.6 80.2 20.8 81 21.7C75.7 21.8 69.5 22.8 66 25Z"
          fill="#0284C7"
          fillOpacity="0.32"
        />
        {/* Rain Streaks */}
        <path
          d="M68 27L64 36M79 28L75 37M90 27L86 36M101 28L97 37"
          stroke="#0EA5E9"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        {/* Rolling Monsoon Sahyadri Hills */}
        <path d="M12 76C34 52 58 46 82 54C98 59 110 50 120 44V76H12Z" fill={`url(#${uid}-kh1)`} />
        <path d="M36 76C58 59 84 54 120 62V76H36Z" fill={`url(#${uid}-kh2)`} />
        {/* Lush Green Crop Shoots */}
        <path d="M90 67C86 58 80 54 75 54C78 60 83 65 90 67Z" fill="#065F46" />
        <path d="M90 67C92 56 97 50 103 49C101 56 96 63 90 67Z" fill="#047857" />
        <path d="M107 69C105 62 101 58 97 58C99 63 102 67 107 69Z" fill="#064E3B" />
        <path d="M107 69C109 60 113 55 117 54C116 60 112 66 107 69Z" fill="#059669" />
      </svg>
    );
  }

  if (seasonKey === 'rabi') {
    return (
      <svg
        viewBox="0 0 120 76"
        preserveAspectRatio="xMaxYMax slice"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-rsun`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#E0F2FE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F0F9FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-rh1`} x1="15" y1="45" x2="120" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={`${uid}-rh2`} x1="40" y1="55" x2="120" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        {/* Crisp Winter Morning Sun & Mist Halo */}
        <circle cx="88" cy="24" r="22" fill={`url(#${uid}-rsun)`} />
        <circle cx="88" cy="24" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.6" />
        {/* Cool Winter Morning Hills */}
        <path d="M10 76C38 56 66 48 94 55C105 58 113 54 120 49V76H10Z" fill={`url(#${uid}-rh1)`} />
        <path d="M40 76C66 60 92 56 120 63V76H40Z" fill={`url(#${uid}-rh2)`} />
        {/* Golden Winter Wheat / Jowar Stalks Contrasting Cool Blue Hills */}
        <g stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round">
          <path d="M84 72C84 56 82 44 79 34" />
          <path d="M101 72C102 54 104 42 108 30" />
        </g>
        <g fill="#FBBF24">
          <ellipse cx="77" cy="39" rx="2.1" ry="3.5" transform="rotate(-24 77 39)" />
          <ellipse cx="83" cy="38" rx="2.1" ry="3.5" transform="rotate(18 83 38)" />
          <ellipse cx="78" cy="46" rx="2.1" ry="3.5" transform="rotate(-24 78 46)" />
          <ellipse cx="84" cy="45" rx="2.1" ry="3.5" transform="rotate(18 84 45)" />
          <ellipse cx="80" cy="53" rx="2" ry="3.2" transform="rotate(-20 80 53)" />
        </g>
        <g fill="#F59E0B">
          <ellipse cx="104" cy="34" rx="2.1" ry="3.5" transform="rotate(-18 104 34)" />
          <ellipse cx="110" cy="35" rx="2.1" ry="3.5" transform="rotate(24 110 35)" />
          <ellipse cx="102" cy="41" rx="2.1" ry="3.5" transform="rotate(-18 102 41)" />
          <ellipse cx="108" cy="42" rx="2.1" ry="3.5" transform="rotate(24 108 42)" />
          <ellipse cx="101" cy="48" rx="2" ry="3.2" transform="rotate(-16 101 48)" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 76"
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-ssun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FB923C" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FED7AA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sr1`} x1="20" y1="46" x2="120" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={`${uid}-sr2`} x1="45" y1="58" x2="120" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#9A3412" stopOpacity="0.94" />
        </linearGradient>
      </defs>
      {/* Radiant Deccan Summer Sun & Beams */}
      <circle cx="92" cy="24" r="24" fill={`url(#${uid}-ssun)`} />
      <circle cx="92" cy="24" r="9" fill="#F97316" />
      <circle cx="92" cy="24" r="5.5" fill="#FDE047" />
      <path
        d="M92 9V12.5M92 35.5V39M77 24H80.5M103.5 24H107M81.4 13.4L83.9 15.9M100.1 32.1L102.6 34.6M102.6 13.4L100.1 15.9M83.9 32.1L81.4 34.6"
        stroke="#EA580C"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      {/* Warm Summer Deccan Hills & Ploughed Soil Ridges */}
      <path d="M16 76C42 56 68 48 94 55C106 58 113 54 120 49V76H16Z" fill={`url(#${uid}-sr1)`} />
      <path d="M44 76C68 62 94 58 120 64V76H44Z" fill={`url(#${uid}-sr2)`} />
      <path
        d="M54 72C72 67 96 67 118 71"
        stroke="#FED7AA"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  );
};

export const FarmerServicesRibbon: React.FC<FarmerServicesRibbonProps> = ({ calendarMonths }) => {
  const { language, getBilingual } = useLanguage();

  // All 9 direct input & advisory services with clean flush-left image cards
  const agriInputTiles = [
    {
      id: 'implements',
      title: language === 'mr' ? 'शेतीची औजारे व यंत्रे' : 'Farm Implements & Machinery',
      subtitle: language === 'mr' ? 'ट्रॅक्टर, बैलचलित, पॉवर आणि हस्तचलित अवजारे' : 'Tractor, Bullock, Power and Manually Operated tools',
      image: '/media/images/farmer-cards/implements.jpg',
      imageAlt: 'Tractor-operated MPKV sugarcane shredder implement in Western Maharashtra black soil field',
      imagePosition: 'object-center',
      link: '/farm-implements',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-amber-50/40',
        border: 'border-stone-200/90 hover:border-amber-400',
        action: 'text-amber-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'seeds',
      title: language === 'mr' ? 'बियाणे साठा' : 'Seed Stock',
      subtitle: language === 'mr' ? 'तृणधान्ये, कडधान्ये व गळीत धान्ये' : 'Cereal, pulse & oilseed varieties',
      image: '/media/images/farmer-cards/seeds.jpg',
      imageAlt: 'Certified MPKV Rahuri wheat, sorghum and chickpea breeder seed sacks by research plots',
      imagePosition: 'object-center',
      link: '/seeds-availability',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-emerald-50/40',
        border: 'border-stone-200/90 hover:border-emerald-400',
        action: 'text-emerald-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'nursery',
      title: language === 'mr' ? 'रोपे व कलमे उपलब्धता' : 'Fruit Grafts & Nurseries',
      subtitle: language === 'mr' ? 'मध्यवर्ती रोपवाटिका कलमे' : 'Certified saplings & fruit crops',
      image: '/media/images/farmer-cards/nursery.jpg',
      imageAlt: 'MPKV Rahuri shade-net nursery with Phule Bhagwa pomegranate and Kesar mango saplings',
      imagePosition: 'object-[40%_75%]',
      link: '/nursery-stock',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-teal-50/40',
        border: 'border-stone-200/90 hover:border-teal-400',
        action: 'text-teal-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'biofertilizers',
      title: language === 'mr' ? 'जैविक खते उत्पादने' : 'Bio-Fertilizers & Inoculants',
      subtitle: language === 'mr' ? 'रायझोबियम, अझोटोबॅक्टर व पीएसबी' : 'Rhizobium, Azotobacter & PSB cultures',
      image: '/media/images/farmer-cards/biofertilizers.jpg',
      imageAlt: 'MPKV liquid bio-fertilizer inoculants and nitrogen-fixing soybean root nodules',
      imagePosition: 'object-[38%_60%]',
      link: '/farmer/bio-fertilizers',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-indigo-50/40',
        border: 'border-stone-200/90 hover:border-indigo-400',
        action: 'text-indigo-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'biopesticides',
      title: language === 'mr' ? 'जैविक कीटकनाशके' : 'Bio-Pesticides & Organic Controls',
      subtitle: language === 'mr' ? 'ट्रायकोडर्मा व व्हर्टिसिलियम' : 'Trichoderma, Verticillium cultures',
      image: '/media/images/farmer-cards/biopesticides.jpg',
      imageAlt: 'Natural biocontrol culture flasks and beneficial ladybird beetle in a Maharashtra orchard',
      imagePosition: 'object-center',
      link: '/farmer/bio-pesticides',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-rose-50/40',
        border: 'border-stone-200/90 hover:border-rose-400',
        action: 'text-rose-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'micrograde',
      title: language === 'mr' ? 'फुले लिक्विड मायक्रोग्रेड' : 'Phule Liquid Micrograde',
      subtitle: language === 'mr' ? 'सूक्ष्म अन्नद्रव्ये व पोषण द्रव्ये' : 'Liquid micronutrients Grade-II',
      image: '/media/images/farmer-cards/micrograde.jpg',
      imageAlt: 'Official MPKV Rahuri Phule Liquid Micrograde II 5L can and 1L bottle in Maharashtra pomegranate orchard',
      imagePosition: 'object-[18%_68%]',
      link: '/farmer/phule-micrograde',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-cyan-50/40',
        border: 'border-stone-200/90 hover:border-cyan-400',
        action: 'text-cyan-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'advisory',
      title: language === 'mr' ? 'कृषि सल्ला व मार्गदर्शन' : 'Agro-Advisory & Field Tips',
      subtitle: language === 'mr' ? 'तज्ज्ञ शास्त्रज्ञांचा थेट सल्ला' : 'Direct scientist helpline & weather tips',
      image: '/media/images/farmer-cards/advisory.jpg',
      imageAlt: 'MPKV Rahuri scientist and Maharashtrian farmer inspecting sorghum plots near weather station',
      imagePosition: 'object-[48%_25%]',
      link: '/farmer/advisories',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-amber-50/40',
        border: 'border-stone-200/90 hover:border-amber-400',
        action: 'text-amber-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'radio',
      title: language === 'mr' ? 'फुले कृषी वाहिनी ९०.८ FM' : 'Phule Krishi Vahini 90.8 FM',
      subtitle: language === 'mr' ? 'मध्यवर्ती स्टुडिओ व कार्यक्रम वेळापत्रक' : 'Community Radio studio & schedule',
      image: '/media/logos/phule_krishi_vahini_90_8_fm.png',
      imageAlt: 'Phule Krishi Vahini 90.8 FM Community Radio Station official logo — MPKV Rahuri',
      imagePosition: 'object-center',
      isLogo: true,
      link: '/extension/communication-center',
      isExternal: false,
      styles: {
        cardBg: 'bg-white hover:bg-purple-50/40',
        border: 'border-stone-200/90 hover:border-purple-400',
        action: 'text-purple-800 group-hover:translate-x-0.5',
      }
    },
    {
      id: 'youtube',
      title: language === 'mr' ? 'कृषि तंत्रज्ञान व्हिडिओ' : 'Official YouTube Channel',
      subtitle: language === 'mr' ? 'पीक प्रात्यक्षिके व शेतकरी यशोगाथा' : 'Video demonstrations & farmer talks',
      image: '/media/images/farmer-cards/youtube.jpg',
      imageAlt: 'Field video recording of progressive Maharashtra farmer demonstrating drip irrigation',
      imagePosition: 'object-[52%_35%]',
      link: 'https://www.youtube.com/@mpkvrahuri1161',
      isExternal: true,
      styles: {
        cardBg: 'bg-white hover:bg-red-50/40',
        border: 'border-stone-200/90 hover:border-red-400',
        action: 'text-red-800 group-hover:translate-x-0.5',
      }
    }
  ];

  // Helper to determine rich seasonal palette & vector landscape artwork for the 12-month calendar
  const getSeasonStyle = (monthNum: number) => {
    // Kharif (Monsoon): June (6), July (7), August (8), September (9)
    if (monthNum >= 6 && monthNum <= 9) {
      return {
        seasonKey: 'kharif' as SeasonKey,
        seasonName: language === 'mr' ? 'खरीप' : 'Kharif',
        cardClass:
          'bg-gradient-to-br from-emerald-50/95 via-teal-50/45 to-white border-emerald-200/90 hover:border-emerald-500 hover:-translate-y-0.5 shadow-2xs hover:shadow-md',
        tagClass: 'text-emerald-800',
        titleClass: 'text-slate-900 group-hover:text-emerald-950',
        iconClass: 'text-emerald-700 group-hover:text-emerald-900',
      };
    }
    // Rabi (Winter): October (10), November (11), December (12), January (1)
    if (monthNum >= 10 || monthNum === 1) {
      return {
        seasonKey: 'rabi' as SeasonKey,
        seasonName: language === 'mr' ? 'रब्बी' : 'Rabi',
        cardClass:
          'bg-gradient-to-br from-sky-50/95 via-indigo-50/45 to-white border-sky-200/90 hover:border-sky-500 hover:-translate-y-0.5 shadow-2xs hover:shadow-md',
        tagClass: 'text-sky-800',
        titleClass: 'text-slate-900 group-hover:text-sky-950',
        iconClass: 'text-sky-700 group-hover:text-sky-950',
      };
    }
    // Summer (Zaid): February (2), March (3), April (4), May (5)
    return {
      seasonKey: 'summer' as SeasonKey,
      seasonName: language === 'mr' ? 'उन्हाळी' : 'Summer',
      cardClass:
        'bg-gradient-to-br from-orange-50/95 via-amber-50/45 to-white border-orange-200/90 hover:border-orange-500 hover:-translate-y-0.5 shadow-2xs hover:shadow-md',
      tagClass: 'text-orange-800',
      titleClass: 'text-slate-900 group-hover:text-orange-950',
      iconClass: 'text-orange-700 group-hover:text-orange-950',
    };
  };

  return (
    <section className="w-full py-10 sm:py-12 bg-gradient-to-b from-[#edf3ed] via-[#f3f7f2] to-[#eaf0e9] text-slate-800 relative overflow-hidden border-t border-stone-300">

      {/* Subtle organic background mesh circles for rich aesthetic depth */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-emerald-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[550px] h-[550px] bg-amber-200/25 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] relative z-10 space-y-7">

        {/* Section Header with Multi-Color Pill & Seed Helpline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-stone-300">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 via-amber-100 to-teal-100 border border-emerald-300/90 text-emerald-950 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>{language === 'mr' ? 'शेतकरी प्रथम दालन' : 'Farmer First Hub'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-amber-800 font-bold">{language === 'mr' ? 'डिजिटल शेतकरी पोर्टल' : 'Digital Farmer Portal'}</span>
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[30px] font-bold text-slate-900 tracking-tight">
              {language === 'mr' ? 'कृषि निविष्ठा, बियाणे, कलमे व थेट सुविधा' : 'Agricultural Inputs, Seeds & Direct Farm Facilities'}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-[15px] mt-1.5 max-w-4xl">
              {language === 'mr'
                ? 'राहुरी मध्यवर्ती प्रक्षेत्रातील प्रमाणित बियाणे, कलमे, जैविक उत्पादने आणि हवामान मार्गदर्शिका आता थेट शेतकऱ्यांच्या मोबाइलवर उपलब्ध.'
                : 'Direct access to MPKV certified seeds, nurseries, bio-inputs, farm machinery, weather forecast and seasonal advisory.'}
            </p>
          </div>

          {/* Seed Sales Desk Helpline Card with Pulse */}
          <a
            href="tel:02426243338"
            className="flex-shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-emerald-200/90 shadow-xs hover:shadow-md hover:border-emerald-400 transition-all group"
          >
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 text-white shadow-xs flex items-center justify-center">
              <PhoneCall className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="text-left text-xs">
              <div className="text-slate-500 font-medium flex items-center gap-1.5">
                <span>{language === 'mr' ? 'बियाणे विक्री कक्ष (थेट संपर्क)' : 'Seed Sales Desk (Helpline)'}</span>
              </div>
              <div className="text-emerald-950 font-bold text-sm tracking-wide">
                02426-243338
              </div>
              <div className="text-[10.5px] text-emerald-800 font-medium mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block shrink-0" />
                <span>{language === 'mr' ? 'कामकाजाचे दिवस: सोम - शुक्र' : 'Operational: Mon - Fri'}</span>
              </div>
            </div>
          </a>
        </div>

        {/* REARRANGED MAIN HUB: Spotlight Farmer Visual Card (Left) + 9 Content-Sized Image Cards (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* LEFT: Featured Digital Farmer Spotlight Card (Matches Right 3x3 Grid Height via Farmer Image) */}
          <div className="lg:col-span-4 xl:col-span-4 h-full flex flex-col rounded-3xl bg-white border border-emerald-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden group">

            {/* Farmer Image Container - Flexes cleanly to match right cards section height */}
            <div className="relative w-full h-[220px] sm:h-[250px] lg:h-auto lg:flex-1 lg:min-h-[160px] overflow-hidden bg-stone-100">
              <img
                src="/media/images/mpkv_farmer_digital_mobile.jpg"
                alt="Maharashtrian farmer standing in his lush green farm with agricultural drone using MPKV mobile digital facilities"
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Quick Information Below Farmer Image */}
            <div className="p-4 shrink-0 flex flex-col bg-gradient-to-b from-emerald-50/30 to-white">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {language === 'mr'
                    ? 'विद्यापीठाच्या सर्व सेवा आता थेट शेतकऱ्यांच्या हातात!'
                    : 'All University Farmer Services Now in the Palm of Your Hand!'}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                  {language === 'mr'
                    ? 'बियाणे साठा, दर्जेदार कलमे, जैविक खते, हवामान सल्ला व तज्ज्ञ मार्गदर्शन—शेतात उभे राहून थेट मोबाइलवरून मिळवा.'
                    : 'Check certified seed availability, fruit grafts, bio-fertilizers, weather advisories & scientist tips directly from your field.'}
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT: 9 Clean Flush-Left Image Cards Sized Tightly to Content */}
          <div className="lg:col-span-8 xl:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {agriInputTiles.map((tile) => {
                const CardMarkup = (
                  <div
                    className={`h-full rounded-2xl overflow-hidden ${tile.styles.cardBg} border ${tile.styles.border} transition-all duration-300 shadow-2xs hover:shadow-md flex items-stretch group cursor-pointer`}
                  >
                    {/* Flush Left Image Driven by Content Height */}
                    <div
                      className={`relative w-24 sm:w-[100px] xl:w-[108px] min-h-[96px] shrink-0 overflow-hidden ${
                        'isLogo' in tile && tile.isLogo
                          ? 'bg-white border-r border-stone-100 flex items-center justify-center p-1.5'
                          : 'bg-stone-100'
                      }`}
                    >
                      <img
                        src={tile.image}
                        alt={tile.imageAlt}
                        className={
                          'isLogo' in tile && tile.isLogo
                            ? 'w-full h-full object-contain group-hover:scale-105 transition-transform duration-500'
                            : 'absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500'
                        }
                        loading="lazy"
                      />
                    </div>

                    {/* Right Content: Compact Title, Subtitle & Open Action */}
                    <div className="flex-1 min-w-0 p-3 flex flex-col justify-between gap-1.5">
                      <div className="space-y-0.5">
                        <h3 className="text-[13.5px] sm:text-sm font-bold text-slate-900 group-hover:text-slate-950 transition-colors leading-snug">
                          {tile.title}
                        </h3>
                        <p className="text-[11.5px] text-slate-600 line-clamp-2 font-medium leading-snug">
                          {tile.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-end pt-0.5">
                        <span
                          className={`text-[11.5px] font-bold inline-flex items-center gap-1 transition-transform ${tile.styles.action}`}
                        >
                          <span>{language === 'mr' ? 'पहा' : 'Open'}</span>
                          {tile.isExternal ? (
                            <ExternalLink className="w-3 h-3" />
                          ) : (
                            <ArrowRight className="w-3 h-3" />
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                );

                return tile.isExternal ? (
                  <a
                    key={tile.id}
                    href={tile.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {CardMarkup}
                  </a>
                ) : (
                  <Link key={tile.id} href={tile.link} className="block h-full">
                    {CardMarkup}
                  </Link>
                );
              })}
            </div>
          </div>

        </div>

        {/* 12-Month Agricultural Calendar & Weather Alert Container (Compact Layout) */}
        <div className="rounded-3xl bg-white border border-stone-300 p-4 md:p-5 space-y-3.5 shadow-sm">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-stone-200">
            <div className="flex items-start sm:items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-amber-500 text-white shadow-xs shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 leading-tight">
                  {language === 'mr'
                    ? 'कृषि वेळापत्रक (१२ महिने मार्गदर्शिका)'
                    : '12-Month Agriculture Calendar'}
                </h3>
                <p className="text-[11.5px] sm:text-xs text-slate-600 mt-0.5">
                  {language === 'mr'
                    ? 'हंगामनिहाय पीक व्यवस्थापन, पेरणी व कीड-रोग नियंत्रण वेळापत्रक.'
                    : 'Monthly crop operations, sowing schedules & protection guides.'}
                </p>
              </div>
            </div>

            {/* Inline Season Legend + Weather Advisory Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-950 font-bold border border-emerald-300/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>{language === 'mr' ? 'खरीप (जून-सप्टे)' : 'Kharif (Jun-Sep)'}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-100 text-sky-950 font-bold border border-sky-300/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                  <span>{language === 'mr' ? 'रब्बी (ऑक्टो-जाने)' : 'Rabi (Oct-Jan)'}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-100 text-orange-950 font-bold border border-orange-300/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                  <span>{language === 'mr' ? 'उन्हाळी (फेब्रु-मे)' : 'Summer (Feb-May)'}</span>
                </span>
              </div>

              <a
                href="/media/docs/Weather_Advisory_MPKV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs transition-all shadow-xs hover:shadow-md shrink-0"
              >
                <CloudRain className="w-3.5 h-3.5" />
                <span>{language === 'mr' ? 'हवामान अंदाज (PDF)' : 'Weather Advisory'}</span>
                <Download className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Compact 12 Months Multi-Color Seasonal Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {calendarMonths.slice(0, 12).map((m: any) => {
              const season = getSeasonStyle(m.month_number);
              return (
                <a
                  key={m.month_number}
                  href={m.file_path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative overflow-hidden px-3.5 py-2.5 rounded-2xl border transition-all duration-300 flex flex-col justify-between min-h-[68px] group cursor-pointer ${season.cardClass}`}
                >
                  {/* Integrated Seasonal Vector Landscape Artwork (Right/Bottom Flush) */}
                  <div className="absolute right-0 bottom-0 top-0 w-24 sm:w-28 pointer-events-none opacity-95 group-hover:scale-105 transition-transform duration-500 origin-bottom-right">
                    <SeasonArtwork seasonKey={season.seasonKey} />
                  </div>

                  {/* Left Typography Over Soft Tinted Surface */}
                  <div className="relative z-10 max-w-[68%] space-y-1">
                    <div className={`text-[13.5px] sm:text-sm font-extrabold tracking-tight leading-tight truncate transition-colors ${season.titleClass}`}>
                      {getBilingual(m.name)}
                    </div>
                    <div className={`inline-flex items-center gap-1 text-[10.5px] font-bold transition-colors ${season.iconClass}`}>
                      <span className={season.tagClass}>{season.seasonName}</span>
                      <span className="opacity-45">•</span>
                      <Download className="w-3 h-3" />
                      <span>PDF</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
