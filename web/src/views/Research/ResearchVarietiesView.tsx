'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Sprout,
  Search,
  Download,
  FileText,
  Award
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ResearchBreadcrumb } from './components/ResearchBreadcrumb';
import { ResearchHero } from './components/ResearchHero';
import { TableActionToolbar } from '@/components/TableActionToolbar';

interface ResearchVarietiesViewProps {
  pageData?: any;
}

export const ResearchVarietiesView: React.FC<ResearchVarietiesViewProps> = ({ pageData }) => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [highlightedVarietySr, setHighlightedVarietySr] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && ['all', 'cereals', 'pulses_oilseeds', 'cash_crops', 'horticulture', 'fodder'].includes(cat)) {
      setSelectedCategory(cat);
    }
    const hash = window.location.hash;
    if (hash.startsWith('#variety-')) {
      const sr = hash.replace('#variety-', '');
      setHighlightedVarietySr(sr);
      setTimeout(() => {
        const el = document.getElementById(`variety-${sr}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 180);
    }
  }, []);

  // All 14 crop variety categories synced with https://mpkv.ac.in/Research/ResearchTechVariety
  const varieties = [
    {
      sr: '1',
      titleEn: 'Sorghum',
      titleMr: 'ज्वारी',
      category: 'cereals',
      popularEn: 'Phule Vasudha, Phule Revati, Phule Suchitra, Phule Yashodha, Maldandi M-35-1',
      popularMr: 'फुले वसुधा, फुले रेवती, फुले सुचित्रा, फुले यशोदा, मालदांडी एम-३५-१',
      mrPdf: '/media/docs/20261202_125143_57a0c9502cc4628aec7727b8a7a78c44.pdf',
      enPdf: '/media/docs/20261202_125143_6271b1585e6366263f8173926eae57c3.pdf'
    },
    {
      sr: '2',
      titleEn: 'Wheat',
      titleMr: 'गहू',
      category: 'cereals',
      popularEn: 'Phule Samadhan, Trimbak, Godawari, Netravati, Panchavati',
      popularMr: 'फुले समाधान, त्र्यंबक, गोदावरी, नेत्रावती, पंचवटी',
      mrPdf: '/media/docs/04_-_Wheat._20250822023954.pdf',
      enPdf: '/media/docs/04_-_Wheat_20250822024052.pdf'
    },
    {
      sr: '3',
      titleEn: 'Maize',
      titleMr: 'मका',
      category: 'cereals',
      popularEn: 'Karveer, Rajarshi, Phule Maharshi',
      popularMr: 'करवीर, राजर्षी, फुले महर्षी',
      mrPdf: '/media/docs/05_-_Maka-Marathi_20230825111803.pdf',
      enPdf: '/media/docs/05_-_Maka_20230825111803.pdf'
    },
    {
      sr: '4',
      titleEn: 'Nutri Cereals',
      titleMr: 'इतर पोषक भरडधान्य',
      category: 'cereals',
      popularEn: 'Rajgira, Nachani (Phule Chaitanya, Phule Kasba), Varai',
      popularMr: 'राजगिरा, नाचणी (फुले चैतन्य, फुले कसबा), वरई',
      mrPdf: '/media/docs/06-_Rajgira_Nachani_Varai_20230825112237.pdf',
      enPdf: '/media/docs/06-_Rajgira_Nachani_Varai_20230223054556.pdf'
    },
    {
      sr: '5',
      titleEn: 'Pulses',
      titleMr: 'कडधान्ये',
      category: 'pulses_oilseeds',
      popularEn: 'Gram (Digvijay, Vijay, Vikram, Phule Vikrant), Pigeonpea (Vipula, Rajeshwari), Mung (Vaibhav)',
      popularMr: 'हरभरा (दिग्विजय, विजय, विक्रम, फुले विक्रांत), तूर (विपुला, राजेश्वरी), मूग (वैभव)',
      mrPdf: '/media/docs/07_-_Pulses._20241016022245.pdf',
      enPdf: '/media/docs/07_-_Pulses_20241016022245.pdf'
    },
    {
      sr: '6',
      titleEn: 'Oilseeds',
      titleMr: 'गळीतधान्ये',
      category: 'pulses_oilseeds',
      popularEn: 'Soybean (Phule Sangam, Phule Kimaya), Groundnut (JL-24 Phule Pragati, Phule Unnati), Safflower (Bhima)',
      popularMr: 'सोयाबीन (फुले संगम, फुले किमया), भुईमूग (जेएल-२४ फुले प्रगती, फुले उन्नती), करडई (भीमा)',
      mrPdf: '/media/docs/20261202_130100_47be44a06e65581b58c6fd61e9961ace.pdf',
      enPdf: '/media/docs/20261202_130100_33dba2028edadda2dfba2cd169a1b7dd.pdf'
    },
    {
      sr: '7',
      titleEn: 'Sugarcane',
      titleMr: 'ऊस',
      category: 'cash_crops',
      popularEn: 'CoM-0265 (Phule 265), Co-86032 (Nira), Phule 10001, CoM-88121',
      popularMr: 'कोएम-०२६५ (फुले २६५), को-८६०३२ (नीरा), फुले १०००१, कोएम-८८१२१',
      mrPdf: '/media/docs/09_-_Sugarcane._20241016022335.pdf',
      enPdf: '/media/docs/09_-_Sugarcane_20241016022335.pdf'
    },
    {
      sr: '8',
      titleEn: 'Cotton',
      titleMr: 'कापूस',
      category: 'cash_crops',
      popularEn: 'Phule Anmol, Phule Dhanwantari, Phule Yamuna, Phule Shwetambari',
      popularMr: 'फुले अनमोल, फुले धन्वंतरी, फुले यमुना, फुले श्वेतांबरी',
      mrPdf: '/media/docs/10-Cotton-Marathi_20230912061049.pdf',
      enPdf: '/media/docs/10-Cotton_20230912061049.pdf'
    },
    {
      sr: '9',
      titleEn: 'Fodder',
      titleMr: 'चारापिके',
      category: 'fodder',
      popularEn: 'Phule Jaywant, Phule Gunwant (Hybrid Napier), Lucerne (Anand-2), Marvel Grass',
      popularMr: 'फुले जयवंत, फुले गुणवंत (संकरित नेपिअर), लसूणघास (आनंद-२), मारवेल गवत',
      mrPdf: '/media/docs/Fodder.pdf',
      enPdf: '/media/docs/11-Fodder_20200108060101.pdf'
    },
    {
      sr: '10',
      titleEn: 'Vegetable',
      titleMr: 'भाजीपाला पिके',
      category: 'horticulture',
      popularEn: 'Onion (Phule Samarth, Baswant 780, N-53), Tomato (Phule Raja), Okra (Phule Utkarsha), Brinjal (Krishna)',
      popularMr: 'कांदा (फुले समर्थ, बसवंत ७८०, एन-५३), टोमॅटो (फुले राजा), भेंडी (फुले उत्कर्ष), वांगी (कृष्णा)',
      mrPdf: '/media/docs/20261202_152936_b48a476e2c4a2b695196e39b1b7bc098.pdf',
      enPdf: '/media/docs/20261202_152936_14dfd7705d1afc18b60c054b9173c554.pdf'
    },
    {
      sr: '11',
      titleEn: 'Turmeric & Betelvine',
      titleMr: 'हळद व पानवेल',
      category: 'horticulture',
      popularEn: 'Turmeric (Phule Swaroop - High Curcumin), Betelvine (Kapoori, Meetha Patta)',
      popularMr: 'हळद (फुले स्वरूप - उच्च कर्क्यूमिन), पानवेल (कपूरी, मिठा पत्ता)',
      mrPdf: '/media/docs/14-Masalavargiya-_Marathi_20230913125628.pdf',
      enPdf: '/media/docs/14-Masalavargiya_20230913125628.pdf'
    },
    {
      sr: '12',
      titleEn: 'Flower',
      titleMr: 'फुल पिके',
      category: 'fodder',
      popularEn: 'Aster (Phule Ganesh Pink, Phule Ganesh White), Tuberose (Phule Rajani), Gladiolus (Phule Prerna)',
      popularMr: 'ॲस्टर (फुले गणेश गुलाबी, फुले गणेश पांढरा), निशिगंध (फुले रजनी), ग्लॅडिओलस (फुले प्रेरणा)',
      mrPdf: '/media/docs/20261202_153017_82c40d04b9c45446faff37642c4a11d9.pdf',
      enPdf: '/media/docs/20261202_153017_201a62a2282e97d83e6f3934f3dd3843.pdf'
    },
    {
      sr: '13',
      titleEn: 'Fruit',
      titleMr: 'फळ पिके',
      category: 'horticulture',
      popularEn: 'Pomegranate (Bhagwa, Phule Super Bhagwa), Guava (Sardar L-49), Acid Lime (Sai Sarbati, Phule Sarbati)',
      popularMr: 'डाळिंब (भगवा, फुले सुपर भगवा), पेरू (सरदार एल-४९), कागदी लिंबू (साई सरबती, फुले सरबती)',
      mrPdf: '/media/docs/20261202_152958_e2e11fdea98974ba65903ccc9f84e344.pdf',
      enPdf: '/media/docs/20261202_152958_9ed8efadfb81f9808227134da136d1d4.pdf'
    },
    {
      sr: '14',
      titleEn: 'Pearlmillet, Rice',
      titleMr: 'बाजरी, भात',
      category: 'cereals',
      popularEn: 'Bajra (Shraddha, Saburi, Phule Aadishakti), Rice (Indrayani, Phule Samruddhi, Bhogavati)',
      popularMr: 'बाजरी (श्रद्धा, सबुरी, फुले आदिशक्ती), भात (इंद्रायणी, फुले समृद्धी, भोगावती)',
      mrPdf: '/media/docs/20261202_125212_9509b8cd3beb5729dd14b9a32044a676.pdf',
      enPdf: '/media/docs/20261202_125212_d79c0d9cbcfa67726c9734f28e021f00.pdf'
    }
  ];

  const filteredVarieties = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return varieties.filter((v) => {
      const matchSearch =
        v.titleEn.toLowerCase().includes(q) ||
        v.titleMr.toLowerCase().includes(q) ||
        v.popularEn.toLowerCase().includes(q) ||
        v.popularMr.toLowerCase().includes(q);

      if (selectedCategory === 'all') return matchSearch;
      return matchSearch && v.category === selectedCategory;
    });
  }, [varieties, searchQuery, selectedCategory]);

  return (
    <div className="w-full bg-[#fbf9f4] min-h-screen text-slate-800">
      <ResearchBreadcrumb currentPageTitle={{ en: 'Released Crop Varieties', mr: 'विकसित पीक वाण' }} />

      <ResearchHero
        theme="varieties"
        badge={{ en: '342+ Released Varieties Catalog', mr: '३४२+ अधिकृत विकसित पीक वाण' }}
        title={{
          en: 'Released Crop Varieties — Official Variety Bulletins',
          mr: 'विकसित पीक वाण — अधिकृत माहितीपत्रक व शिफारसीत वाण'
        }}
        subtitle={{
          en: 'Comprehensive repository of over 342 high-yielding, pest-tolerant crop varieties and hybrids released by MPKV Rahuri with verified Marathi and English bulletins.',
          mr: 'म.फु.कृ.वि. राहुरीने विकसित केलेल्या ३४२ हून अधिक सुधारित व संकरित पीक वाणांचे अधिकृत मराठी व इंग्रजी माहितीपत्रक.'
        }}
        quickChips={[
          { label: language === 'mr' ? '१४ मुख्य पीक वर्ग' : '14 Crop Categories', icon: Sprout },
          { label: language === 'mr' ? '३४२+ सुधारित वाण' : '342+ Released Varieties', icon: Award },
          { label: language === 'mr' ? 'मराठी व इंग्रजी पुस्तिका' : 'Marathi & English Bulletins', icon: Download }
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-6">

        {/* 1. Search & Category Filter Controls */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'mr' ? 'पिकाचे नाव किंवा वाण शोधा (उदा. फुले संगम, भगवा)...' : 'Search by crop or variety (e.g., CoM-265, Bhagwa)...'}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-1 text-[11px] font-bold w-full sm:w-auto">
              {[
                { id: 'all', label: language === 'mr' ? 'सर्व पिके' : 'All' },
                { id: 'cereals', label: language === 'mr' ? 'तृणधान्ये' : 'Cereals' },
                { id: 'pulses_oilseeds', label: language === 'mr' ? 'कडधान्य/गळीत' : 'Pulses & Oilseeds' },
                { id: 'cash_crops', label: language === 'mr' ? 'ऊस व कापूस' : 'Cash Crops' },
                { id: 'horticulture', label: language === 'mr' ? 'फळे व भाजीपाला' : 'Horticulture' },
                { id: 'fodder', label: language === 'mr' ? 'चारा व फुले' : 'Fodder & Flowers' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-900 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Official Crop Varieties List Table with Marathi & English PDF Links */}
        <div className="rounded-3xl bg-white border border-stone-200/90 shadow-xs overflow-hidden">
          <div className="px-4 sm:px-6 py-3.5 bg-emerald-50/80 border-b border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-emerald-950 font-bold text-base sm:text-lg font-serif leading-normal">
                {language === 'mr' ? 'विकसित पीक वाण व तंत्रज्ञान माहितीपत्रक (१४)' : 'Released Crop Varieties & Technology Bulletins (14)'}
              </h2>
              <span className="text-xs font-bold text-emerald-800 bg-white px-3 py-1 rounded-full border border-emerald-200 whitespace-nowrap leading-normal">
                {language === 'mr' ? `एकूण नोंदी: ${filteredVarieties.length}` : `${filteredVarieties.length} records`}
              </span>
            </div>
            <TableActionToolbar
              tableId="released-varieties-table"
              title={language === 'mr' ? 'विकसित पीक वाण व तंत्रज्ञान माहितीपत्रक' : 'Released Crop Varieties & Technology Bulletins'}
              compact
            />
          </div>

          <div className="overflow-x-auto">
            <table
              id="released-varieties-table"
              data-manual-toolbar="true"
              className="w-full text-left text-xs sm:text-sm border-collapse"
            >
              <thead>
                <tr className="border-b-2 border-stone-300 bg-stone-100/90 text-stone-900">
                  <th className="py-3.5 px-4 font-bold uppercase w-16 text-center">
                    {language === 'mr' ? 'अ.क्र.' : 'Sr. No.'}
                  </th>
                  <th className="py-3.5 px-4 font-bold uppercase">
                    {language === 'mr' ? 'पीक व प्रमुख वाण' : 'Title & Popular Released Varieties'}
                  </th>
                  <th className="py-3.5 px-4 font-bold uppercase text-center w-40">
                    {language === 'mr' ? 'मराठी' : 'Marathi'}
                  </th>
                  <th className="py-3.5 px-4 font-bold uppercase text-center w-40">
                    {language === 'mr' ? 'इंग्रजी' : 'English'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-medium text-stone-800">
                {filteredVarieties.length > 0 ? (
                  filteredVarieties.map((v) => (
                    <tr
                      key={v.sr}
                      id={`variety-${v.sr}`}
                      className={`scroll-mt-28 transition-colors ${
                        highlightedVarietySr === v.sr
                          ? 'bg-emerald-50/90 ring-2 ring-inset ring-emerald-500/40'
                          : 'hover:bg-emerald-50/40'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-bold text-stone-600 text-center whitespace-nowrap">
                        {v.sr}
                      </td>
                      <td className="py-3.5 px-4 space-y-1">
                        <div className="font-bold text-slate-900 font-serif text-sm sm:text-base">
                          {language === 'mr' ? v.titleMr : v.titleEn}
                        </div>
                        <p className="text-xs text-stone-600 font-medium">
                          {language === 'mr' ? v.popularMr : v.popularEn}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        {v.mrPdf && (
                          <a
                            href={v.mrPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs transition-all shadow-2xs"
                          >
                            <FileText className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span>{language === 'mr' ? 'मराठी PDF' : 'Marathi PDF'}</span>
                          </a>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        {v.enPdf && (
                          <a
                            href={v.enPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 border border-emerald-800 text-white font-bold text-xs transition-all shadow-2xs"
                          >
                            <FileText className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
                            <span>{language === 'mr' ? 'इंग्रजी PDF' : 'English PDF'}</span>
                          </a>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-stone-500 font-medium">
                      {language === 'mr'
                        ? 'शोध परिणामांशी जुळणारे पीक वाण आढळले नाही.'
                        : 'No crop varieties match your search filter.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
