'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Trophy,
  Dumbbell,
  Waves,
  FileText,
  Download,
  Phone,
  Users,
  ZoomIn,
  X,
  CheckCircle2,
  Award,
  Medal,
  HeartHandshake,
  ExternalLink,
  Camera,
  ChevronLeft,
  ChevronRight,
  Images,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StudentBreadcrumb } from './components/StudentBreadcrumb';

interface BilingualText {
  en: string;
  mr: string;
}

interface GalleryPhoto {
  id: string;
  src: string;
  title: BilingualText | string;
  tag: BilingualText | string;
  wing?: 'boys' | 'girls' | 'pool' | 'complex';
}

interface AchievementDoc {
  id: string;
  year: string;
  title: BilingualText | string;
  href: string;
}

interface CircularDoc {
  sr: number;
  title: BilingualText | string;
  href: string;
}

export const StudentSportsView: React.FC<{ pageData: any }> = ({ pageData }) => {
  const { language } = useLanguage();
  const [arenaTab, setArenaTab] = useState<'all' | 'boys' | 'girls' | 'pool'>('boys');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const aboutSport = pageData?.aboutSport || {};
  const stats = pageData?.stats || {
    established: '1969',
    constituentColleges: '14',
    affiliatedColleges: '86',
    studentStrength: '21,802',
    academicYear: '2025-26',
  };
  const facilities = pageData?.facilities || {};
  const facilityGalleries = pageData?.facilityGalleries || {};
  const achievements: AchievementDoc[] = pageData?.achievements || [];
  const nssDoc: { title: BilingualText | string; href: string } | undefined = pageData?.nss;
  const circulars: CircularDoc[] = pageData?.circulars || [];
  const officers: Array<{ name: string; designation: BilingualText | string; phone: string }> =
    pageData?.officers || [];
  const heroImg = pageData?.image || '/media/images/students/Kridabhavan.jpeg';

  const getTxt = (v: any) =>
    typeof v === 'string' ? v : language === 'mr' ? v?.mr || v?.en || '' : v?.en || '';

  const boysItems: string[] = facilities?.boys || [];
  const girlsItems: string[] = facilities?.girls || [];
  const boysPhotosHref: string =
    facilities?.boysPhotosHref || '/media/docs/students/sports_boys_gymnasium.pdf';
  const girlsPhotosHref: string =
    facilities?.girlsPhotosHref || '/media/docs/students/sports_girls_gymnasium.pdf';
  const poolPhotosHref: string =
    facilities?.poolPhotosHref || '/media/docs/students/sports_swimming_pool.pdf';

  const boysGallery: GalleryPhoto[] = useMemo(
    () => (facilityGalleries?.boys || []).map((p: GalleryPhoto) => ({ ...p, wing: 'boys' as const })),
    [facilityGalleries]
  );
  const girlsGallery: GalleryPhoto[] = useMemo(
    () => (facilityGalleries?.girls || []).map((p: GalleryPhoto) => ({ ...p, wing: 'girls' as const })),
    [facilityGalleries]
  );
  const poolGallery: GalleryPhoto[] = useMemo(
    () => (facilityGalleries?.pool || []).map((p: GalleryPhoto) => ({ ...p, wing: 'pool' as const })),
    [facilityGalleries]
  );

  const heroComplexPhoto: GalleryPhoto = useMemo(
    () => ({
      id: 'hero-kridabhavan',
      src: heroImg,
      title: pageData?.hero?.caption || {
        en: 'Kridabhavan — MPKV Central Sports Complex',
        mr: 'क्रीडाभवन — मफुकृवि मध्यवर्ती क्रीडा संकुल',
      },
      tag: { en: 'University Campus', mr: 'विद्यापीठ परिसर' },
      wing: 'complex',
    }),
    [heroImg, pageData?.hero?.caption]
  );

  // Unified ordered lightbox pool (29 images: Kridabhavan + 28 enhanced PDF photos)
  const allPhotos: GalleryPhoto[] = useMemo(
    () => [heroComplexPhoto, ...boysGallery, ...girlsGallery, ...poolGallery],
    [heroComplexPhoto, boysGallery, girlsGallery, poolGallery]
  );

  // Highlight Bento photos shown in top Visual Showcase
  const bentoHighlights: GalleryPhoto[] = useMemo(() => {
    const pick = (id: string) => allPhotos.find((p) => p.id === id);
    return [
      pick('boys-running-track'),
      pick('boys-kabaddi-ground'),
      pick('boys-volleyball-ground'),
      pick('pool-panoramic-view'),
      pick('girls-badminton-courts'),
      pick('boys-kho-kho-ground'),
    ].filter(Boolean) as GalleryPhoto[];
  }, [allPhotos]);

  const activeGalleryPhotos: GalleryPhoto[] = useMemo(() => {
    if (arenaTab === 'boys') return boysGallery;
    if (arenaTab === 'girls') return girlsGallery;
    if (arenaTab === 'pool') return poolGallery;
    return [...boysGallery, ...girlsGallery, ...poolGallery];
  }, [arenaTab, boysGallery, girlsGallery, poolGallery]);

  const openLightboxById = (photoId: string) => {
    const idx = allPhotos.findIndex((p) => p.id === photoId);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, allPhotos.length]);

  const currentLightboxPhoto =
    lightboxIndex !== null ? allPhotos[lightboxIndex] || allPhotos[0] : null;

  const totalFacilityPhotos = boysGallery.length + girlsGallery.length + poolGallery.length;

  return (
    <div className="w-full min-h-screen bg-[#faf6f3] text-slate-800">
      <StudentBreadcrumb currentTitle={{ en: 'Sports & Gymnasium', mr: 'क्रीडा व व्यायामशाळा' }} />

      {/* IMAGE-CENTRIC ATHLETIC CHAMPIONSHIP HERO WITH VISUAL MOSAIC */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2d0808] via-[#6b1a14] to-[#9a281d] text-white border-b-4 border-amber-400">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>{getTxt(pageData?.hero?.badge)}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.3]">
              {getTxt(pageData?.hero?.title)}
            </h1>
            <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed max-w-2xl">
              {getTxt(aboutSport?.paragraph1)}
            </p>
            <p className="text-xs sm:text-sm text-amber-200/95 font-semibold">
              {getTxt(aboutSport?.paragraph2)}
            </p>

            {/* Compact Telemetry Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                <p className="text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                  {language === 'mr' ? 'स्थापना' : 'Est.'}
                </p>
                <p className="text-base sm:text-lg font-extrabold">{stats.established || '1969'}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                <p className="text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                  {language === 'mr' ? 'घटक' : 'Constituent'}
                </p>
                <p className="text-base sm:text-lg font-extrabold">
                  {stats.constituentColleges || '14'}{' '}
                  {language === 'mr' ? 'महाविद्यालये' : 'Colleges'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                <p className="text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                  {language === 'mr' ? 'संलग्न' : 'Affiliated'}
                </p>
                <p className="text-base sm:text-lg font-extrabold">
                  {stats.affiliatedColleges || '86'}{' '}
                  {language === 'mr' ? 'महाविद्यालये' : 'Colleges'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-400 text-slate-950">
                <p className="text-[10px] uppercase tracking-wider font-extrabold">
                  {language === 'mr' ? 'विद्यार्थी' : 'Students'} ({stats.academicYear || '2025-26'})
                </p>
                <p className="text-base sm:text-lg font-extrabold">{stats.studentStrength || '21,802'}</p>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Collage (Main Kridabhavan + 3 Quick Arena Snapshots) */}
          <div className="lg:col-span-6 space-y-3">
            <div
              onClick={() => openLightboxById('hero-kridabhavan')}
              className="group relative cursor-pointer rounded-3xl overflow-hidden border-2 border-amber-300/60 shadow-2xl"
            >
              <img
                src={heroImg}
                alt={getTxt(pageData?.hero?.caption) || 'Kridabhavan — MPKV Sports Complex'}
                className="w-full h-[250px] sm:h-[310px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 flex items-end justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    {language === 'mr' ? 'मुख्य क्रीडा संकुल' : 'Flagship Complex'}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {getTxt(pageData?.hero?.caption)}
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{allPhotos.length} {language === 'mr' ? 'छायाचित्रे' : 'Photos'}</span>
                </span>
              </div>
            </div>

            {/* 3 Hero Preview Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  id: 'boys-running-track',
                  fallback: '/media/images/students/sports/boys_running_track.jpg',
                  label: language === 'mr' ? '४०० मी. धावपट्टी' : '400m Track',
                },
                {
                  id: 'pool-entrance',
                  fallback: '/media/images/students/sports/pool_entrance.jpg',
                  label: language === 'mr' ? 'जलतरण तलाव' : 'Swimming Pool',
                },
                {
                  id: 'girls-badminton-courts',
                  fallback: '/media/images/students/sports/girls_badminton_courts.jpg',
                  label: language === 'mr' ? 'महिला क्रीडा भवन' : 'Girls Arena',
                },
              ].map((thumb) => {
                const match = allPhotos.find((p) => p.id === thumb.id);
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => openLightboxById(thumb.id)}
                    className="group relative h-24 sm:h-28 rounded-2xl overflow-hidden border border-white/25 shadow-md text-left cursor-pointer"
                  >
                    <img
                      src={match?.src || thumb.fallback}
                      alt={thumb.label}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2.5 flex items-end justify-between">
                      <span className="text-[11px] font-bold text-white leading-tight">
                        {thumb.label}
                      </span>
                      <ZoomIn className="w-3 h-3 text-amber-300 opacity-85 group-hover:opacity-100 shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-10 space-y-10">
        {/* BENTO CAMPUS SPORTS ACTION SHOWCASE */}
        {bentoHighlights.length >= 6 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Camera className="w-5 h-5 text-[#7b1d26]" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {language === 'mr'
                    ? 'क्रीडा संकुल, मैदाने व स्पर्धा दृश्ये'
                    : 'Campus Sports Arenas in Action'}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-[#6b1a14]">
                <Images className="w-3.5 h-3.5" />
                <span>
                  {totalFacilityPhotos}{' '}
                  {language === 'mr' ? 'सुधारित क्रीडा छायाचित्रे' : 'Enhanced Facility Photos'}
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Large Feature Action Photo */}
              <div
                onClick={() => openLightboxById(bentoHighlights[0].id)}
                className="md:col-span-6 lg:col-span-5 relative group cursor-pointer rounded-3xl overflow-hidden border border-stone-200 shadow-sm h-[280px] sm:h-[360px]"
              >
                <img
                  src={bentoHighlights[0].src}
                  alt={getTxt(bentoHighlights[0].title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                      {getTxt(bentoHighlights[0].tag)}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {getTxt(bentoHighlights[0].title)}
                    </h3>
                  </div>
                  <span className="p-2 rounded-full bg-white/20 text-white group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Right 5 Grid Feature Photos */}
              <div className="md:col-span-6 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {bentoHighlights.slice(1, 6).map((item, i) => (
                  <div
                    key={item.id}
                    onClick={() => openLightboxById(item.id)}
                    className={`relative group cursor-pointer rounded-2xl overflow-hidden border border-stone-200 shadow-xs ${
                      i === 4 ? 'col-span-2 sm:col-span-2 h-[170px]' : 'h-[170px]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={getTxt(item.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent p-3.5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                          {getTxt(item.tag)}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-white leading-snug truncate">
                          {getTxt(item.title)}
                        </p>
                      </div>
                      <ZoomIn className="w-3.5 h-3.5 text-white/80 group-hover:text-amber-300 shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INTERACTIVE WING VISUAL GALLERY + FACILITIES CHECKLIST */}
        <div className="bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {language === 'mr'
                  ? 'क्रीडा संकुल, व्यायामशाळा व जलतरण सुविधा छायाचित्र दालन'
                  : 'Sports Complex, Gymnasiums & Swimming Pool Gallery'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {language === 'mr'
                  ? 'प्रत्येक विभाग निवडून सुधारित छायाचित्रे मोठ्या आकारात पहा आणि मूळ PDF डाउनलोड करा.'
                  : 'Select a wing to explore enhanced facility photographs in full view and inspect official checklists.'}
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', width: 'auto' }}
            >
              <button
                type="button"
                onClick={() => setArenaTab('boys')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  arenaTab === 'boys'
                    ? 'bg-[#6b1a14] text-amber-200 border-[#6b1a14]'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5" />
                  {language === 'mr'
                    ? `मुलांची सुविधा (${boysGallery.length})`
                    : `Boys' Students (${boysGallery.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setArenaTab('girls')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  arenaTab === 'girls'
                    ? 'bg-[#6b1a14] text-amber-200 border-[#6b1a14]'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  {language === 'mr'
                    ? `मुलींची सुविधा (${girlsGallery.length})`
                    : `Girls' Students (${girlsGallery.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setArenaTab('pool')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  arenaTab === 'pool'
                    ? 'bg-[#6b1a14] text-amber-200 border-[#6b1a14]'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5" />
                  {language === 'mr'
                    ? `जलतरण तलाव (${poolGallery.length})`
                    : `Swimming Pool (${poolGallery.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setArenaTab('all')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  arenaTab === 'all'
                    ? 'bg-[#6b1a14] text-amber-200 border-[#6b1a14]'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5" />
                  {language === 'mr'
                    ? `सर्व (${totalFacilityPhotos})`
                    : `All Photos (${totalFacilityPhotos})`}
                </span>
              </button>
            </div>
          </div>

          {/* PHOTO GALLERY GRID FOR ACTIVE WING */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {activeGalleryPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => openLightboxById(photo.id)}
                className="group relative cursor-pointer rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 hover:border-[#7b1d26] shadow-xs hover:shadow-md transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={getTxt(photo.title)}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 bg-white flex items-center justify-between gap-2 border-t border-stone-100">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800 block">
                      {getTxt(photo.tag)}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {getTxt(photo.title)}
                    </h3>
                  </div>
                  <span className="shrink-0 p-1.5 rounded-lg bg-[#faf6f3] text-rose-800 group-hover:bg-[#6b1a14] group-hover:text-white transition-colors">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* WING SPECIFIC FACILITY CHECKLIST + PDF BAR */}
          <div className="rounded-2xl bg-[#faf6f3] border border-stone-200/80 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {arenaTab === 'girls'
                  ? language === 'mr'
                    ? 'मुलींची व्यायामशाळा व क्रीडा सुविधा यादी'
                    : "Girls' Students Facility Highlights"
                  : arenaTab === 'pool'
                  ? language === 'mr'
                    ? 'विद्यापीठ जलतरण तलाव संकुल'
                    : 'University Swimming Pool Facility'
                  : language === 'mr'
                  ? 'मुलांची मैदाने व व्यायामशाळा सुविधा यादी'
                  : "Boys' Students Grounds & Gymnasium Highlights"}
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                {(arenaTab === 'boys' || arenaTab === 'all') && (
                  <a
                    href={boysPhotosHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {language === 'mr' ? 'मुले व्यायामशाळा (PDF)' : "Boys' Wing (PDF)"}
                    </span>
                  </a>
                )}
                {(arenaTab === 'girls' || arenaTab === 'all') && (
                  <a
                    href={girlsPhotosHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {language === 'mr' ? 'मुली व्यायामशाळा (PDF)' : "Girls' Wing (PDF)"}
                    </span>
                  </a>
                )}
                {(arenaTab === 'pool' || arenaTab === 'all') && (
                  <a
                    href={poolPhotosHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-800 hover:bg-sky-900 text-white font-bold text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'जलतरण तलाव (PDF)' : 'Swimming Pool (PDF)'}</span>
                  </a>
                )}
              </div>
            </div>

            {arenaTab !== 'pool' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {(arenaTab === 'girls'
                  ? girlsItems
                  : arenaTab === 'all'
                  ? [...boysItems, ...girlsItems]
                  : boysItems
                ).map((it, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-2.5 rounded-xl bg-white border border-stone-200/80 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-900">{it}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* STUDENTS ACHIEVEMENTS (YEAR-WISE) & NATIONAL SERVICE SCHEME (NSS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2.5">
                <Medal className="w-5 h-5 text-amber-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  {language === 'mr' ? 'विद्यार्थ्यांचे क्रीडा यश (वर्षनिहाय)' : 'Students Achievements'}
                </h2>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                2002 – 2026 ({achievements.length} {language === 'mr' ? 'अहवाल' : 'Reports'})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {achievements.map((ach, idx) => (
                <a
                  key={ach.id}
                  href={ach.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 group ${
                    idx === 0
                      ? 'bg-gradient-to-br from-[#6b1a14] to-[#8a231b] border-[#6b1a14] text-white hover:shadow-md'
                      : 'bg-[#faf6f3] hover:bg-[#6b1a14] border-stone-200/80 text-slate-900 hover:text-white'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        idx === 0
                          ? 'text-amber-300'
                          : 'text-rose-800 group-hover:text-amber-300'
                      }`}
                    >
                      {ach.year}
                    </span>
                    <p className="text-sm font-bold leading-snug">{getTxt(ach.title)}</p>
                  </div>
                  <Download
                    className={`w-4 h-4 shrink-0 ${
                      idx === 0 ? 'text-amber-300' : 'text-rose-700 group-hover:text-white'
                    }`}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* NATIONAL SERVICE SCHEME (NSS) CARD */}
          <div className="lg:col-span-4 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md border border-emerald-700/40">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="w-4 h-4 text-emerald-300" />
                <span>{language === 'mr' ? 'विद्यार्थी सेवा व सहभाग' : 'Youth Leadership Wing'}</span>
              </div>
              <h2 className="text-2xl font-bold leading-snug">
                {getTxt(nssDoc?.title) ||
                  (language === 'mr' ? 'राष्ट्रीय सेवा योजना (NSS)' : 'National Service Scheme')}
              </h2>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठातील घटक व संलग्न महाविद्यालयांमधील राष्ट्रीय सेवा योजना (NSS) उपक्रम, शिबिरे व विद्यार्थी सहभागाचे अधिकृत विवरणपत्र.'
                  : 'Official National Service Scheme (NSS) overview covering rural outreach, special camps, community development and university unit structure.'}
              </p>
            </div>

            {nssDoc?.href && (
              <a
                href={nssDoc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors shadow-xs"
              >
                <span>
                  {language === 'mr' ? 'राष्ट्रीय सेवा योजना (PDF पहा)' : 'National Service Scheme (PDF)'}
                </span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        </div>

        {/* CIRCULARS TABLE + CONTACT OFFICERS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-rose-800" />
                <h2 className="text-xl font-bold text-slate-900">
                  {language === 'mr' ? 'क्रीडा परिपत्रके व वेळापत्रके' : 'Circulars'}
                </h2>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                {circulars.length} {language === 'mr' ? 'परिपत्रके' : 'Documents'}
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-stone-100 text-stone-700 text-xs font-bold uppercase tracking-wider border-b border-stone-200">
                    <th className="py-3 px-4 w-20 text-center">
                      {language === 'mr' ? 'अ.क्र.' : 'Sr. No.'}
                    </th>
                    <th className="py-3 px-4">{language === 'mr' ? 'शीर्षक' : 'Title'}</th>
                    <th className="py-3 px-4 w-32 text-right">
                      {language === 'mr' ? 'दस्तऐवज' : 'File'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {circulars.map((row) => (
                    <tr key={row.sr} className="hover:bg-[#faf6f3] transition-colors">
                      <td className="py-3.5 px-4 text-center font-bold text-stone-600">{row.sr}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 leading-snug">
                        {getTxt(row.title)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-[#6b1a14] text-rose-900 hover:text-white border border-rose-200 hover:border-[#6b1a14] text-xs font-bold transition-colors whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{language === 'mr' ? 'पहा / PDF' : 'View PDF'}</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#3b0d0c] text-white rounded-3xl p-6 sm:p-7 space-y-5 shadow-md">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>{language === 'mr' ? 'संपर्क — क्रीडा व विद्यार्थी कल्याण' : 'Contact'}</span>
            </div>

            <div className="space-y-3.5">
              {officers.map((off, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                  <h3 className="text-base font-bold text-white">{off.name}</h3>
                  <p className="text-xs font-semibold text-amber-200">{getTxt(off.designation)}</p>
                  <p className="text-xs text-stone-200 flex items-center gap-1.5 pt-1 font-mono">
                    <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>{off.phone}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN INTERACTIVE LIGHTBOX WITH PREV/NEXT NAVIGATION */}
      {lightboxIndex !== null && currentLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white px-1">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block">
                  {getTxt(currentLightboxPhoto.tag)} • {lightboxIndex + 1} / {allPhotos.length}
                </span>
                <h3 className="text-sm sm:text-base font-bold">
                  {getTxt(currentLightboxPhoto.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + allPhotos.length) % allPhotos.length
                  )
                }
                className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-amber-400 text-white hover:text-slate-950 transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img
                src={currentLightboxPhoto.src}
                alt={getTxt(currentLightboxPhoto.title)}
                className="w-full max-h-[78vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % allPhotos.length)}
                className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-amber-400 text-white hover:text-slate-950 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
