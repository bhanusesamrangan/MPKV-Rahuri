'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Briefcase,
  Building,
  CheckCircle2,
  ChevronRight,
  Cog,
  Droplets,
  ExternalLink,
  FileDown,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Printer,
  Sparkles,
  Sun,
  Tractor,
  User,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  ENGG_DEPARTMENTS,
  EnggDepartmentProfile,
  EnggDeptId,
  EnggStaffMember,
  KASHTI_GCAET_COLLEGE,
} from '@/data/agriculturalEngineeringData';
import { ASCAET_STAFF_BY_DEPT } from '@/data/ascaetStaffProfiles';
import { printElement } from '@/utils/printElement';
import { EducationBreadcrumb } from './components/EducationBreadcrumb';
import { EducationHero } from './components/EducationHero';

type CollegeId = 'rahuri' | 'kashti';
type DeptTabId = 'staff' | 'labs' | 'overview';

const DEPT_ICON_MAP: Record<EnggDeptId, React.ElementType> = {
  ape: Cog,
  ide: Droplets,
  fmpe: Tractor,
  swc: Mountain,
  ree: Sun,
};

const DEPT_VISUALS: Record<EnggDeptId, { cover: string; labs: string[] }> = {
  ape: {
    cover: '/media/images/ascaet_labs/ape_irl.jpg',
    labs: [
      '/media/images/ascaet_labs/ape_irl.jpg',
      '/media/images/ascaet_labs/ape_crop.jpg',
      '/media/images/ascaet_labs/ape_dalmill.jpg',
    ],
  },
  ide: {
    cover: '/media/images/ascaet_labs/ide_fmhl.jpg',
    labs: [
      '/media/images/ascaet_labs/ide_fmhl.jpg',
      '/media/images/ascaet_labs/ide_hydro.jpg',
      '/media/images/ascaet_labs/ide_water.jpg',
      '/media/images/ascaet_labs/ide_gis.jpg',
    ],
  },
  fmpe: {
    cover: '/media/images/ascaet_labs/fmpe_machinery.jpg',
    labs: [
      '/media/images/ascaet_labs/fmpe_machinery.jpg',
      '/media/images/colleges/ascaet_rahuri.jpg',
      '/media/images/ascaet_labs/ape_bhau.jpg',
    ],
  },
  swc: {
    cover: '/media/images/ascaet_labs/swc_field.jpg',
    labs: [
      '/media/images/ascaet_labs/swc_survey.jpg',
      '/media/images/ascaet_labs/swc_flume.jpg',
      '/media/images/ascaet_labs/swc_field.jpg',
    ],
  },
  ree: {
    cover: '/media/images/ascaet_labs/ree_elec.jpg',
    labs: [
      '/media/images/ascaet_labs/ree_elec.jpg',
      '/media/images/ascaet_labs/ree_instr.jpg',
      '/media/images/ascaet_labs/ree_comp.jpg',
    ],
  },
};

const ANCHOR_TO_DEPT: Record<string, EnggDeptId> = {
  '#collapseOne': 'ape',
  '#collapseTwo': 'ide',
  '#collapseThree': 'fmpe',
  '#collapseFour': 'swc',
  '#collapseFive': 'ree',
  ape: 'ape',
  ide: 'ide',
  fmpe: 'fmpe',
  swc: 'swc',
  swce: 'swc',
  ree: 'ree',
};

export const FacultyEngineeringView: React.FC<{ pageData?: any }> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const isMr = language === 'mr';

  const [selectedCollege, setSelectedCollege] = useState<CollegeId>('rahuri');
  const [activeDeptId, setActiveDeptId] = useState<EnggDeptId>('ide');
  const [activeTab, setActiveTab] = useState<DeptTabId>('staff');
  const [selectedStaff, setSelectedStaff] = useState<EnggStaffMember | null>(null);

  // Sync URL query params or hashes (?college=kashti, ?dept=ide, #collapseTwo..Five)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const colParam = params.get('college')?.toLowerCase();
    const deptParam = params.get('dept')?.toLowerCase();
    const hash = window.location.hash;

    if (colParam === 'kashti') {
      setSelectedCollege('kashti');
    } else if (deptParam && ANCHOR_TO_DEPT[deptParam]) {
      setSelectedCollege('rahuri');
      setActiveDeptId(ANCHOR_TO_DEPT[deptParam]);
    } else if (hash && ANCHOR_TO_DEPT[hash]) {
      setSelectedCollege('rahuri');
      setActiveDeptId(ANCHOR_TO_DEPT[hash]);
    }
  }, []);

  // Close faculty modal on Escape
  useEffect(() => {
    if (!selectedStaff) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStaff(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedStaff]);

  const activeDept: EnggDepartmentProfile = useMemo(
    () => ENGG_DEPARTMENTS.find((d) => d.id === activeDeptId) || ENGG_DEPARTMENTS[0],
    [activeDeptId]
  );

  const activeStaff: EnggStaffMember[] = useMemo(
    () => ASCAET_STAFF_BY_DEPT[activeDept.id] || activeDept.staff,
    [activeDept]
  );
  const teachingStaff = useMemo(
    () => activeStaff.filter((m) => m.roleType === 'teaching'),
    [activeStaff]
  );
  const technicalStaff = useMemo(
    () => activeStaff.filter((m) => m.roleType === 'technical'),
    [activeStaff]
  );

  const totalStaffCount = useMemo(
    () => Object.values(ASCAET_STAFF_BY_DEPT).reduce((sum, list) => sum + list.length, 0),
    []
  );
  const totalLabsCount = useMemo(
    () => ENGG_DEPARTMENTS.reduce((sum, d) => sum + d.labs.length, 0),
    []
  );

  const breadcrumbItems = pageData?.breadcrumb || [
    { title: { en: 'Education', mr: 'शिक्षण' }, href: '/education/at-a-glance' },
    {
      title: { en: 'Faculty Branches', mr: 'विद्याशाखा' },
      href: '/education/faculty-agricultural-science',
    },
    {
      title: {
        en: 'Faculty of Agricultural Engineering & Technology',
        mr: 'कृषि अभियांत्रिकी व तंत्रज्ञान विद्याशाखा',
      },
    },
  ];

  const heroTitle = pageData?.hero?.title || {
    en: 'Faculty of Agricultural Engineering & Technology',
    mr: 'कृषि अभियांत्रिकी व तंत्रज्ञान विद्याशाखा',
  };

  const heroSubtitle = {
    en: 'Select a constituent engineering college below to explore departments, faculty portraits, laboratory galleries & official syllabi.',
    mr: 'खालीलपैकी घटक कृषि अभियांत्रिकी महाविद्यालय निवडून विभाग, प्राध्यापक व प्रयोगशाळा माहिती पहा.',
  };

  const heroBadge = {
    en: 'AICTE Accredited · 2 Constituent Engineering Colleges · MPKV Rahuri',
    mr: 'AICTE मान्यताप्राप्त · २ घटक अभियांत्रिकी महाविद्यालये · मफुकृवि राहुरी',
  };

  const quickChips = [
    { label: isMr ? '२ घटक महाविद्यालये' : '2 Engineering Colleges' },
    { label: isMr ? '५ विशेषज्ञ विभाग' : '5 Core Departments' },
    { label: isMr ? 'B.Tech. / M.Tech. / Ph.D.' : 'B.Tech. / M.Tech. / Ph.D.' },
  ];

  const handleSelectCollege = (cid: CollegeId) => {
    setSelectedCollege(cid);
    if (typeof document !== 'undefined') {
      const target = document.getElementById('selected-college-workspace');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <article className="min-h-screen bg-[#f6f8fa] text-slate-800">
      <EducationBreadcrumb items={breadcrumbItems} />
      <EducationHero
        title={heroTitle}
        subtitle={heroSubtitle}
        badge={heroBadge}
        theme="engineering"
        quickChips={quickChips}
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-8 space-y-10">
        {/* STEP 1: VISUAL TWO-COLLEGE SELECTOR CARDS */}
        <section aria-labelledby="colleges-selector-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                {isMr ? 'घटक अभियांत्रिकी महाविद्यालये' : 'Constituent Engineering Colleges'}
              </span>
              <h2 id="colleges-selector-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {isMr ? 'महाविद्यालय निवडा' : 'Select a College to Explore'}
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {isMr ? 'खालील कोणत्याही महाविद्यालय कार्डवर क्लिक करा' : 'Click either campus card to view its full profile below'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* College 1: Dr. ASCAET Rahuri */}
            <button
              type="button"
              onClick={() => handleSelectCollege('rahuri')}
              className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all cursor-pointer flex flex-col justify-between ${
                selectedCollege === 'rahuri'
                  ? 'border-emerald-700 ring-3 ring-amber-400/80 shadow-xl'
                  : 'border-slate-200 hover:border-emerald-400 hover:shadow-md'
              }`}
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src="/media/images/colleges/ascaet_rahuri.jpg"
                  alt="Dr. Annasaheb Shinde Government College of Agricultural Engineering and Technology, Rahuri"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black shadow-sm">
                    {isMr ? 'स्थापना: १९६९' : 'Est. 1969'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-950/85 text-emerald-100 border border-white/20 text-xs font-bold backdrop-blur-xs">
                    {isMr ? 'राहुरी मध्यवर्ती कॅम्पस' : 'Rahuri Central Campus'}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                    {isMr
                      ? 'डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी'
                      : 'Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri'}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200">
                    5 {isMr ? 'विभाग' : 'Depts'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-900 border border-sky-200">
                    {totalLabsCount} {isMr ? 'प्रयोगशाळा' : 'Labs'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                    {totalStaffCount} {isMr ? 'प्राध्यापक व कर्मचारी' : 'Staff Profiles'}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
                    selectedCollege === 'rahuri'
                      ? 'bg-emerald-800 text-white'
                      : 'bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-900'
                  }`}
                >
                  <span>
                    {selectedCollege === 'rahuri'
                      ? isMr
                        ? 'निवडलेले महाविद्यालय'
                        : 'Selected'
                      : isMr
                      ? 'माहिती पहा'
                      : 'View Details'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>

            {/* College 2: GCAET Kashti, Malegaon */}
            <button
              type="button"
              onClick={() => handleSelectCollege('kashti')}
              className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all cursor-pointer flex flex-col justify-between ${
                selectedCollege === 'kashti'
                  ? 'border-emerald-700 ring-3 ring-amber-400/80 shadow-xl'
                  : 'border-slate-200 hover:border-emerald-400 hover:shadow-md'
              }`}
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src="/media/images/colleges/govt_college_agriculture_kashti.jpg"
                  alt="Government College of Agricultural Engineering and Technology, Kashti, Malegaon"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black shadow-sm">
                    {isMr ? 'स्थापना: २०२२–२३' : 'Est. 2022–23'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-950/85 text-emerald-100 border border-white/20 text-xs font-bold backdrop-blur-xs">
                    {isMr ? 'कृषि विज्ञान संकुल, काष्टी' : 'Krishi Vidnyan Sankul, Kashti'}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                    {getBilingual(KASHTI_GCAET_COLLEGE.title)}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200">
                    B.Tech. (Agri. Engg.)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-900 border border-sky-200">
                    {KASHTI_GCAET_COLLEGE.intake} {isMr ? 'प्रवेश क्षमता' : 'Intake'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                    249.04 Ha
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
                    selectedCollege === 'kashti'
                      ? 'bg-emerald-800 text-white'
                      : 'bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-900'
                  }`}
                >
                  <span>
                    {selectedCollege === 'kashti'
                      ? isMr
                        ? 'निवडलेले महाविद्यालय'
                        : 'Selected'
                      : isMr
                      ? 'माहिती पहा'
                      : 'View Details'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* STEP 2: SELECTED COLLEGE DATA WORKSPACE */}
        <div id="selected-college-workspace" className="scroll-mt-24">
          {selectedCollege === 'rahuri' ? (
            <section className="space-y-6">
              {/* 5-Department Image Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {ENGG_DEPARTMENTS.map((dept) => {
                  const Icon = DEPT_ICON_MAP[dept.id];
                  const visuals = DEPT_VISUALS[dept.id];
                  const active = dept.id === activeDeptId;
                  const staffLen = (ASCAET_STAFF_BY_DEPT[dept.id] || dept.staff).length;
                  return (
                    <button
                      key={dept.id}
                      id={dept.anchorId}
                      type="button"
                      onClick={() => setActiveDeptId(dept.id)}
                      className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between bg-white ${
                        active
                          ? 'border-emerald-800 ring-2 ring-amber-400 shadow-lg'
                          : 'border-slate-200 hover:border-emerald-400 hover:shadow-sm'
                      }`}
                    >
                      <div className="relative h-24 w-full overflow-hidden bg-slate-900">
                        <img
                          src={visuals.cover}
                          alt={getBilingual(dept.name)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span
                            className={`p-1.5 rounded-lg ${
                              active ? 'bg-amber-400 text-slate-950' : 'bg-white/90 text-emerald-900'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-950/75 text-amber-300 text-[10px] font-black">
                            {dept.code}
                          </span>
                        </div>
                        <span className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded-full bg-white/90 text-slate-900 text-[10px] font-bold">
                          {staffLen} {isMr ? 'सदस्य' : 'Staff'}
                        </span>
                      </div>

                      <div className="p-3.5">
                        <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                          {getBilingual(dept.name)}
                        </h3>
                        <p className="text-[11px] font-semibold text-emerald-800 mt-1 truncate">
                          {dept.headName}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Department Image-First Panel */}
              <div
                id="active-engg-dept-printable"
                className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Visual Split Banner */}
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
                  <div className="lg:col-span-5 relative min-h-[220px] bg-slate-900">
                    <img
                      src={DEPT_VISUALS[activeDept.id].cover}
                      alt={getBilingual(activeDept.name)}
                      className="w-full h-full max-h-[290px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
                        {activeDept.code}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-950/80 text-white border border-white/20 text-xs font-bold">
                        {activeDept.degrees}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-gradient-to-br from-emerald-50/40 via-white to-amber-50/30">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                          Dr. ASCAET, MPKV Rahuri
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            printElement(
                              'active-engg-dept-printable',
                              `${getBilingual(activeDept.name)} - MPKV Rahuri`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold cursor-pointer no-print"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>{isMr ? 'प्रिंट' : 'Print'}</span>
                        </button>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                        {getBilingual(activeDept.name)}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {getBilingual(activeDept.shortDesc)}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold text-slate-700">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200">
                          <GraduationCap className="w-3.5 h-3.5 text-emerald-700" />
                          <span>
                            {isMr ? 'प्रमुख:' : 'Head:'} {activeDept.headName}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                          <Award className="w-3.5 h-3.5 text-amber-700" />
                          <span>{getBilingual(activeDept.papersStat)}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2 no-print">
                      {activeDept.syllabusPdf && (
                        <a
                          href={activeDept.syllabusPdf.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow-xs"
                        >
                          <FileDown className="w-4 h-4" />
                          <span>{isMr ? 'अभ्यासक्रम PDF' : 'Syllabus PDF'}</span>
                        </a>
                      )}
                      <a
                        href={activeDept.ascaetLinks.about}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{isMr ? 'ASCAET विभाग पोर्टल' : 'Official ASCAET Page'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Compact Visual Tabs */}
                <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2 no-print">
                  {[
                    {
                      id: 'staff' as DeptTabId,
                      label: isMr ? `प्राध्यापक व कर्मचारी (${activeStaff.length})` : `Faculty & Staff (${activeStaff.length})`,
                      icon: Users,
                    },
                    {
                      id: 'labs' as DeptTabId,
                      label: isMr ? `प्रयोगशाळा छायाचित्रे (${activeDept.labs.length})` : `Labs & Facilities (${activeDept.labs.length})`,
                      icon: FlaskConical,
                    },
                    {
                      id: 'overview' as DeptTabId,
                      label: isMr ? 'प्रकल्प, करार व ठळक वैशिष्ट्ये' : 'Highlights, Grants & MoUs',
                      icon: Sparkles,
                    },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-800 text-white shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
                        }`}
                      >
                        <TabIcon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content */}
                <div className="p-6 sm:p-8">
                  {/* TAB 1: IMAGE-CENTRIC FACULTY & STAFF */}
                  {activeTab === 'staff' && (
                    <div className="space-y-8">
                      {/* Teaching Faculty Visual Portrait Cards */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-emerald-700" />
                            <span>
                              {isMr
                                ? `अध्यापन प्राध्यापक (${teachingStaff.length})`
                                : `Teaching Faculty (${teachingStaff.length})`}
                            </span>
                          </h4>
                          <span className="text-xs font-semibold text-slate-500">
                            {isMr
                              ? 'सविस्तर शैक्षणिक व संशोधन माहितीसाठी "View More" क्लिक करा'
                              : 'Click "View More" on any card for full qualifications, awards & publications'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                          {teachingStaff.map((member, idx) => {
                            const prof = member.profile;
                            const qualCount = prof?.qualifications?.length || 0;
                            const pubCount = prof?.publications?.length || 0;
                            const awardCount = prof?.awards?.length || 0;
                            return (
                              <div
                                key={idx}
                                className="group rounded-2xl border border-slate-200 bg-white hover:border-emerald-400 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                              >
                                {/* Prominent Portrait Header */}
                                <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                                  {member.photo ? (
                                    <img
                                      src={member.photo}
                                      alt={member.name}
                                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-slate-100">
                                      <User className="w-12 h-12 text-slate-400" />
                                    </div>
                                  )}
                                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 to-transparent" />
                                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-900/90 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                                    {isMr ? 'प्राध्यापक' : 'Faculty'}
                                  </span>
                                  {(qualCount > 0 || pubCount > 0 || awardCount > 0) && (
                                    <div className="absolute bottom-2.5 left-3 right-3 flex flex-wrap gap-1.5 text-[10px] font-bold">
                                      {qualCount > 0 && (
                                        <span className="px-2 py-0.5 rounded-md bg-white/95 text-slate-900">
                                          {qualCount} {isMr ? 'पदव्या' : 'Degrees'}
                                        </span>
                                      )}
                                      {pubCount > 0 && (
                                        <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950">
                                          {pubCount} {isMr ? 'शोधनिबंध' : 'Papers'}
                                        </span>
                                      )}
                                      {awardCount > 0 && (
                                        <span className="px-2 py-0.5 rounded-md bg-emerald-400 text-slate-950">
                                          {awardCount} {isMr ? 'पुरस्कार' : 'Awards'}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                </div>

                                {/* Concise Card Body */}
                                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                                  <div className="space-y-1">
                                    <h5 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                                      {member.name}
                                    </h5>
                                    <p className="text-xs font-bold text-emerald-800">
                                      {getBilingual(member.designation)}
                                    </p>
                                    {member.specialization && (
                                      <p className="text-[11px] text-slate-500 line-clamp-2">
                                        {getBilingual(member.specialization)}
                                      </p>
                                    )}
                                  </div>

                                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
                                      {member.email && (
                                        <a
                                          href={`mailto:${member.email}`}
                                          className="inline-flex items-center gap-1 hover:text-emerald-800 truncate max-w-full"
                                        >
                                          <Mail className="w-3 h-3 text-emerald-700 shrink-0" />
                                          <span className="truncate">{member.email}</span>
                                        </a>
                                      )}
                                      {member.phone && (
                                        <a
                                          href={`tel:${member.phone}`}
                                          className="inline-flex items-center gap-1 hover:text-emerald-800"
                                        >
                                          <Phone className="w-3 h-3 text-emerald-700 shrink-0" />
                                          <span>{member.phone}</span>
                                        </a>
                                      )}
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-1 text-[10px] font-bold">
                                        {prof?.links?.scholar && (
                                          <a
                                            href={prof.links.scholar}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-2 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 text-emerald-900"
                                          >
                                            Scholar
                                          </a>
                                        )}
                                        {prof?.links?.orcid && (
                                          <a
                                            href={prof.links.orcid}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-2 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 text-emerald-900"
                                          >
                                            ORCID
                                          </a>
                                        )}
                                        {prof?.links?.researchGate && (
                                          <a
                                            href={prof.links.researchGate}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-2 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 text-emerald-900"
                                          >
                                            RG
                                          </a>
                                        )}
                                      </div>

                                      {prof && (
                                        <button
                                          type="button"
                                          onClick={() => setSelectedStaff(member)}
                                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold cursor-pointer shrink-0 ml-auto"
                                        >
                                          <span>{isMr ? 'सविस्तर पहा' : 'View More'}</span>
                                          <ChevronRight className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Technical Staff Visual Strip */}
                      {technicalStaff.length > 0 && (
                        <div className="space-y-3 pt-2 border-t border-slate-200">
                          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                            <Users className="w-4 h-4 text-amber-600" />
                            <span>
                              {isMr
                                ? `तांत्रिक व सहाय्यक कर्मचारी (${technicalStaff.length})`
                                : `Technical & Supporting Staff (${technicalStaff.length})`}
                            </span>
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                            {technicalStaff.map((member, idx) => (
                              <div
                                key={idx}
                                className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col"
                              >
                                <div className="h-32 w-full bg-white flex items-center justify-center overflow-hidden border-b border-slate-200">
                                  {member.photo ? (
                                    <img
                                      src={member.photo}
                                      alt={member.name}
                                      className="w-full h-full object-cover object-top"
                                    />
                                  ) : (
                                    <User className="w-9 h-9 text-slate-400" />
                                  )}
                                </div>
                                <div className="p-3">
                                  <h5 className="text-xs font-extrabold text-slate-900 leading-snug">
                                    {member.name}
                                  </h5>
                                  <p className="text-[11px] font-semibold text-amber-800 mt-0.5">
                                    {getBilingual(member.designation)}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: IMAGE-CENTRIC LABS GALLERY */}
                  {activeTab === 'labs' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {activeDept.labs.map((lab, idx) => {
                        const labImgs = DEPT_VISUALS[activeDept.id].labs;
                        const photoSrc = labImgs[idx % labImgs.length];
                        return (
                          <div
                            key={idx}
                            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                          >
                            <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                              <img
                                src={photoSrc}
                                alt={getBilingual(lab.name)}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black">
                                Lab #{idx + 1}
                              </span>
                              <h4 className="absolute bottom-3 left-4 right-4 text-sm sm:text-base font-extrabold text-white leading-snug">
                                {getBilingual(lab.name)}
                              </h4>
                            </div>

                            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {getBilingual(lab.highlights)}
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                                {lab.keyInstruments.map((inst, j) => (
                                  <span
                                    key={j}
                                    className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-950"
                                  >
                                    {inst}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* TAB 3: CONCISE HIGHLIGHTS, GRANTS & MOUS */}
                  {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-6 space-y-4">
                        <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-600" />
                          <span>
                            {isMr ? 'प्रमुख तंत्रज्ञान, पेटंट्स व सन्मान' : 'Key Innovations, Patents & Honours'}
                          </span>
                        </h4>
                        <div className="grid grid-cols-1 gap-2.5">
                          {[...activeDept.innovations, ...activeDept.achievements].map((item, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{getBilingual(item)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-5">
                        {activeDept.projects.length > 0 && (
                          <div className="space-y-2.5">
                            <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                              <Briefcase className="w-4 h-4 text-emerald-700" />
                              <span>{isMr ? 'मंजूर प्रकल्प व अनुदान' : 'Funded Research Projects'}</span>
                            </h4>
                            <div className="grid grid-cols-1 gap-2.5">
                              {activeDept.projects.map((proj, pi) => (
                                <div
                                  key={pi}
                                  className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex flex-wrap items-center justify-between gap-2"
                                >
                                  <div>
                                    <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                                      {proj.title}
                                    </div>
                                    <div className="text-[11px] text-slate-600 mt-0.5">
                                      {proj.agency} · {proj.duration}
                                    </div>
                                  </div>
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-black shrink-0">
                                    {proj.outlay}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="space-y-2.5">
                          <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                            <Handshake className="w-4 h-4 text-sky-700" />
                            <span>{isMr ? 'सामंजस्य करार (MoUs)' : 'Collaborations & MoUs'}</span>
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {activeDept.mous.map((m, mi) => (
                              <span
                                key={mi}
                                className="px-3 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-xs font-bold text-sky-950"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2.5 pt-2">
                          <h4 className="text-sm font-extrabold text-slate-900">
                            {isMr ? 'ASCAET अधिकृत विभाग दुवे' : 'Official ASCAET Portal Sections'}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {[
                              { label: { en: 'About', mr: 'परिचय' }, url: activeDept.ascaetLinks.about },
                              { label: { en: 'Staff', mr: 'प्राध्यापक' }, url: activeDept.ascaetLinks.staff },
                              { label: { en: 'Labs', mr: 'प्रयोगशाळा' }, url: activeDept.ascaetLinks.infra },
                              { label: { en: 'Degree Program', mr: 'अभ्यासक्रम' }, url: activeDept.ascaetLinks.degreeProg },
                              { label: { en: 'Projects', mr: 'प्रकल्प' }, url: activeDept.ascaetLinks.projects },
                              { label: { en: `Publications (${activeDept.publicationsCount})`, mr: `प्रकाशने (${activeDept.publicationsCount})` }, url: activeDept.ascaetLinks.publications },
                            ].map((lnk, li) => (
                              <a
                                key={li}
                                href={lnk.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-800"
                              >
                                <span>{getBilingual(lnk.label)}</span>
                                <ExternalLink className="w-3 h-3 text-emerald-700" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ) : (
            /* COLLEGE 2 VIEW: GCAET KASHTI, MALEGAON (CONCISE & VISUAL) */
            <section className="bg-white rounded-3xl border border-emerald-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual Campus Image Column */}
                <div className="lg:col-span-5 relative min-h-[280px] bg-slate-900">
                  <img
                    src="/media/images/colleges/govt_college_agriculture_kashti.jpg"
                    alt="Krishi Vidnyan Sankul Kashti Campus"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
                      {getBilingual(KASHTI_GCAET_COLLEGE.established)}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-950/85 text-white border border-white/20 text-xs font-bold">
                      {getBilingual(KASHTI_GCAET_COLLEGE.landArea)}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-2">
                    <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                      {getBilingual(KASHTI_GCAET_COLLEGE.parentUnit)}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                      {getBilingual(KASHTI_GCAET_COLLEGE.title)}
                    </h3>
                    <p className="text-xs text-emerald-100/90 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{getBilingual(KASHTI_GCAET_COLLEGE.distance)}</span>
                    </p>
                  </div>
                </div>

                {/* Concise Key Cards Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-gradient-to-br from-emerald-50/40 via-white to-amber-50/30">
                  {/* Top Visual Metrics Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="rounded-2xl bg-white border border-emerald-200 p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase text-emerald-800">
                        {isMr ? 'अभ्यासक्रम' : 'Degree Programme'}
                      </div>
                      <div className="text-sm font-extrabold text-slate-900 mt-1">
                        {getBilingual(KASHTI_GCAET_COLLEGE.programme)}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase text-amber-800">
                        {isMr ? 'वार्षिक प्रवेश क्षमता' : 'Annual Intake'}
                      </div>
                      <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
                        {KASHTI_GCAET_COLLEGE.intake} {isMr ? 'विद्यार्थी' : 'Students'}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase text-sky-800">
                        {isMr ? 'अध्यापन व्यवस्था' : 'Faculty Arrangement'}
                      </div>
                      <div className="text-xs font-bold text-slate-800 mt-1">
                        {isMr ? 'पूल्ड व कंत्राटी प्राध्यापक (V डीन प्रस्ताव)' : 'Pooled & Contractual (ICAR V Deans Proposal)'}
                      </div>
                    </div>
                  </div>

                  {/* 4 Concise Mandate Chips */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {isMr ? 'प्रमुख उद्दिष्टे व कार्य' : 'Core Mandate & Focus'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {KASHTI_GCAET_COLLEGE.mandates.map((m, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-3 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{getBilingual(m)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact + Brochure Strip */}
                  <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold text-slate-900">
                        {getBilingual(KASHTI_GCAET_COLLEGE.contact.officer)} · {isMr ? 'मालेगाव कॅम्प' : 'Malegaon Camp'}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 font-semibold">
                        <a
                          href={`tel:${KASHTI_GCAET_COLLEGE.contact.phone}`}
                          className="inline-flex items-center gap-1 hover:text-emerald-800"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{KASHTI_GCAET_COLLEGE.contact.phone}</span>
                        </a>
                        <a
                          href={`mailto:${KASHTI_GCAET_COLLEGE.contact.email}`}
                          className="inline-flex items-center gap-1 hover:text-emerald-800"
                        >
                          <Mail className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{KASHTI_GCAET_COLLEGE.contact.email}</span>
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      <a
                        href={KASHTI_GCAET_COLLEGE.contact.localPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>{isMr ? 'माहिती PDF' : 'College PDF'}</span>
                      </a>
                      <a
                        href={KASHTI_GCAET_COLLEGE.contact.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold"
                      >
                        <span>kvskashti.ac.in</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Dual Faculty Quick Switcher Banner */}
        <section className="bg-stone-100 rounded-2xl p-6 sm:p-8 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-slate-900">
              {isMr
                ? 'कृषि विज्ञान विद्याशाखेची माहिती पाहू इच्छिता?'
                : 'Looking for Faculty of Agricultural Science?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {isMr
                ? '१६ कृषि विभाग, पीक पैदास, मृद विज्ञान, अन्न तंत्रज्ञान व कीटकशास्त्र.'
                : 'Explore 16 agricultural science departments, departmental outlines, and PG institute details.'}
            </p>
          </div>
          <Link
            href="/education/faculty-agricultural-science"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-stone-50 text-emerald-900 font-bold text-xs sm:text-sm border border-stone-300 transition-colors shrink-0 shadow-xs"
          >
            <span>{isMr ? 'कृषि विज्ञान शाखा →' : 'Agricultural Science →'}</span>
          </Link>
        </section>
      </div>

      {/* Faculty Full Profile "View More" Modal */}
      {selectedStaff && selectedStaff.profile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="faculty-modal-title"
          onClick={() => setSelectedStaff(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0c2920] via-[#133d30] to-[#0f3443] text-white p-6 flex items-start justify-between gap-4 border-b-4 border-amber-400">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden bg-white border-2 border-amber-400/50 shadow-md shrink-0 flex items-center justify-center">
                  {selectedStaff.photo ? (
                    <img
                      src={selectedStaff.photo}
                      alt={selectedStaff.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <User className="w-10 h-10 text-slate-400" />
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black uppercase tracking-wider">
                    {getBilingual(activeDept.name)}
                  </span>
                  <h3 id="faculty-modal-title" className="text-xl sm:text-2xl font-extrabold leading-snug">
                    {selectedStaff.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-amber-200">
                    {getBilingual(selectedStaff.designation)}
                  </p>
                  {selectedStaff.specialization && (
                    <p className="text-xs text-emerald-100/90">
                      <span className="font-semibold text-white">
                        {isMr ? 'विशेष प्रावीण्य:' : 'Field of Specialization:'}
                      </span>{' '}
                      {getBilingual(selectedStaff.specialization)}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-emerald-100">
                    {selectedStaff.email && (
                      <a
                        href={`mailto:${selectedStaff.email}`}
                        className="inline-flex items-center gap-1 hover:text-amber-300"
                      >
                        <Mail className="w-3.5 h-3.5 text-amber-300" />
                        <span>{selectedStaff.email}</span>
                      </a>
                    )}
                    {selectedStaff.phone && (
                      <a
                        href={`tel:${selectedStaff.phone}`}
                        className="inline-flex items-center gap-1 hover:text-amber-300"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-300" />
                        <span>{selectedStaff.phone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStaff(null)}
                aria-label={isMr ? 'बंद करा' : 'Close dialog'}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {(selectedStaff.profile.links?.scholar ||
                selectedStaff.profile.links?.orcid ||
                selectedStaff.profile.links?.researchGate) && (
                <div className="flex flex-wrap gap-2.5">
                  {selectedStaff.profile.links.scholar && (
                    <a
                      href={selectedStaff.profile.links.scholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-bold"
                    >
                      <span>Google Scholar</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {selectedStaff.profile.links.orcid && (
                    <a
                      href={selectedStaff.profile.links.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold"
                    >
                      <span>ORCID</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {selectedStaff.profile.links.researchGate && (
                    <a
                      href={selectedStaff.profile.links.researchGate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs font-bold"
                    >
                      <span>ResearchGate</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}

              {selectedStaff.profile.qualifications.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-700" />
                    <span>{isMr ? 'शैक्षणिक पात्रता' : 'Educational Qualification'}</span>
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold">
                          <th className="py-2.5 px-3.5">{isMr ? 'पदवी' : 'Degree'}</th>
                          <th className="py-2.5 px-3.5">{isMr ? 'विषय' : 'Subject'}</th>
                          <th className="py-2.5 px-3.5">{isMr ? 'विद्यापीठ / संस्था' : 'University'}</th>
                          <th className="py-2.5 px-3.5">{isMr ? 'वर्ष' : 'Year'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {selectedStaff.profile.qualifications.map((q, qi) => (
                          <tr key={qi} className="hover:bg-slate-50">
                            <td className="py-2.5 px-3.5 font-bold text-slate-900">{q.degree}</td>
                            <td className="py-2.5 px-3.5 text-slate-700">{q.specialization || '—'}</td>
                            <td className="py-2.5 px-3.5 text-slate-700">{q.university || '—'}</td>
                            <td className="py-2.5 px-3.5 font-semibold text-emerald-800 whitespace-nowrap">
                              {q.year || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {selectedStaff.profile.experience.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-sky-700" />
                    <span>{isMr ? 'कामाचा अनुभव' : 'Experience'}</span>
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold">
                          <th className="py-2.5 px-3.5">{isMr ? 'पदनाम' : 'Designation'}</th>
                          <th className="py-2.5 px-3.5">{isMr ? 'कालावधी' : 'Duration'}</th>
                          <th className="py-2.5 px-3.5">{isMr ? 'ठिकाण / संस्था' : 'Place / Institution'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {selectedStaff.profile.experience.map((ex, ei) => (
                          <tr key={ei} className="hover:bg-slate-50">
                            <td className="py-2.5 px-3.5 font-bold text-slate-900">{ex.role}</td>
                            <td className="py-2.5 px-3.5 font-semibold text-emerald-800 whitespace-nowrap">
                              {ex.period}
                            </td>
                            <td className="py-2.5 px-3.5 text-slate-700">{ex.organization}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {selectedStaff.profile.awards.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>{isMr ? 'पुरस्कार व सन्मान' : 'Awards & Honours'}</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedStaff.profile.awards.map((awd, ai) => (
                      <li
                        key={ai}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 bg-amber-50/70 border border-amber-200 rounded-xl px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{awd}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedStaff.profile.publications.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    <span>
                      {isMr
                        ? `वैज्ञानिक प्रकाशने (${selectedStaff.profile.publications.length})`
                        : `Scientific Publications (${selectedStaff.profile.publications.length})`}
                    </span>
                  </h4>
                  <ol className="space-y-2 list-decimal list-inside bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs sm:text-sm text-slate-700">
                    {selectedStaff.profile.publications.map((pub, pi) => (
                      <li key={pi} className="leading-relaxed">
                        {pub}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <a
                href={activeDept.ascaetLinks.staff}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
              >
                <span>{isMr ? 'ASCAET अधिकृत प्रोफाइल पहा' : 'View on Official ASCAET Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedStaff(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                {isMr ? 'बंद करा' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
