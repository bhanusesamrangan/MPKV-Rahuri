'use client';

import React from 'react';
import {
  Microscope,
  Sparkles,
  Building,
  Target,
  FileText,
  Compass,
  Sprout,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Award,
  Layers,
  MapPin,
  Calendar
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type ResearchHeroTheme =
  | 'glance'          // Deep Emerald & Gold
  | 'profile'         // Executive Midnight Navy & Cobalt
  | 'thrust'          // Teal & High-Tech Amber
  | 'review'          // Teal & Emerald Statutory Governance
  | 'aicrp'           // Forest Green & Mint
  | 'state-schemes'   // Sapphire & Azure
  | 'funded-projects' // Royal Purple & Gold
  | 'zones'           // Earth & Terracotta
  | 'varieties'       // Amber & Crop Green
  | 'recommendations' // Cyan & Emerald Advisory
  | 'implements'      // Blueprint Slate & Cobalt
  | 'patents';        // Regal Bronze & Gold

interface QuickChip {
  label: string;
  icon?: React.ElementType;
}

interface ResearchHeroProps {
  title: { en: string; mr: string } | string;
  subtitle?: { en: string; mr: string } | string;
  badge?: { en: string; mr: string } | string;
  theme?: ResearchHeroTheme;
  quickChips?: QuickChip[];
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
}

interface ThemeConfig {
  bgGradient: string;
  borderBottom: string;
  pattern: string;
  glow1: string;
  glow2: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  badgeIcon: React.ElementType;
  subtitleText: string;
  chipIconColor: string;
}

const THEME_CONFIGS: Record<ResearchHeroTheme, ThemeConfig> = {
  glance: {
    bgGradient: 'from-[#0c4a2e] via-[#125c3a] to-[#197248]',
    borderBottom: 'border-amber-400',
    pattern: 'bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:16px_16px]',
    glow1: 'bg-amber-400/20',
    glow2: 'bg-emerald-400/15',
    badgeBg: 'bg-amber-400/20',
    badgeText: 'text-amber-200',
    badgeBorder: 'border-amber-400/40',
    badgeIcon: Microscope,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-amber-300'
  },
  profile: {
    bgGradient: 'from-[#0f4f33] via-[#156341] to-[#1c7850]',
    borderBottom: 'border-yellow-400',
    pattern: 'bg-[radial-gradient(#fde047_1px,transparent_1px)] [background-size:20px_20px]',
    glow1: 'bg-yellow-300/20',
    glow2: 'bg-emerald-400/15',
    badgeBg: 'bg-yellow-400/20',
    badgeText: 'text-yellow-100',
    badgeBorder: 'border-yellow-300/40',
    badgeIcon: Building,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-yellow-300'
  },
  thrust: {
    bgGradient: 'from-[#0d4a44] via-[#115e56] to-[#177268]',
    borderBottom: 'border-amber-400',
    pattern: 'bg-[radial-gradient(#5eead4_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-teal-400/15',
    glow2: 'bg-amber-400/20',
    badgeBg: 'bg-teal-400/20',
    badgeText: 'text-teal-100',
    badgeBorder: 'border-teal-300/40',
    badgeIcon: Target,
    subtitleText: 'text-teal-50/95',
    chipIconColor: 'text-yellow-300'
  },
  review: {
    bgGradient: 'from-[#114a30] via-[#18603f] to-[#1f754d]',
    borderBottom: 'border-yellow-400',
    pattern: 'bg-[radial-gradient(#6ee7b7_1px,transparent_1px)] [background-size:20px_20px]',
    glow1: 'bg-emerald-400/15',
    glow2: 'bg-yellow-400/20',
    badgeBg: 'bg-emerald-400/20',
    badgeText: 'text-emerald-100',
    badgeBorder: 'border-emerald-300/40',
    badgeIcon: Calendar,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-amber-300'
  },
  aicrp: {
    bgGradient: 'from-[#194d23] via-[#21632d] to-[#2a7a38]',
    borderBottom: 'border-lime-400',
    pattern: 'bg-[radial-gradient(#86efac_1px,transparent_1px)] [background-size:16px_16px]',
    glow1: 'bg-emerald-400/15',
    glow2: 'bg-yellow-400/20',
    badgeBg: 'bg-lime-400/20',
    badgeText: 'text-lime-100',
    badgeBorder: 'border-lime-300/40',
    badgeIcon: Layers,
    subtitleText: 'text-green-50/95',
    chipIconColor: 'text-lime-300'
  },
  'state-schemes': {
    bgGradient: 'from-[#0d543c] via-[#13694c] to-[#1a7d5c]',
    borderBottom: 'border-orange-400',
    pattern: 'bg-[radial-gradient(#fdba74_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-orange-400/20',
    glow2: 'bg-amber-300/20',
    badgeBg: 'bg-orange-400/20',
    badgeText: 'text-orange-100',
    badgeBorder: 'border-orange-300/40',
    badgeIcon: ShieldCheck,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-amber-300'
  },
  'funded-projects': {
    bgGradient: 'from-[#125233] via-[#186640] to-[#1f7b4e]',
    borderBottom: 'border-yellow-300',
    pattern: 'bg-[radial-gradient(#fde047_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-yellow-300/20',
    glow2: 'bg-amber-400/20',
    badgeBg: 'bg-yellow-300/20',
    badgeText: 'text-yellow-100',
    badgeBorder: 'border-yellow-300/40',
    badgeIcon: Sparkles,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-yellow-300'
  },
  zones: {
    bgGradient: 'from-[#174f2b] via-[#1e6336] to-[#267843]',
    borderBottom: 'border-amber-400',
    pattern: 'bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-amber-400/20',
    glow2: 'bg-lime-400/15',
    badgeBg: 'bg-amber-400/20',
    badgeText: 'text-amber-100',
    badgeBorder: 'border-amber-300/40',
    badgeIcon: MapPin,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-amber-300'
  },
  varieties: {
    bgGradient: 'from-[#1e4d18] via-[#2b6622] to-[#397f2d]',
    borderBottom: 'border-amber-400',
    pattern: 'bg-[radial-gradient(#bef264_1px,transparent_1px)] [background-size:16px_16px]',
    glow1: 'bg-amber-400/20',
    glow2: 'bg-lime-400/15',
    badgeBg: 'bg-lime-400/20',
    badgeText: 'text-lime-100',
    badgeBorder: 'border-lime-300/40',
    badgeIcon: Sprout,
    subtitleText: 'text-lime-50/95',
    chipIconColor: 'text-yellow-300'
  },
  recommendations: {
    bgGradient: 'from-[#0f5243] via-[#146856] to-[#1a7d68]',
    borderBottom: 'border-yellow-400',
    pattern: 'bg-[radial-gradient(#fde047_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-yellow-300/20',
    glow2: 'bg-teal-400/15',
    badgeBg: 'bg-yellow-300/20',
    badgeText: 'text-yellow-100',
    badgeBorder: 'border-yellow-300/40',
    badgeIcon: CheckCircle2,
    subtitleText: 'text-teal-50/95',
    chipIconColor: 'text-yellow-300'
  },
  implements: {
    bgGradient: 'from-[#145238] via-[#1a6646] to-[#217a55]',
    borderBottom: 'border-orange-400',
    pattern: 'bg-[radial-gradient(#fdba74_1px,transparent_1px)] [background-size:20px_20px]',
    glow1: 'bg-orange-400/20',
    glow2: 'bg-amber-300/20',
    badgeBg: 'bg-orange-400/20',
    badgeText: 'text-orange-100',
    badgeBorder: 'border-orange-300/40',
    badgeIcon: Wrench,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-amber-300'
  },
  patents: {
    bgGradient: 'from-[#185226] via-[#206631] to-[#297c3d]',
    borderBottom: 'border-yellow-400',
    pattern: 'bg-[radial-gradient(#fde68a_1px,transparent_1px)] [background-size:18px_18px]',
    glow1: 'bg-yellow-300/20',
    glow2: 'bg-emerald-400/15',
    badgeBg: 'bg-amber-400/20',
    badgeText: 'text-amber-100',
    badgeBorder: 'border-amber-300/40',
    badgeIcon: Award,
    subtitleText: 'text-emerald-50/95',
    chipIconColor: 'text-yellow-300'
  }
};

export const ResearchHero: React.FC<ResearchHeroProps> = ({
  title,
  subtitle,
  theme = 'glance',
  quickChips = [],
  rightSlot,
  children
}) => {
  const { getBilingual } = useLanguage();

  const cfg = THEME_CONFIGS[theme] || THEME_CONFIGS.glance;

  const displayTitle = getBilingual(title);
  const displaySubtitle = subtitle ? getBilingual(subtitle) : '';

  return (
    <section
      aria-labelledby="hero-title"
      className={`relative w-full bg-gradient-to-br ${cfg.bgGradient} text-white border-b-4 ${cfg.borderBottom} overflow-hidden shadow-xs`}
    >
      {/* Decorative SVG Pattern */}
      <div className={`absolute inset-0 opacity-15 pointer-events-none ${cfg.pattern}`} />

      {/* Ambient Lighting Orbs */}
      <div className={`absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${cfg.glow1}`} />
      <div className={`absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${cfg.glow2}`} />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-4 sm:py-6">
        <div className={rightSlot ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center' : 'space-y-2'}>
          <div className={rightSlot ? 'lg:col-span-7 space-y-2.5' : 'space-y-2'}>
            {/* Hero Title & Subtitle */}
            <div className="space-y-1.5 max-w-4xl">
              <h1
                id="hero-title"
                className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-[1.45] drop-shadow-xs"
              >
                {displayTitle}
              </h1>

              {displaySubtitle && (
                <p className={`text-xs sm:text-sm md:text-[14px] leading-relaxed font-normal max-w-3xl ${cfg.subtitleText}`}>
                  {displaySubtitle}
                </p>
              )}
            </div>

            {/* Quick Chips Matrix */}
            {quickChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {quickChips.map((chip, idx) => {
                  const ChipIcon = chip.icon || CheckCircle2;
                  return (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/25 backdrop-blur-xs border border-white/15 text-white/95 text-[11px] sm:text-xs font-semibold"
                    >
                      <ChipIcon className={`w-3 h-3 ${cfg.chipIconColor} shrink-0`} />
                      <span>{chip.label}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {children && <div className="pt-1">{children}</div>}
          </div>

          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
};
