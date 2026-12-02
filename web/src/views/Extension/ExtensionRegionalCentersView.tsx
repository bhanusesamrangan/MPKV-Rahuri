'use client';

import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Building2,
  Phone,
  Mail,
  TestTube2,
  Users
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ExtensionBreadcrumb } from './components/ExtensionBreadcrumb';
import { ExtensionHero } from './components/ExtensionHero';

interface ExtensionRegionalCentersViewProps {
  pageData?: any;
}

export const ExtensionRegionalCentersView: React.FC<ExtensionRegionalCentersViewProps> = () => {
  const { language } = useLanguage();

  const regionalCenters = [
    {
      id: 'rec-dhule',
      designationEn: 'Extension Agronomist, Regional Extension Centre, Government College of Agriculture, Dhule',
      designationMr: 'विस्तार कृषीविद्यावेत्ता, विभागीय विस्तार केंद्र, शासकीय कृषि महाविद्यालय, धुळे',
      campusEn: 'Government College of Agriculture, Dhule',
      campusMr: 'शासकीय कृषि महाविद्यालय, धुळे',
      jurisdictionEn: 'Dhule and Nandurbar Districts (Khandesh Hill & Tribal Belt)',
      jurisdictionMr: 'धुळे व नंदुरबार जिल्हे (खान्देश डोंगरी व आदिवासी पट्टा)',
      phone: '02562-230050',
      email: 'recdhule@gmail.com',
      image: '/media/images/extension/REC_photo.jpg'
    },
    {
      id: 'rec-pune',
      designationEn: 'Extension Agronomist, Regional Extension Centre, Government College of Agriculture, Pune',
      designationMr: 'विस्तार कृषीविद्यावेत्ता, विभागीय विस्तार केंद्र, शासकीय कृषि महाविद्यालय, पुणे',
      campusEn: 'Government College of Agriculture, Pune',
      campusMr: 'शासकीय कृषि महाविद्यालय, पुणे',
      jurisdictionEn: 'Pune District Plains, Western Ghats & Peri-Urban Agro Zone',
      jurisdictionMr: 'पुणे जिल्हा मैदानी भाग, सह्याद्री पट्टा व उपनगरीय शेती',
      phone: '9766253316',
      email: 'earrecpune@yahoo.co.in',
      image: '/media/images/extension/REC_photo.jpg'
    },
    {
      id: 'rec-kolhapur',
      designationEn: 'Extension Agronomist, Regional Extension Centre, Rajarshee Chhatrapati Shahu Maharaj Government College of Agriculture, Kolhapur',
      designationMr: 'विस्तार कृषीविद्यावेत्ता, विभागीय विस्तार केंद्र, राजर्षी छत्रपती शाहू महाराज शासकीय कृषि महाविद्यालय, कोल्हापूर',
      campusEn: 'Rajarshee Chhatrapati Shahu Maharaj Government College of Agriculture, Kolhapur',
      campusMr: 'राजर्षी छत्रपती शाहू महाराज शासकीय कृषि महाविद्यालय, कोल्हापूर',
      jurisdictionEn: 'Kolhapur and South Sangli Sub-Montane High Productivity Tract',
      jurisdictionMr: 'कोल्हापूर व दक्षिण सांगली उप-पर्वतीय पट्टा (ऊस व गूळ शेती)',
      phone: '0231-2605851',
      email: 'reckolhapur@gmail.com',
      image: '/media/images/extension/REC_photo.jpg'
    },
    {
      id: 'rec-rahuri',
      designationEn: 'Extension Agronomist, Regional Extension Centre, Central Campus, MPKV Rahuri',
      designationMr: 'विस्तार कृषीविद्यावेत्ता, विभागीय विस्तार केंद्र, मध्यवर्ती परिसर, म.फु.कृ.वि. राहुरी',
      campusEn: 'Central Campus MPKV Rahuri',
      campusMr: 'मध्यवर्ती परिसर, म.फु.कृ.वि. राहुरी',
      jurisdictionEn: 'Ahmednagar and North Western Maharashtra Command Area',
      jurisdictionMr: 'अहमदनगर जिल्हा व कालवा लाभक्षेत्र',
      phone: '02426-243230',
      email: 'recrahuri@gmail.com',
      image: '/media/images/extension/REC_photo.jpg'
    }
  ];

  return (
    <div className="w-full bg-[#fbfbfa] min-h-screen text-slate-800">
      <ExtensionBreadcrumb currentPageTitle={{ en: 'Regional Extension Centers (REC)', mr: 'विभागीय विस्तार केंद्रे' }} />

      <ExtensionHero
        theme="regional"
        badge={{ en: 'Zonal Extension Headquarters', mr: 'विभागीय कृषी विस्तार मुख्यालय' }}
        title={{
          en: 'Regional Extension Centers (4 RECs)',
          mr: 'विभागीय विस्तार केंद्रे (४ केंद्रे)'
        }}
        subtitle={{
          en: 'Operating four strategic regional centers at constituent colleges (Pune, Dhule, Kolhapur, and Rahuri).',
          mr: 'पुणे, धुळे, कोल्हापूर व राहुरी येथील कृषी महाविद्यालयांमध्ये कार्यरत ४ विभागीय केंद्रे.'
        }}
        quickChips={[
          { label: '४ विभागीय केंद्रे (4 RECs)', icon: Building2 },
          { label: language === 'mr' ? '४ विषय विशेषज्ञ (SMS)' : '4 Subject Specialists', icon: Users },
          { label: language === 'mr' ? 'माती व पाणी तपासणी' : 'Soil & Water Diagnostics', icon: TestTube2 }
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-12">

        {/* 1. Four Regional Extension Centers Cards */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>{language === 'mr' ? 'विभागीय केंद्रे' : 'Active Operational Centers'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
                {language === 'mr' ? 'विद्यापीठाची ४ विभागीय विस्तार केंद्रे (RECs)' : 'Four Regional Extension Centers (RECs) Directory'}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {regionalCenters.map((rec, idx) => (
              <div
                key={rec.id || idx}
                className="p-7 rounded-3xl bg-white border border-stone-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-emerald-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200">
                      REC #{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{language === 'mr' ? rec.campusMr : rec.campusEn}</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-bold font-serif text-slate-900 leading-snug">
                      {language === 'mr' ? rec.designationMr : rec.designationEn}
                    </h4>
                  </div>

                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 text-xs text-stone-700 space-y-1">
                    <span className="font-bold text-slate-900 block">
                      {language === 'mr' ? 'कार्यक्षेत्र:' : 'Jurisdiction Area:'}
                    </span>
                    <span>{language === 'mr' ? rec.jurisdictionMr : rec.jurisdictionEn}</span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between flex-wrap gap-2 text-xs">
                  <a
                    href={`tel:${rec.phone.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-1 font-bold text-blue-700 hover:underline bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"
                  >
                    <Phone className="w-3 h-3 text-blue-600" />
                    <span>{rec.phone}</span>
                  </a>

                  <a
                    href={`mailto:${rec.email}`}
                    className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200"
                  >
                    <Mail className="w-3 h-3 text-emerald-600" />
                    <span>{rec.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
