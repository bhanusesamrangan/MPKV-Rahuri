'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Building,
  ChevronRight,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { printElement } from '@/utils/printElement';
import { ResearchBreadcrumb } from './components/ResearchBreadcrumb';
import { ResearchHero } from './components/ResearchHero';
import {
  DIRECTOR_OF_RESEARCH,
  DOR_FACULTY_PROFILES,
  DirectorateOfficer,
} from '@/data/researchDirectorateData';

interface ResearchDirectorateViewProps {
  pageData?: any;
}

export const ResearchDirectorateView: React.FC<ResearchDirectorateViewProps> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const isMr = language === 'mr';

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'director' | 'editorial'>('all');

  const director = pageData?.director || DIRECTOR_OF_RESEARCH;
  const facultyMembers: DirectorateOfficer[] =
    Array.isArray(pageData?.faculty) && pageData.faculty.length > 0
      ? pageData.faculty
      : DOR_FACULTY_PROFILES;

  const filteredFaculty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return facultyMembers.filter((member) => {
      const matchesGroup = roleFilter === 'all' || member.roleGroup === roleFilter;
      if (!matchesGroup) return false;
      if (!q) return true;

      const haystack = [
        member.name.en,
        member.name.mr,
        member.designation.en,
        member.designation.mr,
        member.mobile,
        ...member.emails,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [facultyMembers, roleFilter, searchQuery]);

  return (
    <div className="w-full bg-[#fbf9f4] min-h-screen text-slate-800">
      <ResearchBreadcrumb
        currentPageTitle={{ en: 'Directorate', mr: 'संशोधन संचालनालय' }}
      />

      <ResearchHero
        theme="profile"
        badge={
          pageData?.hero?.badge || {
            en: 'Directorate of Research · MPKV Rahuri',
            mr: 'संशोधन संचालनालय · मफुकृवि राहुरी',
          }
        }
        title={
          pageData?.hero?.title || {
            en: 'Directorate of Research — Officers & Faculty',
            mr: 'संशोधन संचालनालय — अधिकारी व तज्ज्ञ वृंद',
          }
        }
        subtitle={
          pageData?.hero?.subtitle || {
            en: 'Official directory of Associate Directors, Deputy Directors of Research, and Research Editor coordinating university research stations, AICRPs, and publications at MPKV, Rahuri.',
            mr: 'महात्मा फुले कृषि विद्यापीठ, राहुरी येथील संशोधन केंद्रे, प्रकल्प आणि प्रकाशनांचे समन्वयन करणारे सहयोगी संचालक, उप संशोधन संचालक व संशोधन संपादक यांचा अधिकृत संपर्क कक्ष.',
          }
        }
        quickChips={[
          { label: isMr ? 'संचालक संशोधन कार्यालय' : 'Director of Research Office', icon: Building },
          {
            label: isMr
              ? `${facultyMembers.length} संचालनालय अधिकारी`
              : `${facultyMembers.length} Directorate Officers`,
            icon: Users,
          },
          { label: isMr ? '२७ संशोधन केंद्रे समन्वय' : '27 Research Stations Network', icon: ShieldCheck },
          { label: isMr ? 'अहिल्यानगर, राहुरी' : 'Rahuri Central Campus', icon: MapPin },
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-10">
        {/* Executive Head Banner: I/c Director of Research */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-md bg-stone-100 shrink-0">
              <img
                src={director.photo}
                alt={getBilingual(director.name)}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="text-center sm:text-left space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>{getBilingual(director.designation)}</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif">
                {getBilingual(director.name)}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 flex items-start justify-center sm:justify-start gap-1.5 max-w-2xl">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{getBilingual(director.address)}</span>
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs font-semibold">
                <a
                  href={`tel:${director.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-emerald-50 text-stone-800 border border-stone-200 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{director.phone}</span>
                </a>
                {director.emails?.map((email: string) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{email}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <Link
              href="/research/profile"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <span>{isMr ? 'संस्थात्मक संरचना पहा' : 'Organizational Profile'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/research/at-a-glance"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-stone-50 text-emerald-900 border border-stone-300 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{isMr ? 'दृष्टीक्षेपात संशोधन' : 'Research at a Glance'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Controls: Filter + Search + Print */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all' as const, label: { en: 'All Officers', mr: 'सर्व अधिकारी' }, count: facultyMembers.length },
                {
                  id: 'director' as const,
                  label: { en: 'Associate & Deputy Directors', mr: 'सहयोगी व उप संशोधन संचालक' },
                  count: facultyMembers.filter((m) => m.roleGroup === 'director').length,
                },
                {
                  id: 'editorial' as const,
                  label: { en: 'Research Editorial', mr: 'संशोधन संपादन' },
                  count: facultyMembers.filter((m) => m.roleGroup === 'editorial').length,
                },
              ].map((tab) => {
                const isActive = roleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRoleFilter(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                    }`}
                  >
                    <span>{getBilingual(tab.label)}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-stone-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isMr ? 'नाव, पद किंवा मोबाईल शोधा...' : 'Search officer, designation or mobile...'}
                  aria-label={isMr ? 'अधिकारी शोधा' : 'Search Directorate officers'}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-300 bg-stone-50 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  printElement(
                    'directorate-faculty-printable',
                    isMr
                      ? 'संशोधन संचालनालय अधिकारी यादी'
                      : 'Directorate of Research — Officers & Faculty'
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 font-semibold text-xs border border-stone-200 transition-colors cursor-pointer shrink-0 no-print"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isMr ? 'प्रिंट' : 'Print'}</span>
              </button>
            </div>
          </div>

          {/* Printable Officers Cards + Directory */}
          <div id="directorate-faculty-printable" className="space-y-8">
            {filteredFaculty.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
                <Users className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                <p className="text-sm font-semibold text-stone-700">
                  {isMr ? 'शोधाशी जुळणारे अधिकारी सापडले नाहीत.' : 'No Directorate officers matched your search.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredFaculty.map((member, idx) => (
                  <article
                    key={member.id}
                    className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-emerald-400 transition-all flex flex-col sm:flex-row gap-5 items-center sm:items-start"
                  >
                    <div className="relative shrink-0">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-emerald-200 shadow-md bg-stone-100">
                        <img
                          src={member.photo}
                          alt={getBilingual(member.name)}
                          className="w-full h-full object-cover object-top"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-emerald-800 text-white text-[10px] font-bold shadow-xs">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 text-center sm:text-left space-y-2">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-bold mb-1.5">
                          {getBilingual(member.designation)}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-serif leading-snug">
                          {getBilingual(member.name)}
                        </h3>
                      </div>

                      <div className="space-y-1.5 text-xs text-stone-600 font-medium pt-1">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <div className="flex flex-wrap gap-x-2 gap-y-1 justify-center sm:justify-start">
                            {member.emails.map((email, eIdx) => (
                              <React.Fragment key={email}>
                                <a
                                  href={`mailto:${email}`}
                                  className="text-emerald-800 hover:underline font-semibold break-all"
                                >
                                  {email}
                                </a>
                                {eIdx < member.emails.length - 1 && (
                                  <span className="text-stone-400">·</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-center sm:justify-start gap-2">
                          <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <a
                            href={`tel:+91${member.mobile}`}
                            className="text-slate-800 hover:text-emerald-800 font-semibold"
                          >
                            Mobile No. {member.mobile}
                          </a>
                        </div>

                        <div className="flex items-start justify-center sm:justify-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span className="text-stone-600 leading-relaxed">
                            {getBilingual(member.address)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Structured Summary Contact Table */}
            <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-200 bg-emerald-50/70 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-800" />
                <h2 className="text-base sm:text-lg font-bold text-emerald-950">
                  {isMr
                    ? 'संशोधन संचालनालय अधिकारी संपर्क तालिका'
                    : 'Directorate of Research — Quick Contact Directory'}
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-emerald-900 text-white">
                      <th className="py-3 px-4 font-bold">{isMr ? 'क्र.' : 'Sr. No.'}</th>
                      <th className="py-3 px-4 font-bold">{isMr ? 'नाव' : 'Officer Name'}</th>
                      <th className="py-3 px-4 font-bold">{isMr ? 'पदनाम' : 'Designation'}</th>
                      <th className="py-3 px-4 font-bold">{isMr ? 'ईमेल' : 'Email'}</th>
                      <th className="py-3 px-4 font-bold">{isMr ? 'मोबाईल' : 'Mobile No.'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {filteredFaculty.map((member, idx) => (
                      <tr key={`row-${member.id}`} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="py-3 px-4 font-semibold text-stone-600">{idx + 1}</td>
                        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                          {getBilingual(member.name)}
                        </td>
                        <td className="py-3 px-4 text-stone-700">{getBilingual(member.designation)}</td>
                        <td className="py-3 px-4 text-emerald-800 font-medium">
                          {member.emails.join(', ')}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                          {member.mobile}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
