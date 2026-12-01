'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { User, Award, ArrowUpRight, ExternalLink } from 'lucide-react';

interface LeadershipShowcaseProps {
  authorities: any[];
}

interface CardTheme {
  card: string;
  frame: string;
  imgClass: string;
  badge: string;
  cta: string;
  ctaIcon: string;
  titleHover: string;
}

const CARD_THEMES: Record<string, CardTheme> = {
  auth_1: {
    card: 'bg-gradient-to-br from-[#FFF7E6] via-[#FEF0D4] to-[#FCE5B8]/80 border-amber-200/90 hover:border-amber-400',
    frame: 'bg-white border-amber-200/80 shadow-md',
    imgClass: 'object-[50%_12%] scale-[1.10] origin-[50%_85%] group-hover:scale-[1.15]',
    badge: 'bg-white/85 text-amber-950 border-amber-300/80',
    cta: 'bg-white/85 group-hover:bg-amber-100 border-amber-300/80 text-amber-950',
    ctaIcon: 'text-amber-700',
    titleHover: 'group-hover:text-amber-900',
  },
  auth_2: {
    card: 'bg-gradient-to-br from-[#EEF6FF] via-[#E2EFFD] to-[#CFE5FC]/80 border-sky-200/90 hover:border-sky-400',
    frame: 'bg-white border-sky-200/80 shadow-md',
    imgClass: 'object-top scale-[1.06] origin-[50%_90%] group-hover:scale-[1.11]',
    badge: 'bg-white/85 text-sky-950 border-sky-300/80',
    cta: 'bg-white/85 group-hover:bg-sky-100 border-sky-300/80 text-sky-950',
    ctaIcon: 'text-sky-700',
    titleHover: 'group-hover:text-sky-900',
  },
  auth_3: {
    card: 'bg-gradient-to-br from-[#ECF9F1] via-[#DEF4E7] to-[#C8ECD7]/80 border-emerald-200/90 hover:border-emerald-400',
    frame: 'bg-white border-emerald-200/80 shadow-md',
    imgClass: 'object-top scale-[1.14] origin-[50%_92%] group-hover:scale-[1.19]',
    badge: 'bg-white/85 text-emerald-950 border-emerald-300/80',
    cta: 'bg-white/85 group-hover:bg-emerald-100 border-emerald-300/80 text-emerald-950',
    ctaIcon: 'text-emerald-700',
    titleHover: 'group-hover:text-emerald-900',
  },
};

export const LeadershipShowcase: React.FC<LeadershipShowcaseProps> = ({ authorities }) => {
  const { language, getBilingual } = useLanguage();

  const getRoleBadge = (id: string) => {
    if (id === 'auth_1') return { en: 'Hon’ble Chancellor', mr: 'मा. कुलपती' };
    if (id === 'auth_2') return { en: 'Hon’ble Pro-Chancellor', mr: 'मा. प्रति-कुलपती' };
    return { en: 'Hon’ble Vice Chancellor', mr: 'मा. कुलगुरू' };
  };

  return (
    <section className="w-full py-5 sm:py-6 bg-[#faf9f5] relative border-b border-stone-200/70 shadow-2xs">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4 pb-2.5 border-b border-stone-200/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
              <Award className="w-4 h-4 text-amber-700" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
                {language === 'mr' ? 'विद्यापीठ नेतृत्व मंडळ' : 'University Governance'}
              </span>
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-tight mt-0.5">
                {language === 'mr' ? 'प्रमुख सन्माननीय पदाधिकारी' : 'Hon’ble Leadership'}
              </h2>
            </div>
          </div>
          <span className="text-xs sm:text-sm text-stone-500 font-medium hidden sm:inline">
            {language === 'mr'
              ? 'राज्यपाल तथा कुलपती • कृषि मंत्री तथा प्रति-कुलपती • कुलगुरू'
              : 'Hon’ble Chancellor • Pro-Chancellor • Vice Chancellor'}
          </span>
        </div>

        {/* Dignitaries Grid - Proportionally Compact Pastel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {authorities.map((auth, idx) => {
            const roleBadge = getRoleBadge(auth.id);
            const theme = CARD_THEMES[auth.id] || CARD_THEMES.auth_3;
            const rawUrl: string = auth.profile_url || '';
            const normalizedUrl =
              rawUrl && rawUrl.startsWith('rajbhavan-maharashtra.gov.in')
                ? `https://${rawUrl}`
                : rawUrl;
            const isExternal = normalizedUrl.startsWith('http');
            const targetHref =
              normalizedUrl === '/VC/VCDesk' ? '/vc-desk' : normalizedUrl;

            const cardContent = (
              <div
                className={`rounded-2xl border p-3.5 sm:p-4 lg:p-4.5 shadow-xs hover:shadow-lg transition-all duration-300 flex items-center gap-3.5 sm:gap-4 group relative h-full ${theme.card}`}
              >
                {/* Portrait Box (Proportionally Sized, Original White Background) */}
                <div className="relative shrink-0">
                  <div
                    className={`w-24 h-[106px] sm:w-28 sm:h-[124px] lg:w-[120px] lg:h-[132px] xl:w-[132px] xl:h-[146px] rounded-xl overflow-hidden border-2 relative transition-transform duration-300 group-hover:-translate-y-0.5 ${theme.frame}`}
                  >
                    {auth.image ? (
                      <img
                        src={auth.image}
                        alt={getBilingual(auth.name)}
                        className={`w-full h-full object-cover transition-transform duration-500 ${theme.imgClass}`}
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-stone-100 flex items-center justify-center">
                        <User className="w-10 h-10 text-slate-400" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Text Information */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase mb-1 border shadow-2xs ${theme.badge}`}
                    >
                      {getBilingual(roleBadge)}
                    </span>
                    {targetHref && (
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 text-slate-500 transition-colors shrink-0 ${theme.titleHover}`}
                      />
                    )}
                  </div>
                  <h3
                    className={`text-[15px] sm:text-base lg:text-[17px] font-bold text-slate-900 leading-snug transition-colors ${theme.titleHover}`}
                  >
                    {getBilingual(auth.name)}
                  </h3>
                  <p className="text-[11.5px] sm:text-xs text-slate-700 font-medium leading-snug mt-0.5">
                    {getBilingual(auth.designation)}
                  </p>
                  {targetHref && (
                    <div
                      className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10.5px] font-bold transition-colors shadow-2xs ${theme.cta}`}
                    >
                      <span>
                        {isExternal
                          ? language === 'mr'
                            ? 'राजभवन प्रोफाइल पहा'
                            : 'View Chancellor Profile'
                          : language === 'mr'
                          ? 'कुलगुरू कार्यालय पहा'
                          : "View Vice Chancellor's Desk"}
                      </span>
                      {isExternal ? (
                        <ExternalLink className={`w-3 h-3 ${theme.ctaIcon}`} />
                      ) : (
                        <ArrowUpRight className={`w-3.5 h-3.5 ${theme.ctaIcon}`} />
                      )}
                    </div>
                  )}
                </div>
              </div>
            );

            if (targetHref && isExternal) {
              return (
                <a
                  key={auth.id || idx}
                  href={targetHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  {cardContent}
                </a>
              );
            }
            if (targetHref) {
              return (
                <Link key={auth.id || idx} href={targetHref} className="block h-full">
                  {cardContent}
                </Link>
              );
            }
            return (
              <div key={auth.id || idx} className="h-full">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
