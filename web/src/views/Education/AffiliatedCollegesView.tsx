'use client';

import React, { useState, useMemo } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Search,
  GraduationCap,
  LayoutGrid,
  Table as TableIcon,
  Printer,
  Info,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { printElement } from '@/utils/printElement';
import { EducationBreadcrumb } from './components/EducationBreadcrumb';
import { EducationHero } from './components/EducationHero';
import fallbackAffiliatedData from '@/data/scraped/pages/education-affiliated-colleges.json';

interface AffiliatedCollegesViewProps {
  pageData: any;
}

interface ParsedAffiliatedCollege {
  id: string;
  srNo: string;
  name: string;
  address: string;
  fullNameAndAddress: string;
  degree: string;
  degreeCategory: string;
  intake: string;
  phone: string;
  email: string;
}

const DISCIPLINE_ORDER = [
  'Agriculture',
  'Horticulture',
  'Biotechnology',
  'Food Technology',
  'Agricultural Engineering',
  'Agricultural Business Management',
] as const;

const DISCIPLINE_LABELS: Record<string, { en: string; mr: string }> = {
  Agriculture: { en: 'Agriculture', mr: 'कृषि (Agriculture)' },
  Horticulture: { en: 'Horticulture', mr: 'उद्यानविद्या (Horticulture)' },
  Biotechnology: { en: 'Biotechnology', mr: 'जैवतंत्रज्ञान (Biotechnology)' },
  'Food Technology': { en: 'Food Technology', mr: 'अन्नतंत्रज्ञान (Food Technology)' },
  'Agricultural Engineering': { en: 'Agricultural Engineering', mr: 'कृषि अभियांत्रिकी (Agricultural Engineering)' },
  'Agricultural Business Management': { en: 'Agricultural Business Management', mr: 'कृषि व्यवसाय व्यवस्थापन (ABM)' },
};

const splitNameAndLocation = (raw: string): { name: string; address: string } => {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  const locMatch = cleaned.match(/\b(At\.?\s*Post|At\.|Tal\.|Dist\.|Post[-:\s])/i);
  if (locMatch && locMatch.index && locMatch.index > 10) {
    const before = cleaned.slice(0, locMatch.index).replace(/,\s*$/, '').trim();
    const after = cleaned.slice(locMatch.index).trim();
    if (before && after) {
      return { name: before, address: after };
    }
  }
  const parts = cleaned.split(',');
  if (parts.length >= 3) {
    return {
      name: parts.slice(0, 2).join(', ').trim(),
      address: parts.slice(2).join(', ').trim(),
    };
  }
  return { name: cleaned, address: '' };
};

export const AffiliatedCollegesView: React.FC<AffiliatedCollegesViewProps> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const resolvedData = pageData?.tables?.length ? pageData : fallbackAffiliatedData;

  const breadcrumbItems = resolvedData?.breadcrumb || [
    { title: { en: 'Education', mr: 'शिक्षण' }, href: '/education/at-a-glance' },
    { title: { en: 'Colleges', mr: 'महाविद्यालये' }, href: '/education/constituent-colleges' },
    { title: { en: 'Affiliated Colleges', mr: 'संलग्न महाविद्यालये' } }
  ];

  const heroTitle = resolvedData?.hero?.title || {
    en: 'Affiliated Colleges Directory',
    mr: 'संलग्न महाविद्यालयांची अधिकृत यादी'
  };
  const heroSubtitle = resolvedData?.hero?.subtitle || {
    en: 'Non-grant affiliated Agriculture and Allied colleges across Western Maharashtra offering degree programmes under MPKV Rahuri.',
    mr: 'मफुकृवि राहुरीच्या शैक्षणिक संलग्नतेखाली पदवी अभ्यासक्रम चालविणारी पश्चिम महाराष्ट्रातील विनाअनुदानित संलग्न महाविद्यालये.'
  };
  const heroBadge = resolvedData?.hero?.badge || {
    en: '64 Non-Grant Affiliated Colleges | 6 Degree Streams',
    mr: '६४ विनाअनुदानित संलग्न महाविद्यालये | ६ पदवी शाखा'
  };

  // Parse raw scraped tables (matching exact live https://mpkv.ac.in/Education/EduAffiletedClg)
  const parsedColleges = useMemo(() => {
    const list: ParsedAffiliatedCollege[] = [];
    const tables: any[] = resolvedData?.tables || [];

    const categoryMap: Record<number, string> = {
      0: 'Agriculture',
      1: 'Horticulture',
      2: 'Biotechnology',
      3: 'Food Technology',
      4: 'Agricultural Engineering',
      5: 'Agricultural Business Management',
    };

    tables.forEach((tbl, tIdx) => {
      const cat = categoryMap[tIdx];
      if (!cat) return;
      const rows: any[] = tbl.rows || [];

      rows.forEach((row, rIdx) => {
        const srNo = row[0]?.text?.en?.trim() || String(rIdx + 1);
        const nameAndAddr = row[1]?.text?.en?.trim() || '';
        const degree = row[2]?.text?.en?.trim() || '';
        const intake = row[3]?.text?.en?.trim() || '';
        const phone = row[4]?.text?.en?.trim() || '';
        const email = row[5]?.text?.en?.trim() || '';

        if (!nameAndAddr || nameAndAddr === '--') return;

        const { name, address } = splitNameAndLocation(nameAndAddr);

        list.push({
          id: `aff-${tIdx}-${rIdx}`,
          srNo,
          name,
          address,
          fullNameAndAddress: nameAndAddr.replace(/\s+/g, ' ').trim(),
          degree: degree && degree !== '--' ? degree : cat,
          degreeCategory: cat,
          intake: intake && intake !== '--' ? intake : '-',
          phone: phone && phone !== '--' ? phone : '',
          email: email && email !== '--' ? email : ''
        });
      });
    });

    return list;
  }, [resolvedData]);

  // Dynamic category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: parsedColleges.length };
    DISCIPLINE_ORDER.forEach((d) => {
      counts[d] = parsedColleges.filter((c) => c.degreeCategory === d).length;
    });
    return counts;
  }, [parsedColleges]);

  const categories = [
    { id: 'All', label: { en: `All Colleges (${categoryCounts.All})`, mr: `सर्व महाविद्यालये (${categoryCounts.All})` } },
    { id: 'Agriculture', label: { en: `Agriculture (${categoryCounts.Agriculture || 0})`, mr: `कृषि (${categoryCounts.Agriculture || 0})` } },
    { id: 'Horticulture', label: { en: `Horticulture (${categoryCounts.Horticulture || 0})`, mr: `उद्यानविद्या (${categoryCounts.Horticulture || 0})` } },
    { id: 'Biotechnology', label: { en: `Biotechnology (${categoryCounts.Biotechnology || 0})`, mr: `जैवतंत्रज्ञान (${categoryCounts.Biotechnology || 0})` } },
    { id: 'Food Technology', label: { en: `Food Technology (${categoryCounts['Food Technology'] || 0})`, mr: `अन्नतंत्रज्ञान (${categoryCounts['Food Technology'] || 0})` } },
    { id: 'Agricultural Engineering', label: { en: `Agricultural Engineering (${categoryCounts['Agricultural Engineering'] || 0})`, mr: `कृषि अभियांत्रिकी (${categoryCounts['Agricultural Engineering'] || 0})` } },
    { id: 'Agricultural Business Management', label: { en: `Agri. Business Management (${categoryCounts['Agricultural Business Management'] || 0})`, mr: `कृषि व्यवसाय व्यवस्थापन (${categoryCounts['Agricultural Business Management'] || 0})` } },
  ];

  // Filtered flat list
  const filteredList = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return parsedColleges.filter((c) => {
      const matchCat = selectedCategory === 'All' || c.degreeCategory === selectedCategory;
      const matchQuery =
        !q ||
        c.fullNameAndAddress.toLowerCase().includes(q) ||
        c.degree.toLowerCase().includes(q) ||
        c.degreeCategory.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);

      return matchCat && matchQuery;
    });
  }, [parsedColleges, selectedCategory, searchQuery]);

  // Grouped tables matching official mpkv.ac.in section order
  const groupedSections = useMemo(() => {
    const activeDisciplines =
      selectedCategory === 'All'
        ? DISCIPLINE_ORDER
        : DISCIPLINE_ORDER.filter((d) => d === selectedCategory);

    return activeDisciplines
      .map((disc) => ({
        discipline: disc,
        items: filteredList.filter((c) => c.degreeCategory === disc),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredList, selectedCategory]);

  return (
    <article className="min-h-screen bg-[#faf9f6] text-stone-800">
      <EducationBreadcrumb items={breadcrumbItems} />
      <EducationHero
        title={heroTitle}
        subtitle={heroSubtitle}
        badge={heroBadge}
        theme="affiliated"
        quickChips={[
          { label: language === 'mr' ? '६४ विनाअनुदानित संलग्न महाविद्यालये' : '64 Unaided Affiliated Colleges' },
          { label: language === 'mr' ? `${parsedColleges.length} यादीबद्ध पदवी महाविद्यालये` : `${parsedColleges.length} Listed UG Campuses` },
          { label: language === 'mr' ? 'बारामती येथे पदव्युत्तर व MBA (कृषि)' : 'PG & MBA (Agri.) at Baramati' }
        ]}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-6 sm:py-8 space-y-8">

        {/* Official Policy Overview from https://mpkv.ac.in/Education/EduAffiletedClg */}
        <section aria-label="Affiliated Colleges Overview" className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{language === 'mr' ? 'संलग्नता व प्रवेश क्षमता सारांश' : 'Affiliation & Intake Norms'}</span>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {language === 'mr'
              ? 'सध्या विद्यापीठा अंतर्गत कृषि व संलग्न विषयांमध्ये विनाअनुदानित तत्त्वावर पदवी अभ्यासक्रम चालविणारी ६४ संलग्न महाविद्यालये कार्यरत आहेत. त्यामध्ये कृषि, उद्यानविद्या व कृषि व्यवसाय व्यवस्थापन महाविद्यालयांची प्रवेश क्षमता ६०, कृषि अभियांत्रिकी व अन्नतंत्रज्ञान महाविद्यालयांची ४० आणि कृषि जैवतंत्रज्ञान महाविद्यालयांची ५० विद्यार्थी इतकी आहे (काही महाविद्यालयांमध्ये अतिरिक्त तुकड्या मंजूर आहेत).'
              : 'At present University has 64 unaided affiliated Agriculture and Allied colleges offering degree programmes in Agriculture and Allied subjects on non-grant basis with intake capacity of 60 students in Agriculture, Horticulture and Agri. Business Management colleges; 40 students in Agril. Engineering and Food Technology; 50 students in Agril. Biotechnology and some of the colleges have additional division.'}
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {language === 'mr'
              ? 'तसेच, बारामती येथील एका संलग्न महाविद्यालयात ११ विषयांत पदव्युत्तर (PG) अभ्यासक्रम (प्रत्येक विषयात ३ विद्यार्थी प्रति वर्ष) आणि एम.बी.ए. (कृषि) अभ्यासक्रम (३० विद्यार्थी प्रति वर्ष प्रवेश क्षमता) सुरू करण्यात आला आहे.'
              : 'Further, PG programme is also started in one affiliated college at Baramati in 11 disciplines with intake capacity of 3 students per year in each discipline and M.B.A. (Agri.) degree programme with intake capacity of 30 students per year.'}
          </p>
        </section>

        {/* Search, Filter & View Controls */}
        <section aria-label="Directory Filters" className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'mr' ? 'महाविद्यालयाचे नाव, तालुका, जिल्हा, फोन किंवा ईमेल शोधा...' : 'Search college name, taluka, district, email, phone...'}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 bg-stone-50"
              />
            </div>

            {/* View Mode Toggle & Print */}
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200">
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    viewMode === 'table'
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                  title="Table View"
                >
                  <TableIcon className="w-4 h-4" />
                  <span>{language === 'mr' ? 'यादी / तक्ता' : 'List / Table'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>{language === 'mr' ? 'कार्ड्स' : 'Cards'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => printElement('affiliated-colleges-printable-section', language === 'mr' ? 'मफुकृवि संलग्न महाविद्यालये यादी व तक्ता' : 'MPKV Affiliated Colleges Directory')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 font-semibold text-xs border border-stone-200 transition-colors shadow-2xs cursor-pointer no-print"
                title={language === 'mr' ? 'यादी किंवा तक्ता प्रिंट करा' : 'Print Colleges List / Table'}
              >
                <Printer className="w-3.5 h-3.5 text-stone-600" />
                <span className="hidden sm:inline">{language === 'mr' ? 'प्रिंट' : 'Print'}</span>
              </button>
            </div>
          </div>

          {/* Discipline Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {getBilingual(cat.label)}
                </button>
              );
            })}
          </div>
        </section>

        {/* Directory Content */}
        <section aria-labelledby="directory-heading" className="space-y-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h2 id="directory-heading" className="text-xl sm:text-2xl font-bold text-stone-900">
              {language === 'mr'
                ? `संलग्न महाविद्यालये (${filteredList.length})`
                : `Affiliated Colleges (${filteredList.length})`}
            </h2>
            <span className="text-xs font-semibold text-emerald-800 hidden sm:inline">
              {language === 'mr' ? 'विनाअनुदानित मान्यताप्राप्त' : 'Non-Grant Approved Colleges'}
            </span>
          </div>

          <div id="affiliated-colleges-printable-section" className="space-y-8">
            {filteredList.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-stone-500">
                <Building2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <p className="text-base font-semibold">
                  {language === 'mr' ? 'कोणतेही संलग्न महाविद्यालय सापडले नाही.' : 'No affiliated colleges found matching your criteria.'}
                </p>
              </div>
            ) : viewMode === 'table' ? (
              <>
                {groupedSections.map((group) => (
                  <div key={group.discipline} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base sm:text-lg font-bold text-emerald-950 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-emerald-700" />
                        <span>{getBilingual(DISCIPLINE_LABELS[group.discipline] || { en: group.discipline, mr: group.discipline })}</span>
                      </h3>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                        {group.items.length} {language === 'mr' ? 'महाविद्यालये' : 'Colleges'}
                      </span>
                    </div>

                    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                          <thead className="bg-stone-100 text-stone-800 font-bold uppercase text-[11px] tracking-wider border-b border-stone-200">
                            <tr>
                              <th className="py-3 px-4 w-16 text-center">{language === 'mr' ? 'अ.क्र.' : 'Sr. No.'}</th>
                              <th className="py-3 px-4">{language === 'mr' ? 'महाविद्यालयाचे नाव व पत्ता' : 'Name & Address of College'}</th>
                              <th className="py-3 px-4">{language === 'mr' ? 'पदवी नामनिर्देशन' : 'Degree Nomenclature'}</th>
                              <th className="py-3 px-4 text-center w-28">{language === 'mr' ? 'प्रवेश क्षमता' : 'Intake'}</th>
                              <th className="py-3 px-4">{language === 'mr' ? 'दूरध्वनी क्रमांक' : 'Phone Number'}</th>
                              <th className="py-3 px-4">{language === 'mr' ? 'ई-मेल' : 'E-mail'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200">
                            {group.items.map((col) => (
                              <tr key={col.id} className="hover:bg-emerald-50/30 transition-colors">
                                <td className="py-3 px-4 font-bold text-stone-500 text-center">{col.srNo}</td>
                                <td className="py-3 px-4 font-semibold text-stone-900 leading-snug">
                                  {col.fullNameAndAddress}
                                </td>
                                <td className="py-3 px-4 text-stone-700 font-medium whitespace-nowrap">
                                  {col.degree}
                                </td>
                                <td className="py-3 px-4 text-center font-extrabold text-emerald-900 whitespace-nowrap">
                                  {col.intake}
                                </td>
                                <td className="py-3 px-4 text-xs text-stone-700 whitespace-nowrap">
                                  {col.phone || '—'}
                                </td>
                                <td className="py-3 px-4 text-xs">
                                  {col.email ? (
                                    <a
                                      href={`mailto:${col.email.split(/\s+/)[0]}`}
                                      className="text-emerald-800 hover:underline font-medium break-all"
                                    >
                                      {col.email}
                                    </a>
                                  ) : (
                                    <span className="text-stone-400">—</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}

              </>
            ) : (
              /* Card Grid View */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredList.map((college) => (
                  <div
                    key={college.id}
                    className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {college.degree}
                        </span>
                        <span className="text-xs font-black text-stone-400">
                          #{college.srNo}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-stone-900 leading-snug">
                        {college.name}
                      </h3>

                      {college.address && (
                        <div className="flex items-start gap-2 text-xs text-stone-600">
                          <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span>{college.address}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 pt-4 border-t border-stone-100 mt-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-stone-500">{language === 'mr' ? 'प्रवेश क्षमता:' : 'Intake Capacity:'}</span>
                        <span className="font-extrabold text-emerald-900 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200">
                          {college.intake} {language === 'mr' ? 'जागा' : 'Seats'}
                        </span>
                      </div>

                      {college.phone && (
                        <div className="flex items-center gap-2 text-stone-600">
                          <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <a href={`tel:${college.phone.split(/[\/,\s]/)[0].trim()}`} className="hover:underline hover:text-emerald-800 truncate">
                            {college.phone}
                          </a>
                        </div>
                      )}

                      {college.email && (
                        <div className="flex items-center gap-2 text-stone-600">
                          <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <a href={`mailto:${college.email.split(/\s+/)[0]}`} className="hover:underline hover:text-emerald-800 truncate text-[11px]">
                            {college.email}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

      </div>
    </article>
  );
};
