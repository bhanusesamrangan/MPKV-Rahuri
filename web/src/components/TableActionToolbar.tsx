'use client';

import React from 'react';
import { Printer, FileSpreadsheet, Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { exportTableToExcel, printTable, StructuredTableData } from '@/lib/tableExport';

interface TableActionToolbarProps {
  tableRef?: React.RefObject<HTMLTableElement | null>;
  tableId?: string;
  data?: StructuredTableData;
  title?: string;
  className?: string;
  compact?: boolean;
}

export const TableActionToolbar: React.FC<TableActionToolbarProps> = ({
  tableRef,
  tableId,
  data,
  title,
  className = '',
  compact = false,
}) => {
  const { language } = useLanguage();

  const getTarget = (): HTMLTableElement | StructuredTableData | null => {
    if (data) return data;
    if (tableRef?.current) return tableRef.current;
    if (tableId) {
      const el = document.getElementById(tableId);
      if (el instanceof HTMLTableElement) return el;
      const innerTable = el?.querySelector('table');
      if (innerTable instanceof HTMLTableElement) return innerTable;
    }
    return null;
  };

  const handlePrint = () => {
    const target = getTarget();
    if (target) {
      printTable(target, title);
    } else {
      window.print();
    }
  };

  const handleExportExcel = () => {
    const target = getTarget();
    if (target) {
      exportTableToExcel(target, title);
    }
  };

  return (
    <div className={`inline-flex items-center gap-1.5 sm:gap-2 ${className}`}>
      {/* Print Button */}
      <button
        type="button"
        onClick={handlePrint}
        title={language === 'mr' ? 'हा तक्ता मुद्रित करा (Print Table)' : 'Print this table'}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white text-slate-700 font-semibold leading-normal whitespace-nowrap shadow-2xs hover:bg-stone-50 hover:text-slate-900 transition-all cursor-pointer ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs'
        }`}
      >
        <Printer className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span>{language === 'mr' ? 'प्रिंट' : 'Print'}</span>
      </button>

      {/* Export to Excel Button */}
      <button
        type="button"
        onClick={handleExportExcel}
        title={language === 'mr' ? 'हा तक्ता एक्सेलमध्ये डाउनलोड करा (.xlsx)' : 'Export this table to Excel (.xlsx)'}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold leading-normal whitespace-nowrap shadow-2xs hover:bg-emerald-100 hover:border-emerald-400 transition-all cursor-pointer ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs'
        }`}
      >
        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
        <span>{language === 'mr' ? 'एक्सेल निर्यात' : 'Export Excel'}</span>
      </button>
    </div>
  );
};
