'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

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
  varieties: VarietySlideItem[];
}

const CATEGORY_BADGES: Record<string, { en: string; mr: string; classes: string }> = {
  cash: {
    en: 'Cash Crops',
    mr: 'नगदी पिके',
    classes: 'bg-amber-400/20 text-amber-200 border-amber-300/40',
  },
  cereals: {
    en: 'Cereals',
    mr: 'तृणधान्ये',
    classes: 'bg-lime-400/20 text-lime-200 border-lime-300/40',
  },
  pulses: {
    en: 'Pulses',
    mr: 'कडधान्ये',
    classes: 'bg-orange-400/20 text-orange-200 border-orange-300/40',
  },
  oilseeds: {
    en: 'Oilseeds',
    mr: 'गळीतधान्ये',
    classes: 'bg-yellow-400/20 text-yellow-200 border-yellow-300/40',
  },
  vegetables: {
    en: 'Vegetables',
    mr: 'भाजीपाला',
    classes: 'bg-emerald-400/20 text-emerald-200 border-emerald-300/40',
  },
  fruits: {
    en: 'Fruits',
    mr: 'फळपिके',
    classes: 'bg-rose-400/20 text-rose-200 border-rose-300/40',
  },
  flowers: {
    en: 'Flowers',
    mr: 'फुलपिके',
    classes: 'bg-pink-400/20 text-pink-200 border-pink-300/40',
  },
};

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0.35,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0.35,
  }),
};

export const VarietiesHeaderSlider: React.FC<VarietiesHeaderSliderProps> = ({ varieties }) => {
  const { language } = useLanguage();
  const total = varieties.length;

  // Monotonic step key guarantees forward wrapping (17 -> 1) always glides forward smoothly without reversing
  const [[step, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeIndex = total > 0 ? ((step % total) + total) % total : 0;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setSlideState(([prevStep]) => [prevStep + 1, 1]);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setSlideState(([prevStep]) => [prevStep - 1, -1]);
  }, [total]);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      if (total <= 1) return;
      setSlideState(([prevStep]) => {
        const currentIdx = ((prevStep % total) + total) % total;
        if (targetIdx === currentIdx) return [prevStep, 1];
        const forwardDelta = (targetIdx - currentIdx + total) % total;
        const backwardDelta = (currentIdx - targetIdx + total) % total;
        if (forwardDelta <= backwardDelta) {
          return [prevStep + forwardDelta, 1];
        }
        return [prevStep - backwardDelta, -1];
      });
    },
    [total]
  );

  useEffect(() => {
    if (!isAutoPlaying || isHovered || total <= 1) return;
    const timer = setInterval(goNext, 4200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, total, goNext]);

  if (total === 0) return null;

  const current = varieties[activeIndex] || varieties[0];
  const nextItem = varieties[(activeIndex + 1) % total];
  const badgeCfg = CATEGORY_BADGES[current.category] || {
    en: current.category,
    mr: current.category,
    classes: 'bg-white/15 text-emerald-100 border-white/25',
  };
  const varietyChips = current.varieties
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-2xl bg-gradient-to-br from-black/40 via-[#082c1b]/80 to-black/35 backdrop-blur-md border border-amber-300/35 shadow-xl overflow-hidden text-white"
      aria-roledescription="carousel"
      aria-label={language === 'mr' ? 'मफुकृविने विकसित केलेले प्रमुख वाण' : 'Prominent Varieties Released by MPKV'}
    >
      {/* Top Bar: Title + Manual Controls */}
      <div className="px-4 py-2.5 bg-black/30 border-b border-white/10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-300 min-w-0">
          <Sprout className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {language === 'mr' ? 'मफुकृविने विकसित केलेले प्रमुख वाण' : 'Prominent Varieties Released by MPKV'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] font-mono text-emerald-100/85 px-1.5">
            {activeIndex + 1}/{total}
          </span>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-white transition-colors cursor-pointer"
            title={
              isAutoPlaying
                ? language === 'mr'
                  ? 'ऑटो-स्क्रोल थांबवा'
                  : 'Pause auto-scroll'
                : language === 'mr'
                ? 'ऑटो-स्क्रोल सुरू करा'
                : 'Resume auto-scroll'
            }
            aria-label={isAutoPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
          >
            {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={goPrev}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-amber-400 hover:text-slate-950 text-white transition-colors cursor-pointer"
            title={language === 'mr' ? 'मागील वाण' : 'Previous variety'}
            aria-label="Previous variety"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={goNext}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-amber-400 hover:text-slate-950 text-white transition-colors cursor-pointer"
            title={language === 'mr' ? 'पुढील वाण' : 'Next variety'}
            aria-label="Next variety"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Smooth Progress Indicator */}
      <div className="w-full h-0.5 bg-white/10">
        <div
          className="h-full bg-amber-400 transition-all duration-700 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Infinite Continuous Slide Viewport */}
      <div className="relative overflow-hidden w-full h-[182px] sm:h-[172px]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={step}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.95, ease: [0.25, 0.8, 0.25, 1] },
              opacity: { duration: 0.65, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 shadow-2xs">
                    <Sparkles className="w-3 h-3" />
                    {language === 'mr' ? current.cropMr : current.cropEn}
                  </span>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${badgeCfg.classes}`}>
                    <Tag className="w-2.5 h-2.5" />
                    {language === 'mr' ? badgeCfg.mr : badgeCfg.en}
                  </span>
                </div>

                {nextItem && (
                  <button
                    type="button"
                    onClick={goNext}
                    className="text-[10.5px] font-semibold text-emerald-200/80 hover:text-amber-300 transition-colors cursor-pointer hidden sm:inline-flex items-center gap-1"
                  >
                    <span>
                      {language === 'mr' ? 'पुढील:' : 'Next:'}{' '}
                      {language === 'mr' ? nextItem.cropMr : nextItem.cropEn}
                    </span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Highlighted Cultivar Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                {varietyChips.map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-lg bg-white/12 border border-white/20 text-xs sm:text-[13px] font-bold text-amber-200 font-serif leading-none"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <p className="text-xs text-emerald-50/90 leading-relaxed line-clamp-2">
                {language === 'mr' && current.descMr ? current.descMr : current.descEn}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Bar: Interactive Dot Handles + Explore Link */}
      <div className="px-4 py-2.5 bg-black/25 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 flex-wrap" role="tablist" aria-label="Variety slides">
          {varieties.map((v, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              title={`${language === 'mr' ? v.cropMr : v.cropEn}: ${v.varieties}`}
              aria-label={`Slide ${idx + 1}: ${v.cropEn}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-5 bg-amber-400'
                  : 'w-1.5 bg-white/30 hover:bg-white/65'
              }`}
            />
          ))}
        </div>

        <Link
          href={`/research/varieties?category=${current.varietiesCategory}#variety-${current.varietySr}`}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200 transition-colors shrink-0"
        >
          <span>{language === 'mr' ? 'वाण तपशील पहा' : 'Explore Crop Gazette'}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
