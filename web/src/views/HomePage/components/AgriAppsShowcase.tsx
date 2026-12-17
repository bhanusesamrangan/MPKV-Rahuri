'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Smartphone,
  ExternalLink,
  Star,
  Download,
  ShieldCheck,
} from 'lucide-react';

const PlayStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.59 1.59 0 0 1-.61-.926V2.74c0-.36.143-.702.61-.926zm11.31 11.312l2.25 2.25-10.45 6.036 8.2-8.286zm0-2.252l-8.2-8.286 10.45 6.036-2.25 2.25zm1.592 1.126l2.844-1.642a1.442 1.442 0 0 0 0-2.496l-2.844-1.642-1.782 1.782 1.782 1.782z" />
  </svg>
);

interface AgriAppItem {
  id: string;
  name: string;
  marathiName: string;
  developer: string;
  storeCategory: { en: string; mr: string };
  category: { en: string; mr: string };
  desc: { en: string; mr: string };
  rating: string | null;
  reviews: string | null;
  downloads: string;
  ageRating: string;
  accentBg: string;
  badgeClasses: string;
  image: string;
  link: string;
}

export const AgriAppsShowcase: React.FC = () => {
  const { language } = useLanguage();

  const apps: AgriAppItem[] = [
    {
      id: 'smart-pdm',
      name: 'Phule SmartPDM',
      marathiName: 'फुले स्मार्ट पीडीएम',
      developer: 'CAAST -CSAWM',
      storeCategory: { en: 'Education', mr: 'शिक्षण' },
      category: { en: 'Pest & Disease Advisory', mr: 'कीड व रोग नियंत्रण' },
      desc: {
        en: 'AI-assisted diagnosis and integrated management of crop pests and diseases for farmers.',
        mr: 'पिकांवरील कीड-रोगांचे एआय द्वारे त्वरित अचूक निदान व एकात्मिक उपाययोजना.',
      },
      rating: '4.7',
      reviews: '18',
      downloads: '5K+',
      ageRating: '3+',
      accentBg: 'from-emerald-50 to-teal-50/40',
      badgeClasses: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      image: '/media/images/pdm.jpg',
      link: 'https://play.google.com/store/apps/details?id=com.mpkv.ppdm&hl=en_IN',
    },
    {
      id: 'phule-dairy',
      name: 'Phule Dairy',
      marathiName: 'फुले डेअरी',
      developer: 'CAAST -CSAWM',
      storeCategory: { en: 'Productivity', mr: 'उत्पादकता' },
      category: { en: 'Dairy Herd Management', mr: 'दुग्ध व्यवसाय व गोपालन' },
      desc: {
        en: 'Smart tracking for dairy animal nutrition, elite breeding records, and daily milk yields.',
        mr: 'दुग्ध व्यवसाय, जनावरांचे शास्त्रीय पोषण, पैदास नोंदी व दूध उत्पादन व्यवस्थापन.',
      },
      rating: '4.2',
      reviews: '10',
      downloads: '1K+',
      ageRating: '3+',
      accentBg: 'from-amber-50 to-orange-50/40',
      badgeClasses: 'bg-amber-50 text-amber-900 border-amber-200',
      image: '/media/images/PhuleDairy.jpg',
      link: 'https://play.google.com/store/apps/details?id=com.dairy.phule_farmer&hl=en_IN',
    },
    {
      id: 'phule-jal',
      name: 'PhuleJal',
      marathiName: 'फुले जल',
      developer: 'MPKV IWRAS (RKVY Project)',
      storeCategory: { en: 'Education', mr: 'शिक्षण' },
      category: { en: 'Water Budgeting & Audit', mr: 'जलसंधारण व पाणी बजेट' },
      desc: {
        en: 'Scientific water budgeting, farm pond storage capacity, and crop demand calculations.',
        mr: 'शेततळी, विहिरी व कालवा पाण्याचे अचूक शास्त्रीय हिशोब आणि पीकनिहाय नियोजन.',
      },
      rating: '4.3',
      reviews: '55',
      downloads: '5K+',
      ageRating: '3+',
      accentBg: 'from-cyan-50 to-sky-50/40',
      badgeClasses: 'bg-cyan-50 text-cyan-900 border-cyan-200',
      image: '/media/images/pjapp.png',
      link: 'https://play.google.com/store/apps/details?id=net.parthinfotech.phulejal',
    },
    {
      id: 'irrigation-scheduler',
      name: 'Irrigation Scheduler (PIS)',
      marathiName: 'जलसिंचन वेळापत्रक (PIS)',
      developer: 'MPKV IWRAS (RKVY Project)',
      storeCategory: { en: 'Education', mr: 'शिक्षण' },
      category: { en: 'Automated Irrigation', mr: 'स्वयंचलित सूक्ष्म सिंचन' },
      desc: {
        en: 'Automated drip irrigation scheduling based on real-time soil moisture & weather data.',
        mr: 'मृदा ओलावा, तापमान व बाष्पीभवनावर आधारित ठिबक व तुषार सिंचन वेळापत्रक.',
      },
      rating: '4.4',
      reviews: '38',
      downloads: '10K+',
      ageRating: '3+',
      accentBg: 'from-blue-50 to-indigo-50/40',
      badgeClasses: 'bg-blue-50 text-blue-900 border-blue-200',
      image: '/media/images/pisapp.png',
      link: 'https://play.google.com/store/apps/details?id=net.parthinfotech.modified_pis&hl=en',
    },
    {
      id: 'spatial-iwr',
      name: 'Spatial IWR',
      marathiName: 'स्पेशिअल आयडब्ल्यूआर',
      developer: 'CAAST -CSAWM',
      storeCategory: { en: 'Education', mr: 'शिक्षण' },
      category: { en: 'Satellite Water GIS', mr: 'उपग्रह व भू-स्थानिक जल' },
      desc: {
        en: 'Satellite remote sensing & GIS mapping for watershed management and water resources.',
        mr: 'उपग्रह प्रणाली व जीआयएस मॅपिंगद्वारे प्रादेशिक जलस्रोत मॉडेलिंग व विश्लेषण.',
      },
      rating: null,
      reviews: null,
      downloads: '10+',
      ageRating: '3+',
      accentBg: 'from-purple-50 to-violet-50/40',
      badgeClasses: 'bg-purple-50 text-purple-900 border-purple-200',
      image: '/media/images/iwr.webp',
      link: 'https://play.google.com/store/apps/details?id=com.caast.spatialiwr&hl=en_IN',
    },
    {
      id: 'phule-sugarcane',
      name: 'Phule Sugarcane',
      marathiName: 'फुले ऊस सल्ला',
      developer: 'CAAST -CSAWM',
      storeCategory: { en: 'Education', mr: 'शिक्षण' },
      category: { en: 'Sugarcane Advisory', mr: 'ऊस पीक व्यवस्थापन' },
      desc: {
        en: 'End-to-end guidance for high-tonnage sugarcane cultivation, nutrition, and ratoon care.',
        mr: 'जास्तीत जास्त एकरी ऊस उत्पादकतेसाठी खत, पाणी, बेणे प्रक्रिया व तण नियंत्रण.',
      },
      rating: null,
      reviews: null,
      downloads: '100+',
      ageRating: '3+',
      accentBg: 'from-rose-50 to-pink-50/40',
      badgeClasses: 'bg-rose-50 text-rose-900 border-rose-200',
      image: '/media/images/sugarcan.webp',
      link: 'https://play.google.com/store/apps/details?id=com.mpkvcaast.phulesugarcane1&hl=en_IN',
    },
  ];

  return (
    <section className="w-full py-12 sm:py-14 bg-[#edf3ed] border-t border-stone-300 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[300px] bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] space-y-7 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-stone-300">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 via-amber-100 to-cyan-100 border border-emerald-300/90 text-emerald-950 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2 shadow-2xs">
              <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
              <span>{language === 'mr' ? 'प्रगत डिजिटल शेती' : 'Advance Digital Agriculture'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="text-emerald-900 font-bold">
                {language === 'mr' ? 'अँड्रॉइड प्ले स्टोअर अ‍ॅप्स' : 'Android Play Store Showcase'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-[28px] font-bold text-slate-900 tracking-tight">
              {language === 'mr' ? 'विद्यापीठ वेब व मोबाइल अ‍ॅप्लिकेशन्स' : 'University Web & Mobile Applications'}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-[14.5px] mt-1 max-w-3xl">
              {language === 'mr'
                ? 'मफुकृवि राहुरी शास्त्रज्ञ विकसित शेतकरी व संशोधकांसाठी अत्याधुनिक निर्णय साहाय्य प्रणाली — गुगल प्ले स्टोअरवर मोफत उपलब्ध.'
                : 'Proprietary smart agriculture decision support apps developed by MPKV scientists — free to install on Android via Google Play Store.'}
            </p>
          </div>

          <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-stone-300 shadow-2xs">
            <PlayStoreIcon className="w-4 h-4 text-[#01875f]" />
            <span className="text-xs font-bold text-slate-900">
              {language === 'mr' ? '६ अँड्रॉइड अ‍ॅप्स • मोफत डाउनलोड' : '6 Android Apps • Free on Google Play'}
            </span>
          </div>
        </div>

        {/* Play Store App Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {apps.map((app) => (
            <div
              key={app.id}
              className="group rounded-[24px] bg-white border border-stone-200/95 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Play Store Top Header Strip */}
                <div className={`px-5 pt-5 pb-4 bg-gradient-to-br ${app.accentBg} border-b border-stone-100`}>
                  <div className="flex items-start gap-4">
                    {/* Squircle App Icon */}
                    <div className="w-[68px] h-[68px] rounded-[18px] bg-white border border-stone-200/90 shadow-md p-1.5 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={app.image}
                        alt={app.name}
                        className="w-full h-full object-contain rounded-xl"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    {/* App Name, Verified Developer & Store Category */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug truncate">
                          {language === 'mr' ? app.marathiName : app.name}
                        </h3>
                        <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-md bg-[#e6f4ea] text-[#01875f] text-[10px] font-bold uppercase tracking-wide">
                          {language === 'mr' ? 'मोफत' : 'Free'}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[#01875f] flex items-center gap-1 truncate">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{app.developer}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${app.badgeClasses}`}>
                          {language === 'mr' ? app.category.mr : app.category.en}
                        </span>
                        <span className="text-[10px] font-medium text-stone-500">
                          • {language === 'mr' ? app.storeCategory.mr : app.storeCategory.en}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Play Store 3-Column Telemetry Strip (Rating | Downloads | Age Rating) */}
                <div className="grid grid-cols-3 divide-x divide-stone-200 border-b border-stone-100 py-3 px-2 bg-stone-50/50 text-center">
                  <div className="px-2">
                    {app.rating ? (
                      <>
                        <div className="text-xs sm:text-[13px] font-extrabold text-slate-900 inline-flex items-center justify-center gap-1">
                          <span>{app.rating}</span>
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        </div>
                        <div className="text-[10px] text-stone-500 font-medium mt-0.5">
                          {app.reviews} {language === 'mr' ? 'पुनरावलोकने' : 'reviews'}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-xs font-extrabold text-[#01875f]">
                          {language === 'mr' ? 'अधिकृत' : 'Verified'}
                        </div>
                        <div className="text-[10px] text-stone-500 font-medium mt-0.5">
                          {language === 'mr' ? 'विद्यापीठ अ‍ॅप' : 'Official Release'}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="px-2">
                    <div className="text-xs sm:text-[13px] font-extrabold text-slate-900 inline-flex items-center justify-center gap-1">
                      <Download className="w-3 h-3 text-slate-600" />
                      <span>{app.downloads}</span>
                    </div>
                    <div className="text-[10px] text-stone-500 font-medium mt-0.5">
                      {language === 'mr' ? 'डाउनलोड्स' : 'Downloads'}
                    </div>
                  </div>

                  <div className="px-2 flex flex-col items-center justify-center">
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 border border-slate-700 rounded text-[10px] font-extrabold text-slate-800 leading-none">
                      {app.ageRating}
                    </span>
                    <div className="text-[10px] text-stone-500 font-medium mt-1">
                      {language === 'mr' ? 'रेटिंग: ३+' : `Rated for ${app.ageRating}`}
                    </div>
                  </div>
                </div>

                {/* About This App Description */}
                <div className="px-5 pt-4 pb-3 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    {language === 'mr' ? 'अ‍ॅप विषयी माहिती' : 'About this app'}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                    {language === 'mr' ? app.desc.mr : app.desc.en}
                  </p>
                </div>
              </div>

              {/* Authentic Google Play Pill Install Button */}
              <div className="px-5 pb-5 pt-2">
                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-[#01875f] hover:bg-[#016d4c] text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs flex items-center justify-center gap-2"
                >
                  <PlayStoreIcon className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'गुगल प्ले वरून इन्स्टॉल करा' : 'Install on Google Play'}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View More on Google Play Banner */}
        <div className="pt-2 flex justify-center">
          <a
            href="https://play.google.com/store/apps/developer?id=CAAST+-CSAWM&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#01875f] hover:bg-[#016d4c] text-white font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg hover:scale-[1.02]"
          >
            <PlayStoreIcon className="w-4 h-4 fill-white" />
            <span>{language === 'mr' ? 'सर्व अ‍ॅप्लिकेशन्स गुगल प्ले स्टोअरवर पहा' : 'View All Apps on Google Play Store (CAAST-CSAWM)'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
