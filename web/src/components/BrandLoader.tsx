'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface BrandLoaderProps {
  fullscreen?: boolean;
  fadingOut?: boolean;
  statusText?: string;
}

/**
 * Aesthetic brand loader centered around the official MPKV Rahuri seal.
 */
export const BrandLoader: React.FC<BrandLoaderProps> = ({
  fullscreen = true,
  fadingOut = false,
  statusText,
}) => {
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const universityTitle = isMr
    ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी'
    : 'Mahatma Phule Krishi Vidyapeeth, Rahuri';

  const subtitle = isMr
    ? 'अन्नं बहु कुर्वीत • स्थापना १९६९'
    : 'State Agricultural University • Est. 1969';

  const loadingMessage =
    statusText || (isMr ? 'विद्यापीठ पोर्टल लोड होत आहे...' : 'Loading University Portal...');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={loadingMessage}
      className={`no-print flex flex-col items-center justify-center select-none overflow-hidden transition-all duration-500 ease-out ${
        fullscreen
          ? `fixed inset-0 z-[99999] bg-[#faf9f6]/96 backdrop-blur-md ${
              fadingOut ? 'opacity-0 scale-[1.015] pointer-events-none' : 'opacity-100 scale-100'
            }`
          : 'relative w-full min-h-[60vh] bg-[#faf9f6] py-16 px-4'
      }`}
    >
      {/* Subtle Ambient Heritage Glows */}
      <div className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl" />

      <div className="relative flex flex-col items-center text-center px-6 max-w-md">
        {/* Concentric Botanical & Gold Emblem Rings */}
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
          {/* Soft Breathing Aura */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-amber-400/20 to-emerald-400/15 blur-xl animate-pulse" />

          {/* Outer Counter-Clockwise Dotted Gold Heritage Ring */}
          <svg
            viewBox="0 0 160 160"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full animate-mpkv-orbit-ccw"
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="#d97706"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="3 7"
              strokeLinecap="round"
            />
          </svg>

          {/* Primary Smooth Orbital Gradient Arc */}
          <svg
            viewBox="0 0 160 160"
            aria-hidden="true"
            className="absolute inset-1.5 w-[calc(100%-12px)] h-[calc(100%-12px)] animate-mpkv-orbit-cw"
          >
            <defs>
              <linearGradient id="mpkvLoaderArc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#185226" />
                <stop offset="55%" stopColor="#059669" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#e7e5e4"
              strokeWidth="2.5"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="url(#mpkvLoaderArc)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="135 305"
            />
          </svg>

          {/* Upright Crisp Main University Logo Medallion */}
          <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-xl ring-1 ring-stone-200/90 p-1.5 flex items-center justify-center">
            <img
              src="/media/logos/Logo.png"
              alt="MPKV Rahuri Emblem"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Institutional Typography */}
        <div className="mt-5 space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug">
            {universityTitle}
          </h2>
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800/90">
            {subtitle}
          </p>
        </div>

        {/* Sleek Animated Emerald-Gold Progress Bar */}
        <div className="mt-4 w-48 sm:w-56 h-1.5 rounded-full bg-stone-200/90 overflow-hidden shadow-inner">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#185226] via-emerald-500 to-amber-500 animate-mpkv-shimmer" />
        </div>

        <span className="mt-2.5 text-[11px] font-medium text-stone-500">
          {loadingMessage}
        </span>
      </div>
    </div>
  );
};

/**
 * Initial portal preloader shown on page open/refresh and dissolved once the document is ready.
 */
export const SitePreloader: React.FC = () => {
  const [fadingOut, setFadingOut] = useState(false);
  const [mountedVisible, setMountedVisible] = useState(true);

  useEffect(() => {
    let fadeTimer: number | undefined;
    let unmountTimer: number | undefined;
    let finished = false;

    const triggerDismiss = () => {
      if (finished) return;
      finished = true;
      // Give the entrance ring one smooth beat before dissolving cleanly
      fadeTimer = window.setTimeout(() => {
        setFadingOut(true);
        unmountTimer = window.setTimeout(() => {
          setMountedVisible(false);
        }, 450);
      }, 420);
    };

    if (document.readyState === 'complete') {
      triggerDismiss();
    } else {
      window.addEventListener('load', triggerDismiss, { once: true });
    }

    // Safety ceiling so slow external resources never hold the splash longer than ~1.4s
    const safetyTimer = window.setTimeout(triggerDismiss, 1300);

    return () => {
      window.removeEventListener('load', triggerDismiss);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!mountedVisible) return null;

  return <BrandLoader fullscreen fadingOut={fadingOut} />;
};
