'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { exportTableToExcel, printTable } from '@/lib/tableExport';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const resolveLocalizedDocumentTitle = (language: 'en' | 'mr'): string | null => {
  const raw = document.title?.split('|')[0]?.trim();
  if (!raw) return null;

  // Metadata titles often use "English Title (मराठी शीर्षक)"; return only the active language segment.
  const dualMatch = raw.match(/^(.+?)\s*\(([^()]+)\)$/);
  if (dualMatch) {
    const [, first, second] = dualMatch;
    if (/[\u0900-\u097F]/.test(second)) {
      return (language === 'mr' ? second : first).trim();
    }
  }

  if (language === 'mr' && !/[\u0900-\u097F]/.test(raw)) {
    const heroHeading = document.querySelector('h1')?.textContent?.split('—')[0]?.trim();
    if (heroHeading) return heroHeading;
  }

  return raw;
};

export const GlobalTablePrintExcelEnhancer: React.FC = () => {
  const pathname = usePathname();
  const { language } = useLanguage();

  useEffect(() => {
    let isCancelled = false;
    let isEnhancing = false;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;
    let observer: MutationObserver | null = null;

    const enhanceTables = () => {
      if (isCancelled || isEnhancing) return;
      isEnhancing = true;
      try {
        const tables = Array.from(document.querySelectorAll<HTMLTableElement>('main table, table'));

        tables.forEach((table, index) => {
          if (
            table.closest('[data-no-table-toolbar="true"]') ||
            table.closest('.no-print-toolbar') ||
            table.getAttribute('data-manual-toolbar') === 'true'
          ) {
            return;
          }

          const parentCard = table.closest('.bg-white, .rounded-3xl, .rounded-2xl, section, .overflow-hidden');
          if (parentCard && parentCard.querySelector('.table-action-toolbar, [data-manual-toolbar="true"]')) {
            return;
          }

          const tableCaption =
            table.getAttribute('data-table-title')?.trim() ||
            table.querySelector('caption')?.innerText?.trim() ||
            parentCard?.querySelector('h2, h3, h4')?.textContent?.trim() ||
            resolveLocalizedDocumentTitle(language) ||
            (language === 'mr' ? `तक्ता ${index + 1}` : `Table ${index + 1}`);

          const overflowWrapper = table.closest('.overflow-x-auto, .overflow-auto');
          const insertTarget = overflowWrapper || table;
          const container = insertTarget.parentElement;
          if (!container) return;

          const rowsCount = table.querySelectorAll('tbody tr').length;
          const prevLang = table.getAttribute('data-enhanced-lang');
          const prevRows = table.getAttribute('data-enhanced-rows');
          const prevCaption = table.getAttribute('data-enhanced-caption');

          const existingToolbar =
            insertTarget.previousElementSibling?.getAttribute('data-table-enhanced-toolbar') === 'true'
              ? (insertTarget.previousElementSibling as HTMLElement)
              : null;

          if (
            existingToolbar &&
            prevLang === language &&
            prevRows === String(rowsCount) &&
            prevCaption === tableCaption
          ) {
            return;
          }

          const containerPaddingLeft = parseFloat(window.getComputedStyle(container).paddingLeft || '0');
          const hasOuterPadding = containerPaddingLeft >= 12;

          const toolbar = existingToolbar || document.createElement('div');
          toolbar.className = hasOuterPadding
            ? 'table-auto-toolbar flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-stone-200/80 text-xs'
            : 'table-auto-toolbar flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-stone-50/90 border-b border-stone-200 text-xs';
          toolbar.setAttribute('data-table-enhanced-toolbar', 'true');

          const safeCaption = escapeHtml(tableCaption);
          const countText =
            rowsCount > 0 ? `(${rowsCount} ${language === 'mr' ? 'नोंदी' : 'records'})` : '';

          toolbar.innerHTML = '';

          const leftInfo = document.createElement('div');
          leftInfo.className = 'flex flex-wrap items-center gap-2.5 text-slate-600 font-medium min-w-0';
          leftInfo.innerHTML = `
            <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-stone-200/90 text-slate-800 font-semibold text-xs leading-normal shadow-2xs max-w-full">
              <svg class="w-3.5 h-3.5 text-emerald-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
              <span class="leading-normal">${safeCaption}</span>
            </span>
            ${countText ? `<span class="text-xs text-slate-500 font-medium whitespace-nowrap leading-normal">${countText}</span>` : ''}
          `;

          const rightButtons = document.createElement('div');
          rightButtons.className = 'inline-flex items-center gap-2 shrink-0';

          const printBtn = document.createElement('button');
          printBtn.type = 'button';
          printBtn.className =
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-slate-700 font-semibold shadow-2xs hover:bg-stone-50 hover:text-slate-900 transition-all text-xs leading-normal whitespace-nowrap cursor-pointer';
          printBtn.title = language === 'mr' ? 'हा तक्ता मुद्रित करा' : 'Print this table';
          printBtn.innerHTML = `
            <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            <span>${language === 'mr' ? 'प्रिंट' : 'Print'}</span>
          `;
          printBtn.addEventListener('click', () => {
            printTable(table, tableCaption);
          });

          const excelBtn = document.createElement('button');
          excelBtn.type = 'button';
          excelBtn.className =
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold shadow-2xs hover:bg-emerald-100 hover:border-emerald-400 transition-all text-xs leading-normal whitespace-nowrap cursor-pointer';
          excelBtn.title = language === 'mr' ? 'हा तक्ता एक्सेलमध्ये डाउनलोड करा (.xlsx)' : 'Export this table to Excel (.xlsx)';
          excelBtn.innerHTML = `
            <svg class="w-3.5 h-3.5 text-emerald-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="8" y1="13" x2="16" y2="13"></line>
              <line x1="8" y1="17" x2="16" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>${language === 'mr' ? 'एक्सेल निर्यात' : 'Export Excel'}</span>
          `;
          excelBtn.addEventListener('click', () => {
            exportTableToExcel(table, tableCaption);
          });

          rightButtons.appendChild(printBtn);
          rightButtons.appendChild(excelBtn);

          toolbar.appendChild(leftInfo);
          toolbar.appendChild(rightButtons);

          if (!existingToolbar) {
            container.insertBefore(toolbar, insertTarget);
          }

          table.setAttribute('data-table-enhanced', 'true');
          table.setAttribute('data-enhanced-lang', language);
          table.setAttribute('data-enhanced-rows', String(rowsCount));
          table.setAttribute('data-enhanced-caption', tableCaption);
        });
      } finally {
        isEnhancing = false;
      }
    };

    const scheduleEnhance = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(enhanceTables, 120);
    };

    const startAfterHydration = () => {
      // Wait for post-hydration browser frame + brief settle buffer so Suspense boundaries finish hydrating first.
      rafId = window.requestAnimationFrame(() => {
        startTimer = setTimeout(() => {
          if (isCancelled) return;
          enhanceTables();

          const observeRoot = document.querySelector('main') || document.body;
          observer = new MutationObserver(() => {
            if (!isEnhancing) {
              scheduleEnhance();
            }
          });

          observer.observe(observeRoot, {
            childList: true,
            subtree: true,
          });
        }, 350);
      });
    };

    if (document.readyState === 'complete') {
      startAfterHydration();
    } else {
      window.addEventListener('load', startAfterHydration, { once: true });
    }

    return () => {
      isCancelled = true;
      window.removeEventListener('load', startAfterHydration);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (startTimer) clearTimeout(startTimer);
      if (debounceTimer) clearTimeout(debounceTimer);
      if (observer) observer.disconnect();
    };
  }, [pathname, language]);

  return null;
};
