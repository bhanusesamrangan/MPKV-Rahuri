'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Mail, Phone, MapPin, ExternalLink, Scale, LogIn, Check } from 'lucide-react';
import { toDevanagariDigits, trackLocalVisit } from '@/lib/localDb';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const [visitorCount, setVisitorCount] = useState<number>(761921);

  useEffect(() => {
    setVisitorCount(trackLocalVisit(761921));
  }, []);

  const formattedCountEn = visitorCount.toLocaleString('en-IN');
  const formattedCountMr = toDevanagariDigits(formattedCountEn);

  return (
    <footer className="w-full bg-[#f4f7f5] text-slate-600 text-xs sm:text-[13px] border-t border-stone-200/90 mt-8 transition-colors">
      {/* Upper Footer: Space-Optimized 4-Column Directory */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-[50px] py-7 sm:py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        
        {/* Col 1: About Rahuri HQ */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src="/media/logos/Logo.png"
              alt="MPKV Logo"
              className="w-10 h-10 object-contain rounded-full drop-shadow-2xs shrink-0"
            />
            <div>
              <h4 className="text-slate-900 font-semibold text-sm sm:text-[15px] leading-tight">
                {language === 'mr' ? 'महात्मा फुले कृषि विद्यापीठ' : 'Mahatma Phule Krishi Vidyapeeth'}
              </h4>
              <p className="text-amber-800 font-medium text-xs">
                {language === 'mr' ? 'राहुरी, अहिल्यानगर' : 'Rahuri, Ahilyanagar'}
              </p>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed text-xs font-normal">
            {language === 'mr'
              ? 'महाराष्ट्र शासनाचे अग्रणी राज्य कृषि विद्यापीठ; मध्यवर्ती विद्यापीठ मुख्यालय, पदव्युत्तर महाविद्यालय, डॉ. अ.शि. कृषि अभियांत्रिकी व मध्यवर्ती संशोधन केंद्र, राहुरी.'
              : 'Premier State Agricultural University of Maharashtra; Central University Headquarters, PGI, Dr. A.S. CAET & Central Research Stations at Rahuri.'}
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="px-2 py-0.5 rounded bg-white border border-stone-200/90 text-amber-900 font-medium text-[11px] shadow-2xs">
              {language === 'mr' ? "ICAR 'अ' श्रेणी मान्यताप्राप्त" : "ICAR Accredited 'A' Grade"}
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200/70 text-amber-900 font-medium text-[11px]">
              {language === 'mr' ? 'स्थापना १९६९' : 'Est. 1969'}
            </span>
          </div>

          {/* Official Social Media Channels (Synced with https://mpkv.ac.in/) */}
          <div className="pt-1.5 space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
              {language === 'mr' ? 'अधिकृत समाज माध्यमे' : 'Official Social Media'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://www.facebook.com/mpkv.rahuri.739"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MPKV Rahuri on Facebook"
                title="Facebook"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200/90 text-slate-700 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all text-[11px] font-semibold shadow-2xs group"
              >
                <svg className="w-3.5 h-3.5 text-[#1877F2] group-hover:text-white transition-colors shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                </svg>
                <span>{language === 'mr' ? 'फेसबुक' : 'Facebook'}</span>
              </a>

              <a
                href="https://twitter.com/MRahuri"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MPKV Rahuri on X (Twitter)"
                title="X (Twitter)"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200/90 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all text-[11px] font-semibold shadow-2xs group"
              >
                <svg className="w-3.5 h-3.5 text-slate-900 group-hover:text-white transition-colors shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>{language === 'mr' ? 'एक्स (ट्विटर)' : 'X (Twitter)'}</span>
              </a>

              <a
                href="https://www.youtube.com/channel/UCvQZJjW9d5BqLUWhvpSbmjQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MPKV Rahuri on YouTube"
                title="YouTube"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200/90 text-slate-700 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all text-[11px] font-semibold shadow-2xs group"
              >
                <svg className="w-3.5 h-3.5 text-[#FF0000] group-hover:text-white transition-colors shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>{language === 'mr' ? 'यूट्यूब' : 'YouTube'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Essential Academic & Campus Links */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 border-b border-stone-200/80 pb-1.5">
            <span className="w-1 h-3 bg-amber-500 rounded-full" />
            <h4 className="text-slate-800 font-semibold text-xs uppercase tracking-wider">
              {language === 'mr' ? 'महत्त्वाचे शैक्षणिक दुवे' : 'Essential Links'}
            </h4>
          </div>
          <ul className="space-y-1.5 text-slate-600 font-normal">
            <li>
              <Link href="/mpkv-at-a-glance" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'दृष्टीक्षेपात मफुकृवि' : 'MPKV at a Glance'}</span>
              </Link>
            </li>
            <li>
              <Link href="/vc-desk" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'मा. कुलगुरू संदेश' : "Vice-Chancellor's Desk"}</span>
              </Link>
            </li>
            <li>
              <a
                href="https://ascaet.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-800 transition-colors inline-flex items-start gap-1"
              >
                <span className="text-slate-400">›</span>
                <span>
                  {language === 'mr' ? 'डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी' : 'Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri'}
                  <ExternalLink className="w-2.5 h-2.5 text-slate-400 inline-block ml-1 align-middle" />
                </span>
              </a>
            </li>
            <li>
              <Link href="/central-library-rahuri" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'मध्यवर्ती विद्यापीठ ग्रंथालय' : 'Central University Library'}</span>
              </Link>
            </li>
            <li>
              <Link href="/students" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'विद्यार्थी कक्ष' : 'Students Corner'}</span>
              </Link>
            </li>
            <li>
              <Link href="/alumni" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'माजी विद्यार्थी पोर्टल (Alumni)' : 'Alumni Network Portal'}</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Farmer Services & Quick Links */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 border-b border-stone-200/80 pb-1.5">
            <span className="w-1 h-3 bg-amber-500 rounded-full" />
            <h4 className="text-slate-800 font-semibold text-xs uppercase tracking-wider">
              {language === 'mr' ? 'शेतकरी सेवा व जलद दुवे' : 'Farmer & Citizen Services'}
            </h4>
          </div>
          <ul className="space-y-1.5 text-slate-600 font-normal">
            <li>
              <Link href="/seeds-availability" className="hover:text-amber-800 transition-colors flex items-center gap-1 font-medium text-slate-800">
                <span className="text-amber-600">›</span>
                <span>{language === 'mr' ? 'बियाणे उपलब्धता' : 'Seed Availability'}</span>
              </Link>
            </li>
            <li>
              <Link href="/nursery-stock" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'रोपे व कलम उपलब्धता' : 'Planting Material & Graft Availability'}</span>
              </Link>
            </li>
            <li>
              <Link href="/farm-implements" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'मफुकृवि विकसित अवजारे' : 'MPKV Developed Implement'}</span>
              </Link>
            </li>
            <li>
              <Link href="/atic-rahuri" className="hover:text-amber-800 transition-colors flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'कृषि तंत्रज्ञान माहिती केंद्र (ATIC)' : 'ATIC Rahuri Single Window'}</span>
              </Link>
            </li>
            <li>
              <a href="https://icar.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-800 transition-colors inline-flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'भारतीय कृषी अनुसंधान परिषद (ICAR)' : 'ICAR New Delhi'}</span>
                <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
              </a>
            </li>
            <li>
              <a href="http://maha-agriadmission.in/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-800 transition-colors inline-flex items-center gap-1">
                <span className="text-slate-400">›</span>
                <span>{language === 'mr' ? 'महा ॲग्री ॲडमिशन' : 'Maha Agri Admission'}</span>
                <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Rahuri Central Contact & Compact Verification Seal */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 border-b border-stone-200/80 pb-1.5">
            <span className="w-1 h-3 bg-amber-500 rounded-full" />
            <h4 className="text-slate-800 font-semibold text-xs uppercase tracking-wider">
              {language === 'mr' ? 'मध्यवर्ती संपर्क (राहुरी)' : 'Headquarters Contact'}
            </h4>
          </div>
          <div className="space-y-1.5 text-slate-600 font-normal text-xs">
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span className="leading-snug">
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी, जि. अहिल्यानगर - ४१३७२२, महाराष्ट्र'
                  : 'Mahatma Phule Krishi Vidyapeeth, Rahuri, Dist. Ahilyanagar - 413722, Maharashtra'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>{language === 'mr' ? 'दूरध्वनी:' : 'Phone:'} 02426-243208, 243215, 243366</span>
            </div>
            <div className="flex items-start gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <a href="mailto:registrar.mpkv@nic.in" className="hover:text-amber-800 transition-colors">
                  registrar.mpkv@nic.in
                </a>
                <span className="text-slate-300">|</span>
                <a href="mailto:registrar@mpkv.ac.in" className="hover:text-amber-800 transition-colors">
                  registrar@mpkv.ac.in
                </a>
              </div>
            </div>

            {/* Government Web Compliance Verification Badge */}
            <div className="pt-2">
              <div
                className="inline-flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#f0fbf7] border border-[#6ee7b7] shadow-2xs"
                role="img"
                aria-label="Gov Web Standard - GIGW 3.0 & WCAG 2.1 AA Compliant"
              >
                {/* Iconic Vector Compliance Seal Emblem */}
                <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 44 44" className="w-10 h-10" fill="none" aria-hidden="true">
                    {/* Outer dotted verification ring */}
                    <circle
                      cx="22"
                      cy="22"
                      r="20"
                      stroke="#10b981"
                      strokeWidth="1.25"
                      strokeDasharray="2.2 2.2"
                      strokeOpacity="0.85"
                    />
                    {/* Inner solid emerald medallion ring */}
                    <circle cx="22" cy="22" r="16" fill="#ecfdf5" stroke="#047857" strokeWidth="1.25" />
                    {/* Compliance shield silhouette */}
                    <path
                      d="M22 10.5L30.5 13.8V21.2C30.5 26.8 26.9 31.1 22 33C17.1 31.1 13.5 26.8 13.5 21.2V13.8L22 10.5Z"
                      fill="#006045"
                    />
                    {/* Gold accent top bar inside shield */}
                    <path d="M16.5 15.2H27.5" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" />
                    {/* Verification check mark */}
                    <path
                      d="M17.8 22.3L20.7 25.1L26.5 18.8"
                      stroke="#ffffff"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="absolute -bottom-0.5 -right-0.5 px-1 py-px rounded bg-amber-500 text-white text-[8px] font-extrabold leading-none tracking-tight shadow-2xs">
                    AA
                  </span>
                </div>

                {/* Mint Divider Line */}
                <div className="h-8 w-px bg-[#acf5d4] shrink-0" />

                {/* Structured Compliance Tags */}
                <div className="flex flex-col gap-1 leading-none text-left">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2c7769]">
                    {language === 'mr' ? 'शासकीय वेब मानके' : 'GOV WEB STANDARD'}
                  </span>
                  <div className="flex items-center gap-1.5 pt-0.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#006045] text-white text-[11px] font-bold tracking-tight">
                      GIGW 3.0
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#6ee7b7] text-[#006045] text-[11px] font-bold tracking-tight">
                      WCAG 2.1 AA
                    </span>
                    <span className="text-[11.5px] font-bold text-[#002c22] ml-0.5">
                      {language === 'mr' ? 'अनुरूप' : 'Compliant'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Government Statutory Compliance & Institutional Policies Ribbon (Compact 2-Tier Bar) */}
      <div className="w-full bg-[#e8efe8] border-t border-b border-stone-300/70 py-2.5 px-4 sm:px-6 lg:px-[50px]">
        <div className="w-full max-w-[1720px] mx-auto flex flex-col gap-1.5 text-[11.5px] sm:text-xs text-slate-700">
          
          {/* Row 1: Statutory Services */}
          <div className="flex flex-wrap items-center justify-center gap-y-1 gap-x-2.5 sm:gap-x-3.5 font-medium text-center">
            <span className="text-emerald-900 font-bold uppercase tracking-wider text-[10px] sm:text-[11px] flex items-center gap-1 bg-emerald-100/90 px-2 py-0.5 rounded border border-emerald-200/80">
              <Scale className="w-3 h-3 text-emerald-700" />
              {language === 'mr' ? 'वैधानिक सेवा:' : 'Statutory Services:'}
            </span>

            <a
              href="/media/docs/transparency/RTI.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-0.5 font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:decoration-amber-700"
              title={language === 'mr' ? 'माहितीचा अधिकार (RTI Act 2005)' : 'Right to Information (RTI Act 2005)'}
            >
              <span>{language === 'mr' ? 'माहिती अधिकार (RTI)' : 'RTI'}</span>
              <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
            </a>

            <span className="text-stone-300">|</span>

            <Link
              href="/grievance-redressal"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-0.5 font-semibold text-slate-800"
            >
              <span>{language === 'mr' ? 'तक्रार निवारण प्रणाली' : 'Grievance Redressal'}</span>
            </Link>

            <span className="text-stone-300">|</span>

            <a
              href="/media/docs/transparency/Right_to_Service.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-0.5 font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:decoration-amber-700"
              title={language === 'mr' ? 'महाराष्ट्र लोकसेवा हक्क अधिनियम' : 'Maharashtra Right to Public Services Act'}
            >
              <span>{language === 'mr' ? 'लोकसेवा हक्क (RTS)' : 'Right to Service'}</span>
              <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
            </a>

            <span className="text-stone-300">|</span>

            <a
              href="https://aaplesarkar.mahaonline.gov.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-0.5 text-slate-800 bg-white/90 px-1.5 py-0.5 rounded border border-stone-300/80 shadow-2xs font-medium"
            >
              <span>{language === 'mr' ? 'आपले सरकार' : 'Aaple Sarkar'}</span>
              <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
            </a>

            <span className="text-stone-300">|</span>

            <a
              href="https://www.abc.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-0.5 text-slate-700 font-medium"
            >
              <span>{language === 'mr' ? 'अकॅडेमिक बँक ऑफ क्रेडिट (ABC)' : 'Academic Bank of Credit'}</span>
              <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
            </a>
          </div>

          {/* Row 2: Policies, Committees, Charter & Login */}
          <div className="flex flex-wrap items-center justify-center gap-y-1 gap-x-2 sm:gap-x-3 text-[11px] sm:text-xs text-slate-600 border-t border-stone-300/50 pt-1">
            <Link href="/privacy-policy" className="hover:text-amber-800 transition-colors font-medium">
              {language === 'mr' ? 'गोपनीयता धोरण' : 'Privacy Policy'}
            </Link>

            <span className="text-stone-300">•</span>

            <Link href="/privacy-policy" className="hover:text-amber-800 transition-colors font-medium">
              {language === 'mr' ? 'अस्वीकरण' : 'Disclaimer'}
            </Link>

            <span className="text-stone-300">•</span>

            <Link href="/committees" className="hover:text-amber-800 transition-colors font-medium">
              {language === 'mr' ? 'वैधानिक समित्या' : 'Committees'}
            </Link>

            <span className="text-stone-300">•</span>

            <Link href="/privacy-policy" className="hover:text-amber-800 transition-colors font-medium">
              {language === 'mr' ? 'दुवे धोरण' : 'Linking Policy'}
            </Link>

            <span className="text-stone-300">•</span>

            <Link
              href="/privacy-policy"
              className="hover:text-amber-800 transition-colors font-medium inline-flex items-center gap-0.5"
              title={language === 'mr' ? 'नागरिकांची सनद' : 'Citizens Charter'}
            >
              <span>{language === 'mr' ? 'नागरिकांची सनद' : 'Citizens Charter'}</span>
            </Link>

            <span className="text-stone-300">•</span>

            <a
              href="https://mpkv.irins.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-800 transition-colors inline-flex items-center gap-1 font-semibold text-emerald-900 bg-white/90 px-1.5 py-0.5 rounded border border-emerald-200 shadow-2xs"
            >
              <LogIn className="w-3 h-3 text-emerald-700" />
              <span>{language === 'mr' ? 'कर्मचारी लॉगिन' : 'Staff Login'}</span>
              <ExternalLink className="w-2 h-2 text-slate-400" />
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Full-Width Space-Optimized Copyright, AKMU & Developer Attribution */}
      <div className="w-full bg-[#dbe4db] py-3 border-t border-stone-300/80 text-slate-600 text-xs">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-[50px] flex flex-col md:flex-row items-center justify-between gap-2.5 text-center md:text-left">
          
          {/* Left: Copyright, AKMU & Developer Attribution in compact layout */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-0.5">
            <div>
              © 2026{' '}
              <span className="text-slate-900 font-semibold">
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी'
                  : 'Mahatma Phule Krishi Vidyapeeth, Rahuri'}
              </span>
              . {language === 'mr' ? 'सर्व हक्क राखीव.' : 'All Rights Reserved.'}
            </div>

            <span className="text-stone-400 hidden sm:inline">•</span>

            {/* AKMU Maintenance */}
            <span className="text-slate-600">
              {language === 'mr'
                ? 'तांत्रिक देखभाल: AKMU, मफुकृवि, राहुरी'
                : 'Maintained by AKMU, MPKV Rahuri'}
            </span>

            <span className="text-stone-400 hidden sm:inline">•</span>

            {/* Developer attribution with compact logo */}
            <div className="inline-flex items-center gap-1.5">
              <span>
                {language === 'mr'
                  ? 'विकसित व होस्ट:'
                  : 'Developed & Hosted by'}
              </span>
              <a
                href="https://analyticabs.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white px-1.5 py-0.5 rounded border border-stone-200/90 shadow-2xs hover:shadow-xs transition-all hover:scale-105"
                title="Analytica Business Solutions"
              >
                <img
                  src="/analytica-business-solutions-logo.png"
                  alt="Analytica Business Solutions"
                  className="h-4 sm:h-4.5 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* Right: Update Date & Visitor Count Badge */}
          <div className="flex items-center justify-center md:justify-end gap-2 text-xs text-slate-600 shrink-0">
            <span>{language === 'mr' ? 'अद्यतन: नोव्हेंबर २०२६' : 'Updated: Nov 2026'}</span>
            <span className="text-stone-300">•</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/90 border border-stone-300/80 font-medium text-slate-800 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {language === 'mr'
                ? `दर्शक: ${formattedCountMr}`
                : `Visitors: ${formattedCountEn}`}
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
};
