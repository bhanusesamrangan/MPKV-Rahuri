'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { exportTableToExcel, printTable } from '@/lib/tableExport';

export const GlobalTablePrintExcelEnhancer: React.FC = () => {
  const pathname = usePathname();
  const { language } = useLanguage();

  useEffect(() => {
    const enhanceTables = () => {
      // Find all tables on the page
      const tables = Array.from(document.querySelectorAll('table'));

      tables.forEach((table, index) => {
        // Skip if already enhanced or explicitly opted-out
        if (
          table.getAttribute('data-table-enhanced') === 'true' ||
          table.closest('[data-no-table-toolbar="true"]') ||
          table.closest('.no-print-toolbar')
        ) {
          return;
        }

        // Check if there is already a manual toolbar nearby
        const parentCard = table.closest('.bg-white, .rounded-3xl, .rounded-2xl, section, .overflow-hidden');
        if (parentCard && parentCard.querySelector('.table-action-toolbar, [data-manual-toolbar="true"]')) {
          table.setAttribute('data-table-enhanced', 'true');
          return;
        }

        // Determine table title
        const tableCaption =
          table.getAttribute('data-table-title') ||
          table.querySelector('caption')?.innerText?.trim() ||
          parentCard?.querySelector('h2, h3, h4')?.textContent?.trim() ||
          document.title?.split('|')[0]?.trim() ||
          (language === 'mr' ? `तक्ता ${index + 1}` : `Table ${index + 1}`);

        // Find insertion anchor: prefer inserting directly before the overflow wrapper or before the table
        const overflowWrapper = table.closest('.overflow-x-auto, .overflow-auto');
        const insertTarget = overflowWrapper || table;
        const container = insertTarget.parentElement;
        if (!container) return;

        // Create the toolbar element
        const toolbar = document.createElement('div');
        toolbar.className =
          'table-auto-toolbar flex flex-wrap items-center justify-between gap-2.5 pb-3 mb-2 border-b border-stone-200/80 text-xs';
        toolbar.setAttribute('data-table-enhanced-toolbar', 'true');

        // Left info chip: Records counter or Table Label
        const rowsCount = table.querySelectorAll('tbody tr').length;
        const leftInfo = document.createElement('div');
        leftInfo.className = 'flex items-center gap-2 text-slate-600 font-medium';
        leftInfo.innerHTML = `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-100 text-slate-700 font-semibold text-[11px]">
            <svg class="w-3.5 h-3.5 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
            <span>${tableCaption}</span>
          </span>
          ${rowsCount > 0 ? `<span class="text-[11px] text-slate-400">(${rowsCount} ${language === 'mr' ? 'नोंदी' : 'records'})</span>` : ''}
        `;

        // Right button group: Print and Export to Excel
        const rightButtons = document.createElement('div');
        rightButtons.className = 'inline-flex items-center gap-2';

        // 1. Print Button
        const printBtn = document.createElement('button');
        printBtn.type = 'button';
        printBtn.className =
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-slate-700 font-semibold shadow-2xs hover:bg-stone-50 hover:text-slate-900 transition-all text-xs cursor-pointer';
        printBtn.title = language === 'mr' ? 'हा तक्ता मुद्रित करा' : 'Print this table';
        printBtn.innerHTML = `
          <svg class="w-3.5 h-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          <span>${language === 'mr' ? 'प्रिंट' : 'Print'}</span>
        `;
        printBtn.addEventListener('click', () => {
          printTable(table, tableCaption);
        });

        // 2. Export Excel Button
        const excelBtn = document.createElement('button');
        excelBtn.type = 'button';
        excelBtn.className =
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold shadow-2xs hover:bg-emerald-100 hover:border-emerald-400 transition-all text-xs cursor-pointer';
        excelBtn.title = language === 'mr' ? 'हा तक्ता एक्सेलमध्ये डाउनलोड करा (.xlsx)' : 'Export this table to Excel (.xlsx)';
        excelBtn.innerHTML = `
          <svg class="w-3.5 h-3.5 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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

        // Insert toolbar before table
        container.insertBefore(toolbar, insertTarget);
        table.setAttribute('data-table-enhanced', 'true');
      });
    };

    // Run enhancement after DOM finishes rendering
    const timer = setTimeout(enhanceTables, 200);

    // Watch for dynamically added tables or tab switches
    const observer = new MutationObserver(() => {
      enhanceTables();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname, language]);

  return null;
};
