'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HeroCarouselProps {
  slides: any[];
}

// Helper to ensure English text is consistently formatted in Camel / Title Case
const toCamelCaseTitle = (str: string): string => {
  if (!str) return '';
  const acronyms = new Set(['MPKV', 'ICAR', 'NCC', 'PGI', 'AICRP', 'ATIC', 'MOU', 'M.SC.', 'M.TECH.', 'PH.D.', 'D.SC.', '₹25']);
  return str
    .split(' ')
    .map((word) => {
      const clean = word.replace(/[^a-zA-Z.]/g, '').toUpperCase();
      if (acronyms.has(clean)) return word;
      if (word.length <= 1) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
};

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides }) => {
  const { language, getBilingual } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideDuration = 5000;

  useEffect(() => {
    if (isPaused || !slides.length) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, slideDuration);
    return () => clearInterval(timer);
  }, [currentSlide, isPaused, slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentSlide] || {};
  const rawTitleEn = typeof activeSlide?.title === 'object' ? activeSlide.title?.en : activeSlide?.title || '';
  const rawTitleMr = typeof activeSlide?.title === 'object' ? activeSlide.title?.mr : activeSlide?.title || '';

  const titleEn = toCamelCaseTitle(rawTitleEn);
  const titleMr = rawTitleMr || '';

  // Show only selected language text at a time per user preference
  const currentTitle = language === 'en' ? (titleEn || titleMr) : (titleMr || titleEn);

  return (
    <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] my-3 sm:my-4 md:my-5 select-none">
      {/* Proportionally Calibrated Floating Canvas with Viewport Balancing (+50px elevated height) */}
      <div
        className="relative w-full h-[calc(38vh+50px)] sm:h-[calc(46vh+50px)] md:h-[calc(52vh+50px)] lg:h-[calc(58vh+50px)] xl:h-[calc(62vh+50px)] min-h-[290px] sm:min-h-[370px] md:min-h-[430px] lg:min-h-[470px] max-h-[610px] rounded-2xl sm:rounded-3xl lg:rounded-[2rem] overflow-hidden bg-slate-900 shadow-[0_12px_45px_rgba(15,23,42,0.08)] border border-slate-200/80 group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Full-Bleed Scenic Photography */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={activeSlide?.image}
              alt={getBilingual(activeSlide?.title)}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Top-Right Minimal Slide Counter & Play/Pause Control */}
        <div className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 flex items-center gap-1.5 sm:gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-medium tracking-wide">
            <span className="text-amber-300 font-semibold">{String(currentSlide + 1).padStart(2, '0')}</span>
            <span className="text-white/40">/</span>
            <span className="text-white/70">{String(slides.length).padStart(2, '0')}</span>
          </div>
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-full bg-black/45 hover:bg-black/70 text-white/85 hover:text-white backdrop-blur-md border border-white/20 transition-all"
            title={isPaused ? (language === 'mr' ? 'सुरू करा' : 'Play') : (language === 'mr' ? 'थांबवा' : 'Pause')}
            aria-label={isPaused ? (language === 'mr' ? 'सुरू करा' : 'Play') : (language === 'mr' ? 'थांबवा' : 'Pause')}
          >
            {isPaused ? <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
          </button>
        </div>

        {/* Symmetric Bottom Bar Over Bottom Padding (Prev Left + Centered Single-Line Caption + Next Right) */}
        <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-4 z-20 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 sm:gap-4 pointer-events-none">
          {/* Previous Button (Fixed Left) */}
          <button
            onClick={handlePrev}
            className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md border border-white/20 hover:border-amber-300/60 transition-all active:scale-95 pointer-events-auto shadow-md"
            aria-label={language === 'mr' ? 'मागील छायाचित्र' : 'Previous Slide'}
            title={language === 'mr' ? 'मागील छायाचित्र' : 'Previous Slide'}
          >
            <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          {/* Center-Aligned Single-Line Caption Capsule */}
          <div className="min-w-0 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                title={currentTitle}
                className="inline-flex max-w-full items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/20 text-white shadow-lg pointer-events-auto"
              >
                <h2 className="text-xs sm:text-sm md:text-[15px] lg:text-base font-semibold text-white/95 text-center leading-tight drop-shadow-sm truncate">
                  {currentTitle}
                </h2>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button (Fixed Right) */}
          <button
            onClick={handleNext}
            className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md border border-white/20 hover:border-amber-300/60 transition-all active:scale-95 pointer-events-auto shadow-md"
            aria-label={language === 'mr' ? 'पुढील छायाचित्र' : 'Next Slide'}
            title={language === 'mr' ? 'पुढील छायाचित्र' : 'Next Slide'}
          >
            <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>

        {/* Thin Delicate Progress Line at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/15 z-20">
          <motion.div
            key={currentSlide}
            initial={{ width: '0%' }}
            animate={{ width: isPaused ? '0%' : '100%' }}
            transition={{ duration: slideDuration / 1000, ease: 'linear' }}
            className="h-full bg-amber-400"
          />
        </div>
      </div>
    </section>
  );
};
