'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Award,
  FileText,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Printer,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { printElement } from '@/utils/printElement';
import { EducationBreadcrumb } from './components/EducationBreadcrumb';
import { EducationHero } from './components/EducationHero';

interface AcademicRegulationsViewProps {
  pageData: any;
}

export const AcademicRegulationsView: React.FC<AcademicRegulationsViewProps> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const [diplomaOpen, setDiplomaOpen] = useState<boolean>(true);

  const breadcrumbItems = pageData?.breadcrumb || [
    { title: { en: 'Education', mr: 'शिक्षण' }, href: '/education/at-a-glance' },
    { title: { en: 'Overview & Profile', mr: 'संस्थेची माहिती व रूपरेषा' }, href: '/education/at-a-glance' },
    { title: { en: 'Academic Regulations', mr: 'शैक्षणिक नियमावली' } }
  ];

  const heroTitle = {
    en: 'Academic Rules & Regulations',
    mr: 'शैक्षणिक नियम व नियमावली'
  };
  const heroSubtitle = {
    en: 'Official regulation documents published by MPKV Rahuri for Postgraduate (Master’s & Doctoral), Undergraduate (Bachelor’s), and Diploma programmes.',
    mr: 'महात्मा फुले कृषि विद्यापीठ, राहुरीचे पदव्युत्तर व आचार्य, पदवी आणि पदविका अभ्यासक्रमांचे अधिकृत शैक्षणिक नियम व नियमावली दस्तऐवज.'
  };
  const heroBadge = {
    en: 'Official MPKV Academic Rules & Regulations',
    mr: 'अधिकृत विद्यापीठ शैक्षणिक नियमावली'
  };

  const singleDocuments = [
    {
      id: 'masters-doctoral',
      title: {
        en: "Master's & Doctoral (Postgraduate)",
        mr: 'पदव्युत्तर व आचार्य (Postgraduate)'
      },
      level: {
        en: 'Postgraduate & Ph.D. Programmes',
        mr: 'पदव्युत्तर व आचार्य पदवी अभ्यासक्रम'
      },
      href: '/media/docs/regulations/masters_and_doctoral.pdf',
      fileSize: '1.74 MB',
      icon: Award,
      accent: 'border-emerald-200 hover:border-emerald-400',
      iconWrap: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      btnClass: 'bg-emerald-800 hover:bg-emerald-900 text-white'
    },
    {
      id: 'bachelors',
      title: {
        en: "Bachelor's (Undergraduate)",
        mr: 'पदवी अभ्यासक्रम (Undergraduate)'
      },
      level: {
        en: 'Undergraduate Degree Programmes',
        mr: 'चार वर्षीय पदवी अभ्यासक्रम'
      },
      href: '/media/docs/regulations/bachelors.pdf',
      fileSize: '1.54 MB',
      icon: GraduationCap,
      accent: 'border-amber-200 hover:border-amber-400',
      iconWrap: 'bg-amber-50 text-amber-800 border-amber-200',
      btnClass: 'bg-amber-700 hover:bg-amber-800 text-white'
    }
  ];

  const diplomaDocuments = [
    {
      id: 'diploma-2yr-mr',
      title: {
        en: 'Diploma (2 Year Marathi)',
        mr: 'पदविका (२ वर्षे मराठी माध्यम)'
      },
      href: '/media/docs/regulations/diploma_2year_marathi.pdf',
      fileSize: '1.00 MB'
    },
    {
      id: 'diploma-3yr-en',
      title: {
        en: 'Diploma (3 Year English)',
        mr: 'कृषि तंत्रनिकेतन पदविका (३ वर्षे इंग्रजी माध्यम)'
      },
      href: '/media/docs/regulations/diploma_3year_english.pdf',
      fileSize: '1.88 MB'
    }
  ];

  return (
    <article className="min-h-screen bg-[#faf9f6] text-stone-800">
      <EducationBreadcrumb items={breadcrumbItems} />
      <EducationHero
        title={heroTitle}
        subtitle={heroSubtitle}
        badge={heroBadge}
        theme="regulations"
        quickChips={[
          { label: language === 'mr' ? 'पदव्युत्तर व आचार्य (PG)' : "Master's & Doctoral (Postgraduate)" },
          { label: language === 'mr' ? 'पदवी अभ्यासक्रम (UG)' : "Bachelor's (Undergraduate)" },
          { label: language === 'mr' ? 'पदविका (२ वर्षे मराठी / ३ वर्षे इंग्रजी)' : 'Diploma (2 Yr Marathi & 3 Yr English)' }
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-10">
        <section aria-labelledby="regulations-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 tracking-wider uppercase mb-1">
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>{language === 'mr' ? 'अधिकृत नियमावली दस्तऐवज' : 'Official Regulation Documents'}</span>
              </div>
              <h2 id="regulations-heading" className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                {language === 'mr' ? 'शैक्षणिक नियम व नियमावली' : 'Academic Rules & Regulations'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                printElement(
                  'academic-regulations-printable',
                  language === 'mr' ? 'मफुकृवि शैक्षणिक नियम व नियमावली' : 'MPKV Academic Rules & Regulations'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 font-semibold text-xs border border-stone-200 transition-colors shadow-2xs cursor-pointer shrink-0 self-start sm:self-auto no-print"
              title={language === 'mr' ? 'नियमावली प्रिंट करा' : 'Print Regulations'}
            >
              <Printer className="w-3.5 h-3.5 text-stone-600" />
              <span>{language === 'mr' ? 'प्रिंट' : 'Print'}</span>
            </button>
          </div>

          <div id="academic-regulations-printable" className="space-y-5">
            {/* Master's & Doctoral + Bachelor's Regulation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {singleDocuments.map((doc) => {
                const Icon = doc.icon;
                return (
                  <div
                    key={doc.id}
                    className={`bg-white rounded-2xl border ${doc.accent} p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl border shrink-0 ${doc.iconWrap}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                          {getBilingual(doc.level)}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                          {getBilingual(doc.title)}
                        </h3>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-stone-500">
                        PDF • {doc.fileSize}
                      </span>
                      <a
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors shadow-2xs ${doc.btnClass}`}
                      >
                        <Download className="w-4 h-4" />
                        <span>{language === 'mr' ? 'PDF पहा / डाउनलोड' : 'Open PDF'}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Diploma Section (Expandable matching official portal) */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
              <button
                type="button"
                onClick={() => setDiplomaOpen((prev) => !prev)}
                aria-expanded={diplomaOpen}
                className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-stone-50/70 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                      {language === 'mr' ? 'पदविका अभ्यासक्रम नियमावली (२ दस्तऐवज)' : 'Diploma Programmes (2 Documents)'}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                      {language === 'mr' ? 'पदविका (Diploma)' : 'Diploma'}
                    </h3>
                  </div>
                </div>
                <span className="p-2 rounded-lg bg-stone-100 text-stone-600">
                  {diplomaOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {diplomaOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {diplomaDocuments.map((sub) => (
                    <a
                      key={sub.id}
                      href={sub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-4 rounded-xl bg-stone-50 hover:bg-teal-50/60 border border-stone-200 hover:border-teal-300 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-teal-700 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-stone-900 group-hover:text-teal-900 transition-colors">
                            {getBilingual(sub.title)}
                          </div>
                          <div className="text-xs text-stone-500 font-medium">
                            PDF • {sub.fileSize}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-800 group-hover:bg-teal-900 text-white text-xs font-bold shrink-0 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                        <span>{language === 'mr' ? 'PDF' : 'Open'}</span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
