'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  Sprout,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  EXTRACTED_VARIETY_PHOTOS,
  VarietyPhotoItem,
} from '@/data/varietyPhotosData';

export interface VarietySlideItem {
  cropEn: string;
  cropMr: string;
  category: string;
  varietiesCategory: string;
  varietySr: string;
  varieties: string;
  descEn: string;
  descMr?: string;
}

interface VarietiesHeaderSliderProps {
  varieties?: VarietySlideItem[];
}

const CROP_LABELS_MR: Record<string, string> = {
  Sorghum: 'ज्वारी',
  Wheat: 'गहू',
  Maize: 'मका',
  'Nutri Cereals': 'पौष्टिक तृणधान्य',
  Pulses: 'कडधान्य',
  Oilseeds: 'गळित धान्ये',
  Sugarcane: 'ऊस',
  Cotton: 'कापूस',
  Fodder: 'चारा पिके',
  Vegetable: 'भाजीपाला',
  'Turmeric & Betelvine': 'हळद व नागवेल',
  Flower: 'फुलपिके',
  Fruit: 'फळपिके',
  'Pearlmillet & Rice': 'बाजरी व भात',
};

const CROP_ORDER = [
  'Sorghum',
  'Wheat',
  'Maize',
  'Nutri Cereals',
  'Pulses',
  'Oilseeds',
  'Sugarcane',
  'Cotton',
  'Fodder',
  'Vegetable',
  'Turmeric & Betelvine',
  'Flower',
  'Fruit',
  'Pearlmillet & Rice',
];

function toMrDigits(num: number | string): string {
  return String(num).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);
}

function interleaveByCategory(items: VarietyPhotoItem[]): VarietyPhotoItem[] {
  const buckets = new Map<string, VarietyPhotoItem[]>();
  for (const item of items) {
    const arr = buckets.get(item.category);
    if (arr) arr.push(item);
    else buckets.set(item.category, [item]);
  }
  const orderedQueues = CROP_ORDER.map((c) => buckets.get(c) || []).filter(
    (q) => q.length > 0
  );
  const result: VarietyPhotoItem[] = [];
  let depth = 0;
  let added = true;
  while (added) {
    added = false;
    for (const q of orderedQueues) {
      if (depth < q.length) {
        result.push(q[depth]);
        added = true;
      }
    }
    depth += 1;
  }
  return result;
}

export const VarietiesHeaderSlider: React.FC<VarietiesHeaderSliderProps> = () => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [activePhoto, setActivePhoto] = useState<VarietyPhotoItem | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tabsScrollRef = useRef<HTMLDivElement | null>(null);
  const subPixelRef = useRef<number>(0);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ isDown: false, startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Enable smooth vertical-wheel to horizontal scrolling on crop variety tabs
  useEffect(() => {
    const el = tabsScrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
        if (el.scrollWidth > el.clientWidth) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
        }
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const interleavedAll = useMemo(
    () => interleaveByCategory(EXTRACTED_VARIETY_PHOTOS),
    []
  );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of EXTRACTED_VARIETY_PHOTOS) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return CROP_ORDER.filter((c) => counts.has(c)).map((c) => ({
      key: c,
      labelEn: c,
      labelMr: CROP_LABELS_MR[c] || c,
      count: counts.get(c) || 0,
    }));
  }, []);

  const basePhotos = useMemo(() => {
    if (selectedCategory === 'all') return interleavedAll;
    return EXTRACTED_VARIETY_PHOTOS.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory, interleavedAll]);

  // Append a short tail slice so continuous marquee wraps invisibly
  const cloneTailCount = basePhotos.length > 3 ? Math.min(4, basePhotos.length) : 0;
  const displayPhotos = useMemo(() => {
    if (cloneTailCount === 0) return basePhotos;
    return [...basePhotos, ...basePhotos.slice(0, cloneTailCount)];
  }, [basePhotos, cloneTailCount]);

  // Reset horizontal position when crop filter changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
    subPixelRef.current = 0;
    setIsHovered(false);
  }, [selectedCategory]);

  // Continuous smooth horizontal scroll via requestAnimationFrame
  useEffect(() => {
    if (isPaused || isHovered || activePhoto || basePhotos.length <= 1) {
      return;
    }
    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 38;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const scroller = scrollRef.current;
      const track = trackRef.current;
      if (scroller && track && !dragStateRef.current.isDown) {
        subPixelRef.current += dt * SPEED_PX_PER_SEC;
        if (subPixelRef.current >= 1) {
          const step = Math.floor(subPixelRef.current);
          subPixelRef.current -= step;
          scroller.scrollLeft += step;

          if (cloneTailCount > 0 && track.children.length > basePhotos.length) {
            const firstEl = track.children[0] as HTMLElement;
            const cloneStartEl = track.children[basePhotos.length] as HTMLElement;
            const cycleWidth = cloneStartEl.offsetLeft - firstEl.offsetLeft;
            if (cycleWidth > 0 && scroller.scrollLeft >= cycleWidth) {
              scroller.scrollLeft -= cycleWidth;
            }
          } else {
            const maxScroll = scroller.scrollWidth - scroller.clientWidth;
            if (maxScroll > 0 && scroller.scrollLeft >= maxScroll - 1) {
              scroller.scrollLeft = 0;
            }
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isHovered, activePhoto, basePhotos.length, cloneTailCount]);

  // Close lightbox on Escape, navigate on ArrowLeft / ArrowRight
  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = basePhotos.findIndex((p) => p.id === activePhoto.id);
        if (idx === -1) return;
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + delta + basePhotos.length) % basePhotos.length;
        setActivePhoto(basePhotos[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto, basePhotos]);

  const scrollStep = (direction: -1 | 1) => {
    const scroller = scrollRef.current;
    const track = trackRef.current;
    if (!scroller || !track || track.children.length === 0) return;

    const firstEl = track.children[0] as HTMLElement;
    const stepWidth = Math.max(180, firstEl.offsetWidth + 12);

    if (direction === -1 && scroller.scrollLeft <= 4 && cloneTailCount > 0 && track.children.length > basePhotos.length) {
      const cloneStartEl = track.children[basePhotos.length] as HTMLElement;
      scroller.scrollLeft = cloneStartEl.offsetLeft - firstEl.offsetLeft;
    }

    scroller.scrollBy({ left: direction * stepWidth, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX,
      startScrollLeft: scroller.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const scroller = scrollRef.current;
    if (!scroller || !dragStateRef.current.isDown) return;
    const dx = e.pageX - dragStateRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragStateRef.current.moved = true;
      scroller.scrollLeft = dragStateRef.current.startScrollLeft - dx;
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.isDown = false;
  };

  const scrollTabs = (direction: -1 | 1) => {
    tabsScrollRef.current?.scrollBy({ left: direction * 180, behavior: 'smooth' });
  };

  const activeModalIndex = activePhoto
    ? basePhotos.findIndex((p) => p.id === activePhoto.id)
    : -1;

  return (
    <>
      <div
        className="w-full rounded-2xl overflow-hidden bg-gradient-to-br from-black/45 via-[#082c1b]/85 to-black/40 backdrop-blur-md border border-amber-300/35 shadow-2xl"
        onMouseLeave={handlePointerUp}
      >
        {/* Top Header Bar */}
        <div className="px-4 py-2.5 bg-black/35 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-300 min-w-0">
            <Sprout className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {language === 'mr'
                ? 'मफुकृविने विकसित केलेले प्रमुख वाण'
                : 'Prominent Varieties Released by MPKV'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-semibold text-white/85 tabular-nums">
              {language === 'mr'
                ? `${toMrDigits(basePhotos.length)} वाण छायाचित्रे`
                : `${basePhotos.length} Varieties`}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              title={
                isPaused
                  ? language === 'mr'
                    ? 'स्क्रोल सुरू करा'
                    : 'Resume Scroll'
                  : language === 'mr'
                  ? 'थांबवा'
                  : 'Pause Scroll'
              }
              aria-label={isPaused ? 'Resume auto scroll' : 'Pause auto scroll'}
              className="w-6 h-6 rounded-md bg-white/10 hover:bg-amber-400/25 border border-white/15 flex items-center justify-center text-white/85 hover:text-amber-200 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3 h-3" />
              ) : (
                <Pause className="w-3 h-3" />
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollStep(-1)}
              aria-label="Scroll varieties left"
              className="w-6 h-6 rounded-md bg-white/10 hover:bg-amber-400/25 border border-white/15 flex items-center justify-center text-white/85 hover:text-amber-200 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollStep(1)}
              aria-label="Scroll varieties right"
              className="w-6 h-6 rounded-md bg-white/10 hover:bg-amber-400/25 border border-white/15 flex items-center justify-center text-white/85 hover:text-amber-200 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Crop Category Filter Pills (Horizontal Scrollable) */}
        <div className="px-2 py-1.5 bg-black/25 border-b border-white/10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTabs(-1)}
            aria-label="Scroll variety tabs left"
            className="w-5 h-5 rounded-full bg-white/10 hover:bg-amber-400/25 border border-white/15 flex items-center justify-center text-white/80 hover:text-amber-200 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>

          <div
            ref={tabsScrollRef}
            className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin] [scrollbar-color:rgba(251,191,36,0.45)_transparent] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-amber-300/40"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-amber-400 text-[#072617] shadow-sm'
                  : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
              }`}
            >
              {language === 'mr'
                ? `सर्व (${toMrDigits(EXTRACTED_VARIETY_PHOTOS.length)})`
                : `All (${EXTRACTED_VARIETY_PHOTOS.length})`}
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-[#072617] shadow-sm'
                      : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {language === 'mr'
                    ? `${cat.labelMr} (${toMrDigits(cat.count)})`
                    : `${cat.labelEn} (${cat.count})`}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTabs(1)}
            aria-label="Scroll variety tabs right"
            className="w-5 h-5 rounded-full bg-white/10 hover:bg-amber-400/25 border border-white/15 flex items-center justify-center text-white/80 hover:text-amber-200 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Smooth Scrolling Variety Photos Showcase with Captions */}
        <div className="relative px-3 py-3">
          <div
            ref={scrollRef}
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            className="overflow-x-auto select-none cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div ref={trackRef} className="flex items-stretch gap-3 w-max">
              {displayPhotos.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={() => {
                    if (!dragStateRef.current.moved) {
                      setActivePhoto(item);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePhoto(item);
                    }
                  }}
                  className="group w-[176px] sm:w-[188px] shrink-0 rounded-xl overflow-hidden bg-[#062114]/90 border border-white/15 hover:border-amber-300/60 shadow-md transition-all flex flex-col cursor-pointer"
                >
                  {/* Clean Extracted Variety Photo */}
                  <div className="relative h-[126px] sm:h-[134px] w-full bg-black/50 overflow-hidden">
                    <img
                      src={item.image}
                      alt={language === 'mr' ? item.captionMr : item.caption}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-black/65 text-white flex items-center justify-center backdrop-blur-sm">
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>

                  {/* Photo Caption Below Image */}
                  <div className="px-2.5 py-2 flex-1 flex flex-col justify-between gap-1 bg-gradient-to-b from-[#0a2f1d]/95 to-[#062013]">
                    <div className="flex items-center justify-between gap-1.5 text-[9.5px] font-semibold uppercase tracking-wider text-emerald-300/90">
                      <span className="truncate">
                        {language === 'mr'
                          ? CROP_LABELS_MR[item.category] || item.category
                          : item.category}
                      </span>
                      {item.releaseYear && (
                        <span className="text-amber-300/90 shrink-0 tabular-nums">
                          {language === 'mr'
                            ? item.releaseYearMr || item.releaseYear
                            : item.releaseYear}
                        </span>
                      )}
                    </div>

                    <p
                      title={language === 'mr' ? item.captionMr : item.caption}
                      className="text-[11.5px] font-semibold leading-snug text-white line-clamp-2 min-h-[32px]"
                    >
                      {language === 'mr' ? item.captionMr : item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal for Full Variety Photo + Details */}
      {mounted &&
        activePhoto &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={language === 'mr' ? activePhoto.captionMr : activePhoto.caption}
          >
            <div
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[#0a2c1b] border border-amber-300/40 shadow-2xl text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-3 bg-black/40 border-b border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <span>
                      {language === 'mr'
                        ? CROP_LABELS_MR[activePhoto.category] ||
                          activePhoto.category
                        : activePhoto.category}
                    </span>
                    {activePhoto.releaseYear && (
                      <span className="text-white/70">
                        • {language === 'mr' ? 'प्रसारण वर्ष' : 'Released'}:{' '}
                        {language === 'mr'
                          ? activePhoto.releaseYearMr || activePhoto.releaseYear
                          : activePhoto.releaseYear}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white truncate mt-0.5">
                    {language === 'mr' ? activePhoto.captionMr : activePhoto.caption}
                  </h3>
                  <p className="text-xs text-white/65 truncate">
                    {language === 'mr' ? activePhoto.caption : activePhoto.captionMr}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black/60 flex items-center justify-center p-3 max-h-[62vh]">
                <img
                  src={activePhoto.image}
                  alt={language === 'mr' ? activePhoto.captionMr : activePhoto.caption}
                  className="max-h-[56vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
                />

                {basePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prev =
                          (activeModalIndex - 1 + basePhotos.length) %
                          basePhotos.length;
                        setActivePhoto(basePhotos[prev]);
                      }}
                      aria-label="Previous variety"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 flex items-center justify-center text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next =
                          (activeModalIndex + 1) % basePhotos.length;
                        setActivePhoto(basePhotos[next]);
                      }}
                      aria-label="Next variety"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 flex items-center justify-center text-white cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-4 py-3 bg-black/40 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-emerald-100/90">
                  {(language === 'mr'
                    ? activePhoto.productivityMr || activePhoto.productivity
                    : activePhoto.productivity) ? (
                    <span>
                      <strong className="text-amber-300">
                        {language === 'mr' ? 'उत्पादकता:' : 'Productivity:'}
                      </strong>{' '}
                      {language === 'mr'
                        ? activePhoto.productivityMr || activePhoto.productivity
                        : activePhoto.productivity}
                    </span>
                  ) : (
                    <span className="text-white/70">
                      {language === 'mr'
                        ? `${toMrDigits(activeModalIndex + 1)} / ${toMrDigits(basePhotos.length)}`
                        : `${activeModalIndex + 1} / ${basePhotos.length}`}
                    </span>
                  )}
                </div>

                <Link
                  href={`/research/varieties?category=${activePhoto.varietiesCategory}#variety-${activePhoto.varietySr}`}
                  onClick={() => setActivePhoto(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#072617] font-bold transition-colors"
                >
                  <span>
                    {language === 'mr'
                      ? 'वाण माहितीपत्रक उघडा'
                      : 'Open Variety Bulletin'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
