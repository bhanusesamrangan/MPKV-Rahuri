'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  FileText,
  Download,
  Printer,
  CheckCircle2,
  Clock,
  Languages,
  Award,
  School,
  ChevronRight,
  Eye,
  EyeOff,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { printElement } from '@/utils/printElement';
import { StudentBreadcrumb } from './components/StudentBreadcrumb';

interface EligibilityRow {
  srNo: { en: string; mr: string } | string;
  course: { en: string; mr: string } | string;
  duration: { en: string; mr: string } | string;
  eligibility: { en: string; mr: string } | string;
}

export const StudentDiplomaEligibilityView: React.FC<{ pageData: any }> = ({ pageData }) => {
  const { language } = useLanguage();
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const getTxt = (v: any) =>
    typeof v === 'string' ? v : language === 'mr' ? v?.mr || v?.en || '' : v?.en || '';

  const criteriaRows: EligibilityRow[] = pageData?.criteria || [
    {
      srNo: { en: '1', mr: '१' },
      course: {
        en: 'Diploma in Agricultural Technology (Marathi Medium)',
        mr: 'कृषि तंत्र पदविका (मराठी माध्यम)',
      },
      duration: { en: '2 Years', mr: '२ वर्ष' },
      eligibility: {
        en: 'Candidate must have passed the Secondary School Certificate Examination (Std. 10th or equivalent examination) of the Maharashtra State Board of Secondary and Higher Secondary Education.',
        mr: 'उमेदवार महाराष्ट्रातील माध्यमिक व उच्च माध्यमिक शालांत परिक्षा मंडळाची माध्यमिक शालांत परिक्षा (इयत्ता १० वी किंवा समकक्ष परिक्षा उत्तीर्ण)',
      },
    },
  ];

  const officialPdfHref: string =
    pageData?.officialPdf || '/media/docs/students/eligibility_diploma.pdf';

  return (
    <div className="w-full min-h-screen bg-[#f9f6f2] text-slate-800">
      <StudentBreadcrumb
        currentTitle={{
          en: 'Diploma Eligibility',
          mr: 'पदविका पात्रता',
        }}
      />

      {/* DEEP CRIMSON & ACADEMIC GOLD ELIGIBILITY HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4a0e16] via-[#7b1d26] to-[#992b33] text-white border-b-4 border-amber-400">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-300" />
              <span>
                {getTxt(pageData?.hero?.badge) ||
                  (language === 'mr'
                    ? 'विद्यार्थी दालन • प्रवेश पात्रता निकष'
                    : 'Students Corner • Admission Eligibility')}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-[1.35]">
              {getTxt(pageData?.hero?.title) ||
                (language === 'mr'
                  ? 'कृषि पदविका अभ्यासक्रम प्रवेश पात्रता'
                  : 'Agricultural Diploma Course Admission Eligibility')}
            </h1>
            <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed max-w-2xl">
              {getTxt(pageData?.hero?.subtitle)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={officialPdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>
                {language === 'mr' ? 'अधिकृत पात्रता PDF पहा' : 'Official Eligibility PDF'}
              </span>
            </a>
            <button
              type="button"
              onClick={() =>
                printElement(
                  'diploma-eligibility-printable',
                  language === 'mr'
                    ? 'कृषि पदविका अभ्यासक्रम प्रवेश पात्रता'
                    : 'Agricultural Diploma Course Admission Eligibility'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm transition-colors cursor-pointer no-print"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'mr' ? 'प्रिंट' : 'Print'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-12 space-y-10">
        {/* QUICK KEY HIGHLIGHTS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-rose-50 text-rose-800 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'पात्रता परीक्षा' : 'Qualifying Examination'}
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">
                {language === 'mr'
                  ? 'इयत्ता १० वी (SSC) किंवा समकक्ष उत्तीर्ण'
                  : 'Std. 10th (SSC) or Equivalent Passed'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-800 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'अभ्यासक्रम कालावधी' : 'Course Duration'}
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">
                {language === 'mr' ? '२ वर्ष (कृषि तंत्र पदविका)' : '2 Years (Agril. Tech Diploma)'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                {language === 'mr' ? 'शिक्षणाचे माध्यम' : 'Medium of Instruction'}
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">
                {language === 'mr' ? 'मराठी माध्यम (महाराष्ट्र राज्य मंडळ)' : 'Marathi Medium (MSBSHSE)'}
              </p>
            </div>
          </div>
        </div>

        {/* OFFICIAL ELIGIBILITY TABLE MIRRORING EligibilityDiploma.pdf */}
        <div
          id="diploma-eligibility-printable"
          className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xs space-y-6"
        >
          <div className="text-center space-y-2 pb-4 border-b border-stone-100">
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
              {language === 'mr'
                ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी — अधिकृत पात्रता विवरण'
                : 'Mahatma Phule Krishi Vidyapeeth, Rahuri — Official Notification'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#b91c1c]">
              {language === 'mr'
                ? 'कृषि पदविका अभ्यासक्रम प्रवेश पात्रता'
                : 'Agricultural Diploma Course Admission Eligibility'}
            </h2>
            {language === 'en' && (
              <p className="text-sm font-semibold text-stone-600">
                कृषि पदविका अभ्यासक्रम प्रवेश पात्रता
              </p>
            )}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-300">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="bg-stone-100 text-stone-900 font-bold border-b border-stone-300">
                  <th className="py-4 px-5 w-24 text-center border-r border-stone-200">
                    {language === 'mr' ? 'अ.क्र.' : 'Sr. No.'}
                  </th>
                  <th className="py-4 px-5 w-64 border-r border-stone-200">
                    {language === 'mr' ? 'अभ्यासक्रम' : 'Course Name'}
                  </th>
                  <th className="py-4 px-5 w-36 text-center border-r border-stone-200">
                    {language === 'mr' ? 'कालावधी' : 'Duration'}
                  </th>
                  <th className="py-4 px-5">
                    {language === 'mr' ? 'पात्रता' : 'Eligibility Criteria'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                {criteriaRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#fdfaf7] transition-colors align-top">
                    <td className="py-5 px-5 text-center font-bold text-stone-700 border-r border-stone-200">
                      {getTxt(row.srNo)}
                    </td>
                    <td className="py-5 px-5 font-bold text-slate-900 border-r border-stone-200 leading-relaxed">
                      {getTxt(row.course)}
                    </td>
                    <td className="py-5 px-5 text-center font-bold text-[#7b1d26] border-r border-stone-200 whitespace-nowrap">
                      {getTxt(row.duration)}
                    </td>
                    <td className="py-5 px-5 text-slate-800 leading-relaxed">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <p className="font-medium">{getTxt(row.eligibility)}</p>
                          {language === 'en' && typeof row.eligibility === 'object' && row.eligibility.mr && (
                            <p className="text-xs text-stone-500">{row.eligibility.mr}</p>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 no-print">
            <button
              type="button"
              onClick={() => setShowPdfPreview((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs sm:text-sm border border-stone-200 transition-colors cursor-pointer"
            >
              {showPdfPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>
                {showPdfPreview
                  ? language === 'mr'
                    ? 'अधिकृत PDF प्रिव्ह्यू लपवा'
                    : 'Hide Embedded PDF Document'
                  : language === 'mr'
                  ? 'अधिकृत PDF दस्तऐवज येथे पहा'
                  : 'Preview Official Eligibility PDF'}
              </span>
            </button>

            <a
              href={officialPdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7b1d26] hover:underline"
            >
              <FileText className="w-4 h-4" />
              <span>
                {language === 'mr'
                  ? 'मूळ EligibilityDiploma.pdf नवीन टॅबमध्ये उघडा'
                  : 'Open Original EligibilityDiploma.pdf in New Tab'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {showPdfPreview && (
            <div className="rounded-2xl overflow-hidden border border-stone-300 bg-stone-50 no-print">
              <iframe
                src={officialPdfHref}
                title="Agricultural Diploma Course Admission Eligibility PDF"
                className="w-full h-[580px]"
              />
            </div>
          )}
        </div>

        {/* RELATED STUDENT & DIPLOMA LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 no-print">
          <Link
            href="/education/agricultural-technical-schools"
            className="bg-white hover:border-[#7b1d26] rounded-2xl border border-stone-200 p-6 shadow-xs transition-all flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <School className="w-4 h-4" />
                <span>{language === 'mr' ? 'संस्था यादी' : 'Institutions Directory'}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {language === 'mr'
                  ? 'कृषि तंत्र विद्यालये यादी'
                  : 'Agricultural Technical Schools'}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#7b1d26] shrink-0" />
          </Link>

          <Link
            href="/education/diploma"
            className="bg-white hover:border-[#7b1d26] rounded-2xl border border-stone-200 p-6 shadow-xs transition-all flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                <FileText className="w-4 h-4" />
                <span>{language === 'mr' ? 'अभ्यासक्रम' : 'Courses & Syllabi'}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {language === 'mr'
                  ? 'पदविका अभ्यासक्रम व रचना'
                  : 'Diploma Courses & Curricula'}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#7b1d26] shrink-0" />
          </Link>

          <Link
            href="/students/admission"
            className="bg-white hover:border-[#7b1d26] rounded-2xl border border-stone-200 p-6 shadow-xs transition-all flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-800">
                <GraduationCap className="w-4 h-4" />
                <span>{language === 'mr' ? 'प्रवेश प्रक्रिया' : 'Students Corner'}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {language === 'mr'
                  ? 'विद्यापीठ प्रवेश प्रक्रिया व वेळापत्रक'
                  : 'Admission Procedure & Rules'}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#7b1d26] shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
};
