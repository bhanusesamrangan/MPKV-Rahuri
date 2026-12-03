'use client';

import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { AwardCertificateSlide } from '@/data/awardsCertificatesCarousel';

interface CertificateGalleryModalProps {
  isOpen: boolean;
  slides: AwardCertificateSlide[];
  activeIndex: number;
  onChangeIndex: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
}

/**
 * Fullscreen manual photo gallery modal for browsing award certificates and ceremony photos.
 */
export const CertificateGalleryModal: React.FC<CertificateGalleryModalProps> = ({
  isOpen,
  slides,
  activeIndex,
  onChangeIndex,
  onClose,
}) => {
  const { language, getBilingual } = useLanguage();
  const totalSlides = slides.length;
  const activeCert = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (!isOpen || totalSlides === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        onChangeIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
      if (event.key === 'ArrowRight') {
        onChangeIndex((prev) => (prev + 1) % totalSlides);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, totalSlides, onChangeIndex, onClose]);

  if (!isOpen || !activeCert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={getBilingual(activeCert.title)}
      className="fixed inset-0 z-[9999] bg-slate-950/92 backdrop-blur-md flex flex-col justify-between p-3 sm:p-5 gap-3"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3 px-2 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {totalSlides}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-200 font-bold text-xs shrink-0">
            {activeCert.year}
          </span>
          <span className="text-xs font-semibold text-white/80 truncate hidden sm:inline">
            {getBilingual(activeCert.issuer)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'mr' ? 'गॅलरी बंद करा' : 'Close gallery'}
          className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Large Manual Gallery Carousel Stage */}
      <div
        className="relative w-full max-w-6xl mx-auto flex-1 min-h-0 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full max-h-[64vh] rounded-2xl overflow-hidden bg-slate-900/70 border border-white/15 shadow-2xl">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full flex items-center justify-center p-2 sm:p-4 transition-all duration-500 ease-in-out ${
                  isActive
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={getBilingual(slide.title)}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl"
                />
              </div>
            );
          })}
        </div>

        {/* Manual Prev / Next Arrows */}
        <button
          type="button"
          onClick={() => onChangeIndex((prev) => (prev - 1 + totalSlides) % totalSlides)}
          aria-label={language === 'mr' ? 'मागील प्रमाणपत्र' : 'Previous certificate'}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/80 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/25 flex items-center justify-center transition-all shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => onChangeIndex((prev) => (prev + 1) % totalSlides)}
          aria-label={language === 'mr' ? 'पुढील प्रमाणपत्र' : 'Next certificate'}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/80 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/25 flex items-center justify-center transition-all shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Info Panel + Thumbnail Filmstrip */}
      <div
        className="w-full max-w-5xl mx-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 sm:px-6 py-3 space-y-2.5 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] font-bold text-amber-300 uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300 shrink-0" />
            <span>{activeCert.year}</span>
            <span className="text-emerald-200/70">·</span>
            <span className="break-words">{getBilingual(activeCert.issuer)}</span>
          </div>

          <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
            {getBilingual(activeCert.title)}
          </h3>

          <p className="text-xs text-emerald-100/90 leading-relaxed">
            {getBilingual(activeCert.details)}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5">
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Select certificate ${idx + 1}: ${slide.title.en}`}
                className={`relative shrink-0 w-14 h-11 rounded-lg overflow-hidden border transition-all cursor-pointer bg-slate-900 ${
                  isSelected
                    ? 'ring-2 ring-amber-400 border-amber-300 scale-105 opacity-100'
                    : 'border-white/20 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={slide.src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
