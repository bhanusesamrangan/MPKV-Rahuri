'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  Building,
  Wrench,
  BookOpen,
  FileCheck2,
  Cpu,
  Layers,
  Calendar,
  Globe2,
  ChevronRight,
  Search,
  ExternalLink,
  Sparkles,
  FileText,
  X,
  RotateCcw
} from 'lucide-react';

type DirectoryGroup = 'governance' | 'services' | 'knowledge';

interface DirectoryLinkItem {
  labelMr: string;
  labelEn: string;
  href: string;
  isExternal?: boolean;
}

interface DirectoryCard {
  id: string;
  group: DirectoryGroup;
  titleMr: string;
  titleEn: string;
  subtitleMr: string;
  subtitleEn: string;
  noteMr?: string;
  noteEn?: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeMr: string;
  badgeEn: string;
  items: DirectoryLinkItem[];
}

const GROUP_STYLES: Record<
  DirectoryGroup,
  {
    groupLabelEn: string;
    groupLabelMr: string;
    topBar: string;
    cardHover: string;
    headerBg: string;
    iconBox: string;
    groupPill: string;
    countPill: string;
    rowHover: string;
    rowAccent: string;
    rowIconHover: string;
  }
> = {
  governance: {
    groupLabelEn: 'Governance',
    groupLabelMr: 'प्रशासन व नियमने',
    topBar: 'bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-600',
    cardHover: 'hover:border-emerald-300 hover:shadow-emerald-950/5',
    headerBg: 'bg-gradient-to-br from-emerald-50/80 via-white to-stone-50/40',
    iconBox: 'bg-emerald-800 text-white shadow-xs group-hover:bg-emerald-700',
    groupPill: 'bg-emerald-100/90 text-emerald-900 border-emerald-200',
    countPill: 'text-emerald-800 bg-emerald-50 border-emerald-200/80',
    rowHover: 'hover:bg-emerald-50/80 hover:border-emerald-200/80 hover:text-emerald-950',
    rowAccent: 'text-emerald-700',
    rowIconHover: 'group-hover/item:text-emerald-700'
  },
  services: {
    groupLabelEn: 'Tech & Services',
    groupLabelMr: 'तंत्रज्ञान व सेवा',
    topBar: 'bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500',
    cardHover: 'hover:border-amber-300 hover:shadow-amber-950/5',
    headerBg: 'bg-gradient-to-br from-amber-50/80 via-white to-stone-50/40',
    iconBox: 'bg-amber-600 text-white shadow-xs group-hover:bg-amber-700',
    groupPill: 'bg-amber-100/90 text-amber-950 border-amber-200',
    countPill: 'text-amber-900 bg-amber-50 border-amber-200/80',
    rowHover: 'hover:bg-amber-50/80 hover:border-amber-200/80 hover:text-amber-950',
    rowAccent: 'text-amber-700',
    rowIconHover: 'group-hover/item:text-amber-700'
  },
  knowledge: {
    groupLabelEn: 'Knowledge',
    groupLabelMr: 'ज्ञान व उपक्रम',
    topBar: 'bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600',
    cardHover: 'hover:border-teal-300 hover:shadow-teal-950/5',
    headerBg: 'bg-gradient-to-br from-teal-50/80 via-white to-stone-50/40',
    iconBox: 'bg-teal-700 text-white shadow-xs group-hover:bg-teal-800',
    groupPill: 'bg-teal-100/90 text-teal-900 border-teal-200',
    countPill: 'text-teal-800 bg-teal-50 border-teal-200/80',
    rowHover: 'hover:bg-teal-50/80 hover:border-teal-200/80 hover:text-teal-950',
    rowAccent: 'text-teal-700',
    rowIconHover: 'group-hover/item:text-teal-700'
  }
};

export const InstitutionalDirectories: React.FC = () => {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | DirectoryGroup>('all');

  const directories: DirectoryCard[] = useMemo(
    () => [
      {
        id: 'statutory',
        group: 'governance',
        titleMr: 'वैधानिक संस्था व परिषदा',
        titleEn: 'Statutory Bodies & Councils',
        subtitleMr: 'विद्यापीठ कायद्यान्वये गठित कार्यकारी व शैक्षणिक मंडळे',
        subtitleEn: 'Apex statutory authorities guiding policy, academics, seed & research.',
        icon: Building,
        badgeMr: '७ समित्या',
        badgeEn: '7 Councils',
        items: [
          { labelMr: 'कार्यकारी परिषद', labelEn: 'Executive Council', href: '/Officers/ExConcil' },
          { labelMr: 'विद्या परिषद', labelEn: 'Academic Council', href: 'https://mpkv.ac.in/StaticPdf/CouncilAcademic.pdf', isExternal: true },
          { labelMr: 'कृषि संशोधन परिषद', labelEn: 'Agricultural Research Council', href: 'https://mpkv.ac.in/StaticPdf/ConcilAgril.pdf', isExternal: true },
          { labelMr: 'बियाणे परिषद', labelEn: 'Seed Council', href: 'https://mpkv.ac.in/StaticPdf/CouncilSeed.pdf', isExternal: true },
          { labelMr: 'विस्तार शिक्षण परिषद', labelEn: 'Extension Education Council', href: 'https://mpkv.ac.in/StaticPdf/CouncilExtension.pdf', isExternal: true },
          { labelMr: 'विद्वत सभा व विद्याशाखा', labelEn: 'Faculty', href: 'https://mpkv.ac.in/StaticPdf/CouncilFaculty.pdf', isExternal: true },
          { labelMr: 'अभ्यास मंडळ', labelEn: 'Board of Studies', href: 'https://mpkv.ac.in/StaticPdf/Board%20of%20Studies.pdf', isExternal: true }
        ]
      },
      {
        id: 'tech',
        group: 'services',
        titleMr: 'विकसित तंत्रज्ञान व शिफारसी',
        titleEn: 'Technologies Developed',
        subtitleMr: 'पीक वाण, कृषी यंत्रे, अग्रेस्को शिफारसी व बौद्धिक संपदा',
        subtitleEn: 'Released crop varieties, farm machinery, AGRESCO recommendations & patents.',
        noteMr: '२७०+ सुधारित वाण, ६०+ शेती अवजारे व १,५००+ संयुक्त अग्रेस्को शिफारसी.',
        noteEn: '270+ released crop varieties, 60+ farm implements & 1,500+ Joint AGRESCO recommendations.',
        icon: Cpu,
        badgeMr: '४ दालने',
        badgeEn: '4 Pillars',
        items: [
          { labelMr: 'विकसित पीक वाण व संकरित बियाणे', labelEn: 'Varieties', href: '/Research/ResearchTechVariety' },
          { labelMr: 'शेती अवजारे व स्वयंचलित यंत्रे', labelEn: 'Farm Implements & Machinery', href: '/Research/ResearchFarmImplement' },
          { labelMr: 'संयुक्त अग्रेस्को कृषी शिफारसी', labelEn: 'Recommendations', href: '/Research/ResearchTechRecomm' },
          { labelMr: 'नोंदणीकृत पेटंट्स व बौद्धिक संपदा', labelEn: 'IPR & Patents', href: '/Research/ResearchTechPatents' }
        ]
      },
      {
        id: 'services',
        group: 'services',
        titleMr: 'मफुकृवि सुविधा व सेवा',
        titleEn: 'MPKV Services & Facilities',
        subtitleMr: 'प्रयोगशाळा चाचण्या, ड्रोन प्रशिक्षण व मूल्यवर्धित उत्पादने',
        subtitleEn: 'Accredited product testing, drone pilot training, soil & water labs.',
        noteMr: 'शेतकरी व उद्योजकांसाठी राहुरी येथील अधिकृत चाचणी व प्रशिक्षण सेवा.',
        noteEn: 'Verified testing tariffs and DGCA-aligned RPTO drone training at Rahuri.',
        icon: Wrench,
        badgeMr: '५ सेवा',
        badgeEn: '5 Services',
        items: [
          { labelMr: 'उत्पादन चाचणी (DORPT)', labelEn: 'Product Testing', href: 'https://dorpt.mpkv.ac.in', isExternal: true },
          { labelMr: 'बेकरी उत्पादने व प्रशिक्षण', labelEn: 'Bakery Products', href: 'https://mpkv.ac.in/Uploads/MpkvProduct/Bakery%20products_20220817053418.pdf', isExternal: true },
          { labelMr: 'ड्रोन तंत्रज्ञान प्रशिक्षण (RPTO)', labelEn: 'Drone Pilot Training (RPTO)', href: 'https://www.mpkv-caast.ac.in/', isExternal: true },
          { labelMr: 'माती परीक्षण प्रयोगशाळा व दर', labelEn: 'Soil Testing Rates', href: 'https://mpkv.ac.in/StaticPdf/%E0%A4%AE%E0%A4%BE%E0%A4%A4%E0%A5%80%20%E0%A4%AA%E0%A4%B0%E0%A5%80%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%A3%20%E0%A4%A6%E0%A4%B0-1.pdf', isExternal: true },
          { labelMr: 'पाणी गुणवत्ता चाचणी व दर', labelEn: 'Water Testing Rates', href: 'https://mpkv.ac.in/StaticPdf/%E0%A4%AE%E0%A4%BE%E0%A4%A4%E0%A5%80%20%E0%A4%AA%E0%A4%B0%E0%A5%80%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%A3%20%E0%A4%A6%E0%A4%B0-1.pdf', isExternal: true }
        ]
      },
      {
        id: 'knowledge',
        group: 'knowledge',
        titleMr: 'ज्ञान उपक्रम व डिजिटल पोर्टल',
        titleEn: 'Knowledge Initiatives',
        subtitleMr: 'देशी गोवंश, कृषिदर्शनी, हवामान अनुकूल शेती व KVK नेटवर्क',
        subtitleEn: 'Research portals, annual advisories, climate-smart farming & KVK links.',
        icon: BookOpen,
        badgeMr: '७ उपक्रम',
        badgeEn: '7 Portals',
        items: [
          { labelMr: 'देशी गोवंश संशोधन व प्रशिक्षण (ICRTC)', labelEn: 'Indigenous Cattle Research (ICRTC)', href: 'https://www.icrtcmpkv.com/home', isExternal: true },
          { labelMr: 'फुले कृषिदर्शनी वार्षिक अंक', labelEn: 'Krishidarshani Annual Diary', href: 'https://mpkv.ac.in/Uploads/Publication/20260725_120158_8d696de12b98586f94302f37cb1884b2.pdf', isExternal: true },
          { labelMr: 'आयडब्ल्यूआरए जलसिंचन सेवा', labelEn: 'IWRA Irrigation Service', href: 'http://www.rkvyiwras.ac.in/', isExternal: true },
          { labelMr: 'CAAST-CSAWM हवामान अनुकूल शेती', labelEn: 'CAAST-CSAWM NAHEP', href: 'https://www.mpkv-caast.ac.in/', isExternal: true },
          { labelMr: 'कृषि विज्ञान केंद्र (KVK) पोर्टल', labelEn: 'KVK Network Portal', href: 'https://icar.org.in/node/14809', isExternal: true },
          { labelMr: 'शेतकरी डिजिटल सेवा पोर्टल', labelEn: 'National Farmers\' Portal', href: 'https://www.farmer.gov.in/', isExternal: true },
          { labelMr: 'कृषि शिक्षण पोर्टल (ICAR)', labelEn: 'Agricultural Education Portal', href: 'https://icar.org.in/en', isExternal: true }
        ]
      },
      {
        id: 'cells',
        group: 'governance',
        titleMr: 'विद्यापीठ कक्ष व मध्यवर्ती विभाग',
        titleEn: 'University Cell',
        subtitleMr: 'तांत्रिक माहिती, आयटी, गुणवत्ता हमी व प्रकल्प संनियंत्रण कक्ष',
        subtitleEn: 'Central IT, accreditation, technology transfer & project evaluation hubs.',
        noteMr: 'विद्यापीठ प्रशासनातील ५ मध्यवर्ती कक्ष थेट ऑनलाइन उपलब्ध.',
        noteEn: 'Five specialized institutional cells supporting academic quality and farmer outreach.',
        icon: Layers,
        badgeMr: '५ कक्ष',
        badgeEn: '5 Cells',
        items: [
          { labelMr: 'कृषि तंत्रज्ञान माहिती केंद्र (ATIC)', labelEn: 'ATIC Headquarters', href: '/Extension/ExtensionATIC' },
          { labelMr: 'कृषि ज्ञान व्यवस्थापन केंद्र (AKMU)', labelEn: 'AKMU Cyber & IT Centre', href: '/Akmu/Introduction' },
          { labelMr: 'नोडल कक्ष मार्गदर्शक तत्त्वे', labelEn: 'Nodal Cell Guidelines', href: '/PmeAndNodel/NodelGuidelines' },
          { labelMr: 'प्रकल्प संनियंत्रण व मूल्यमापन (PME)', labelEn: 'PME Project Monitoring', href: '/PmeAndNodel/PmeIntroduction' },
          { labelMr: 'अंतर्गत गुणवत्ता हमी कक्ष (IQAC)', labelEn: 'IQAC Accreditation Cell', href: '/Home/Iqac' }
        ]
      },
      {
        id: 'mou',
        group: 'knowledge',
        titleMr: 'सामंजस्य करार व सहकार्य',
        titleEn: 'MoUs & Collaborations',
        subtitleMr: 'शिक्षण, संशोधन आणि विस्तार क्षेत्रातील राष्ट्रीय व आंतरराष्ट्रीय करार',
        subtitleEn: 'Strategic partnerships across education, ICAR research & agricultural extension.',
        noteMr: 'विद्यापीठ, राष्ट्रीय संस्था आणि कृषी उद्योग यांच्यातील अधिकृत सामंजस्य करारांची सूची.',
        noteEn: 'Verified compendium of institutional MoUs fostering collaborative R&D, student exchange, and technology transfer.',
        icon: FileCheck2,
        badgeMr: '३ क्षेत्रे',
        badgeEn: '3 Sectors',
        items: [
          { labelMr: 'शैक्षणिक सामंजस्य करार', labelEn: 'Education MoUs', href: 'https://mpkv.ac.in/StaticPdf/mouEdu.pdf', isExternal: true },
          { labelMr: 'संशोधन सामंजस्य करार', labelEn: 'Research MoUs', href: 'https://mpkv.ac.in/StaticPdf/mouRes.pdf', isExternal: true },
          { labelMr: 'विस्तार शिक्षण करार', labelEn: 'Extension MoUs', href: 'https://mpkv.ac.in/StaticPdf/mouExten.pdf', isExternal: true }
        ]
      },
      {
        id: 'events',
        group: 'knowledge',
        titleMr: 'नियतकालिक कार्यक्रम व सोहळे',
        titleEn: 'Periodical Events',
        subtitleMr: 'दीक्षांत समारंभ, संयुक्त अग्रेस्को आणि हरित वनमहोत्सव',
        subtitleEn: 'Flagship annual academic, state-level research and green campus milestones.',
        noteMr: 'वार्षिक शैक्षणिक पदवी प्रदान सोहळा व महाराष्ट्रातील सर्व कृषी विद्यापीठांची संयुक्त अग्रेस्को बैठक.',
        noteEn: 'Covering the Annual Convocation, Maharashtra Joint AGRESCO meet, and campus Vanmahotsav plantation drives.',
        icon: Calendar,
        badgeMr: '३ कार्यक्रम',
        badgeEn: '3 Events',
        items: [
          { labelMr: 'वार्षिक पदवी प्रदान दीक्षांत समारंभ', labelEn: 'Convocation Ceremony', href: '/PeriodicalEvent/Convocation' },
          { labelMr: 'संयुक्त अग्रेस्को संशोधन परिषद', labelEn: 'Joint AGRESCO State Meet', href: '/PeriodicalEvent/JointAGRESCO' },
          { labelMr: 'विद्यापीठ परिसर वनमहोत्सव मोहीम', labelEn: 'Vanmohotsav Green Initiative', href: '/PeriodicalEvent/Vanmahostav' }
        ]
      },
      {
        id: 'quicklinks',
        group: 'governance',
        titleMr: 'शासकीय व संस्थात्मक दुवे',
        titleEn: 'Quick Links & Apex Portals',
        subtitleMr: 'राज्य शासन, ICAR, MCAER, UGC आणि कृषीकोश',
        subtitleEn: 'Essential state, national regulatory, admissions and digital repository gateways.',
        icon: Globe2,
        badgeMr: '११ दुवे',
        badgeEn: '11 Links',
        items: [
          { labelMr: 'महाराष्ट्र शासन अधिकृत दालन', labelEn: 'Govt. of Maharashtra', href: 'https://www.maharashtra.gov.in/1125/Home', isExternal: true },
          { labelMr: 'महाराष्ट्रातील कृषी विद्यापीठे', labelEn: 'Agricultural Universities', href: '/Home/AgriUniversities' },
          { labelMr: 'अ‍ॅकॅडेमिक बँक ऑफ क्रेडिट (ABC)', labelEn: 'Academic Bank of Credit', href: 'https://www.abc.gov.in/', isExternal: true },
          { labelMr: 'भारतीय कृषि अनुसंधान परिषद (ICAR)', labelEn: 'ICAR, New Delhi', href: 'https://www.icar.org.in/', isExternal: true },
          { labelMr: 'महाराष्ट्र कृषी शिक्षण व संशोधन परिषद (MCAER)', labelEn: 'MCAER, Pune', href: 'https://www.mcaer.org/', isExternal: true },
          { labelMr: 'विद्यापीठ अनुदान आयोग (UGC)', labelEn: 'University Grants Commission', href: 'https://www.ugc.ac.in/', isExternal: true },
          { labelMr: 'भारतीय छात्र संसद', labelEn: 'Bhartiya Chhatra Sansad', href: 'https://www.bharatiyachhatrasansad.org/', isExternal: true },
          { labelMr: 'महा ॲग्री ॲडमिशन पोर्टल', labelEn: 'Maha Agri Admission', href: 'https://maha-agriadmission.in/', isExternal: true },
          { labelMr: 'कृषीकोश डिजिटल लायब्ररी', labelEn: 'Krishikosh Digital Repository', href: 'http://krishikosh.egranth.ac.in/', isExternal: true },
          { labelMr: 'राष्ट्रीय रॅगिंग विरोधी पोर्टल', labelEn: 'National Anti-Ragging Portal', href: 'https://www.antiragging.in/', isExternal: true },
          { labelMr: 'टीएसपी की पाठशाला', labelEn: 'TSP Ki Paathshala', href: 'https://tspkipaathshala.in/', isExternal: true }
        ]
      }
    ],
    []
  );

  const normalizedTerm = searchTerm.trim().toLowerCase();

  const filteredDirectories = useMemo(() => {
    return directories.filter((dir) => {
      const matchesFilter = filterCategory === 'all' || dir.group === filterCategory;
      if (!normalizedTerm) return matchesFilter;
      const matchesCard =
        dir.titleEn.toLowerCase().includes(normalizedTerm) ||
        dir.titleMr.toLowerCase().includes(normalizedTerm) ||
        dir.subtitleEn.toLowerCase().includes(normalizedTerm) ||
        dir.subtitleMr.toLowerCase().includes(normalizedTerm);
      const matchesItem = dir.items.some(
        (item) =>
          item.labelEn.toLowerCase().includes(normalizedTerm) ||
          item.labelMr.toLowerCase().includes(normalizedTerm)
      );
      return matchesFilter && (matchesCard || matchesItem);
    });
  }, [directories, filterCategory, normalizedTerm]);

  const totalVisibleLinks = useMemo(
    () => filteredDirectories.reduce((acc, dir) => acc + dir.items.length, 0),
    [filteredDirectories]
  );

  const isPdfUrl = (href: string) => href.toLowerCase().includes('.pdf');

  const filterTabs: Array<{ key: 'all' | DirectoryGroup; labelEn: string; labelMr: string; count: number }> = [
    { key: 'all', labelEn: 'All', labelMr: 'सर्व', count: directories.length },
    {
      key: 'governance',
      labelEn: 'Governance',
      labelMr: 'प्रशासन',
      count: directories.filter((d) => d.group === 'governance').length
    },
    {
      key: 'services',
      labelEn: 'Tech & Services',
      labelMr: 'तंत्रज्ञान व सेवा',
      count: directories.filter((d) => d.group === 'services').length
    },
    {
      key: 'knowledge',
      labelEn: 'Knowledge',
      labelMr: 'ज्ञान व उपक्रम',
      count: directories.filter((d) => d.group === 'knowledge').length
    }
  ];

  return (
    <section className="w-full py-12 sm:py-16 bg-gradient-to-b from-[#f6f8f5] via-[#faf9f6] to-[#f3f6f2] border-t border-stone-200/80 relative overflow-hidden">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] space-y-7 relative z-10">
        {/* Elevated Institutional Header & Filter Toolbar */}
        <div className="rounded-3xl bg-white border border-stone-200/90 shadow-xs p-5 sm:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>{language === 'mr' ? 'संस्थात्मक निर्देशिका व दालने' : 'Institutional Directories & Portals'}</span>
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/90 text-amber-900 text-[11px] font-bold">
                {language === 'mr'
                  ? `${filteredDirectories.length} विभाग • ${totalVisibleLinks} दुवे`
                  : `${filteredDirectories.length} Directories • ${totalVisibleLinks} Verified Links`}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-slate-900 tracking-tight leading-snug">
              {language === 'mr'
                ? 'वैधानिक संस्था, तंत्रज्ञान व ज्ञान उपक्रम'
                : 'Governance, Technologies & Knowledge Initiatives'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'mr'
                ? 'विद्यापीठाच्या वैधानिक परिषदा, विकसित कृषी तंत्रज्ञान, प्रयोगशाळा सुविधा, सामंजस्य करार व शासकीय पोर्टल्सची एकत्रित सुलभ निर्देशिका.'
                : 'Unified gateway to MPKV’s statutory councils, released technologies, accredited testing facilities, collaborative MoUs, and apex agricultural portals.'}
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={language === 'mr' ? 'निर्देशिकेत शोधा...' : 'Search councils, labs, portals...'}
                aria-label={language === 'mr' ? 'निर्देशिकेत शोधा' : 'Search directory'}
                className="w-full sm:w-64 pl-9 pr-8 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-stone-100/90 p-1 rounded-xl border border-stone-200/70">
              {filterTabs.map((tab) => {
                const isActive = filterCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterCategory(tab.key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#185226] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    <span>{language === 'mr' ? tab.labelMr : tab.labelEn}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-stone-200/80 text-slate-700'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Directory Cards Grid */}
        {filteredDirectories.length === 0 ? (
          <div className="rounded-3xl bg-white border border-stone-200 p-10 text-center space-y-3 shadow-xs">
            <p className="text-sm sm:text-base font-bold text-slate-800">
              {language === 'mr'
                ? 'तुमच्या शोधानुसार कोणतेही दालन आढळले नाही.'
                : 'No institutional directories matched your search.'}
            </p>
            <p className="text-xs text-slate-500">
              {language === 'mr'
                ? 'कृपया शोध शब्द बदला किंवा सर्व विभाग पुन्हा निवडा.'
                : 'Try another keyword or reset the category filter to browse all 8 portals.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setFilterCategory('all');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'सर्व दाखवा' : 'Reset Filters'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {filteredDirectories.map((dir) => {
              const Icon = dir.icon;
              const style = GROUP_STYLES[dir.group];

              return (
                <article
                  key={dir.id}
                  className={`rounded-2xl bg-white border border-stone-200/90 shadow-xs transition-all duration-200 flex flex-col justify-between overflow-hidden group ${style.cardHover}`}
                >
                  <div>
                    {/* Top Color Accent Strip */}
                    <div className={`h-1.5 w-full ${style.topBar}`} />

                    {/* Card Header Band */}
                    <div className={`px-5 pt-4 pb-3.5 border-b border-stone-100 ${style.headerBg}`}>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wider ${style.groupPill}`}
                        >
                          {language === 'mr' ? style.groupLabelMr : style.groupLabelEn}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[10.5px] font-bold ${style.countPill}`}
                        >
                          {language === 'mr' ? dir.badgeMr : dir.badgeEn}
                        </span>
                      </div>

                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2.5 rounded-xl shrink-0 transition-colors ${style.iconBox}`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-bold text-slate-900 leading-snug">
                            {language === 'mr' ? dir.titleMr : dir.titleEn}
                          </h3>
                          <p className="text-[11.5px] text-slate-600 mt-1 leading-snug line-clamp-2">
                            {language === 'mr' ? dir.subtitleMr : dir.subtitleEn}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Links List */}
                    <div className="p-3.5 space-y-1">
                      {dir.items.map((item, idx) => {
                        const label = language === 'mr' ? item.labelMr : item.labelEn;
                        const isMatch =
                          normalizedTerm.length > 0 &&
                          (item.labelEn.toLowerCase().includes(normalizedTerm) ||
                            item.labelMr.toLowerCase().includes(normalizedTerm));
                        const pdf = isPdfUrl(item.href);

                        const rowClassName = `flex items-center justify-between gap-2 text-xs py-1.5 px-2.5 rounded-xl border transition-all group/item ${
                          isMatch
                            ? 'bg-amber-50 border-amber-300 text-amber-950 font-semibold'
                            : `bg-stone-50/50 border-transparent text-slate-700 font-medium ${style.rowHover}`
                        }`;

                        const rightAccessory = (
                          <span className="flex items-center gap-1.5 shrink-0">
                            {pdf && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200/80 text-rose-700 text-[9px] font-extrabold uppercase tracking-tight">
                                <FileText className="w-2.5 h-2.5" />
                                PDF
                              </span>
                            )}
                            {item.isExternal ? (
                              <ExternalLink
                                className={`w-3.5 h-3.5 text-slate-400 transition-colors ${style.rowIconHover}`}
                              />
                            ) : (
                              <ChevronRight
                                className={`w-3.5 h-3.5 text-slate-400 group-hover/item:translate-x-0.5 transition-all ${style.rowIconHover}`}
                              />
                            )}
                          </span>
                        );

                        return item.isExternal ? (
                          <a
                            key={idx}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={rowClassName}
                          >
                            <span className="truncate">{label}</span>
                            {rightAccessory}
                          </a>
                        ) : (
                          <Link key={idx} href={item.href} className={rowClassName}>
                            <span className="truncate">{label}</span>
                            {rightAccessory}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Highlight Callout on Compact Cards + Structured Card Footer */}
                  <div className="px-4 pb-3.5 pt-1 mt-auto space-y-2.5">
                    {dir.noteEn && dir.noteMr && (
                      <div className="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200/70 text-[11px] text-slate-600 leading-relaxed">
                        {language === 'mr' ? dir.noteMr : dir.noteEn}
                      </div>
                    )}
                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>{language === 'mr' ? style.groupLabelMr : style.groupLabelEn}</span>
                      <span className={style.rowAccent}>
                        {language === 'mr' ? `${dir.items.length} अधिकृत नोंदी` : `${dir.items.length} Direct Entries`}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
