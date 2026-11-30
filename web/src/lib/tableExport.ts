'use client';

import ExcelJS from 'exceljs';

/**
 * Table Export & Print Utility for MPKV Rahuri Portal
 * Generates beautifully formatted, professionally styled Microsoft Excel (.xlsx) workbooks
 * complete with:
 * - Official MPKV Rahuri University letterhead header
 * - Styled, colored table headers with dark emerald fills & white text
 * - Crisp borders on all data cells
 * - Alternating zebra shading on data rows
 * - Auto-adjusted column widths with padding
 * - Enabled worksheet gridlines
 * - True OpenXML (.xlsx) format that opens in Excel without warning popups
 */

export interface StructuredTableData {
  title?: string;
  subtitle?: string;
  headers: string[];
  rows: (string | number)[][];
  filename?: string;
}

/**
 * Extracts clean structured table data from an HTMLTableElement
 */
export function extractTableData(table: HTMLTableElement, customTitle?: string): StructuredTableData {
  const title =
    customTitle ||
    table.getAttribute('data-table-title') ||
    table.querySelector('caption')?.innerText?.trim() ||
    table.closest('.bg-white')?.querySelector('h2, h3, h4')?.textContent?.trim() ||
    document.title?.split('|')[0]?.trim() ||
    'MPKV_Table_Data';

  // 1. Headers
  const headerCells = Array.from(
    table.querySelectorAll('thead th, thead td, tr:first-child th')
  );

  let headers: string[] = [];
  if (headerCells.length > 0) {
    headers = headerCells.map((th) => (th as HTMLElement).innerText.trim().replace(/\s+/g, ' '));
  }

  // 2. Body rows
  const rowElements = Array.from(table.querySelectorAll('tbody tr'));
  const rows: string[][] = [];
  const targetRows = rowElements.length > 0 ? rowElements : Array.from(table.querySelectorAll('tr')).slice(1);

  targetRows.forEach((tr) => {
    // Skip hidden rows (e.g. filtered out by search)
    const style = window.getComputedStyle(tr);
    if (style.display === 'none' || tr.classList.contains('hidden')) {
      return;
    }

    const cells = Array.from(tr.querySelectorAll('td, th')).map((td) => {
      const el = td as HTMLElement;
      // If cell contains a link to a file/PDF, extract informative label or link
      const fileLink = el.querySelector('a');
      if (fileLink && fileLink.getAttribute('href')?.includes('.pdf')) {
        const linkText = fileLink.innerText.trim();
        return linkText || 'PDF Document';
      }
      return el.innerText.trim().replace(/\s+/g, ' ');
    });

    if (cells.length > 0) {
      rows.push(cells);
    }
  });

  // Fallback if headers were inside first row of tbody
  if (headers.length === 0 && rows.length > 0) {
    headers = rows.shift() || [];
  }

  return {
    title,
    headers,
    rows,
    filename: sanitizeFilename(title),
  };
}

/**
 * Sanitize filename and append date only once
 */
function sanitizeFilename(name: string): string {
  let clean = name
    .replace(/[\\/:*?"<>|]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .substring(0, 50);

  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;

  // Avoid duplicate date stamps
  if (clean.endsWith(dateStr)) {
    return clean;
  }
  return `${clean}_${dateStr}`;
}

/**
 * Export table directly to genuine Microsoft Excel (.xlsx) format
 * with official letterhead, crisp cell borders, header styling, and zebra striping
 */
export async function exportTableToExcel(
  target: HTMLTableElement | StructuredTableData,
  customTitle?: string
): Promise<void> {
  try {
    const data: StructuredTableData =
      target instanceof HTMLTableElement ? extractTableData(target, customTitle) : target;

    const title = data.title || 'MPKV_Data_Export';
    const baseFilename = sanitizeFilename(data.filename || title);
    const filename = `${baseFilename}.xlsx`;
    const numCols = Math.max(data.headers.length, 1);

    // 1. Create workbook & worksheet with gridlines enabled
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Mahatma Phule Krishi Vidyapeeth, Rahuri';
    wb.lastModifiedBy = 'MPKV Portal';
    wb.created = new Date();
    wb.modified = new Date();

    const cleanSheetName = (title.substring(0, 28) || 'MPKV_Data').replace(/[\\/?*\[\]]/g, '');
    const ws = wb.addWorksheet(cleanSheetName, {
      views: [{ showGridLines: true }],
    });

    // 2. Row 1: University Official Header (Deep Forest Green)
    ws.mergeCells(1, 1, 1, numCols);
    const r1 = ws.getCell(1, 1);
    r1.value = 'महात्मा फुले कृषि विद्यापीठ, राहुरी | MAHATMA PHULE KRISHI VIDYAPEETH, RAHURI';
    r1.font = { name: 'Calibri', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
    r1.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF064E3B' } };
    r1.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(1).height = 32;

    // 3. Row 2: Table Title Banner (Soft Mint Green)
    ws.mergeCells(2, 1, 2, numCols);
    const r2 = ws.getCell(2, 1);
    r2.value = title;
    r2.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF065F46' } };
    r2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFECFDF5' } };
    r2.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(2).height = 24;

    // 4. Row 3: Metadata (Export Date & Portal URL)
    ws.mergeCells(3, 1, 3, numCols);
    const r3 = ws.getCell(3, 1);
    r3.value = `Export Date: ${new Date().toLocaleString('en-IN')} | Total Records: ${data.rows.length} | Official Portal: https://mpkv.ac.in`;
    r3.font = { name: 'Calibri', size: 9, italic: true, color: { argb: 'FF64748B' } };
    r3.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(3).height = 18;

    // 5. Row 4: Empty spacing row
    ws.getRow(4).height = 8;

    // 6. Row 5: Styled Table Headers
    const headerRow = ws.getRow(5);
    headerRow.values = data.headers;
    headerRow.height = 28;
    headerRow.eachCell((cell) => {
      cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF047857' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FF064E3B' } },
        left: { style: 'thin', color: { argb: 'FF064E3B' } },
        bottom: { style: 'medium', color: { argb: 'FF064E3B' } },
        right: { style: 'thin', color: { argb: 'FF064E3B' } },
      };
    });

    // 7. Data Rows with Borders & Alternating Zebra Striping
    const thinBorder: Partial<ExcelJS.Borders> = {
      top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    };

    data.rows.forEach((r, idx) => {
      const row = ws.addRow(r);
      row.height = 22;
      const isOdd = idx % 2 === 1;

      row.eachCell({ includeEmpty: true }, (cell, colIdx) => {
        cell.font = { name: 'Calibri', size: 10, color: { argb: 'FF1E293B' } };
        cell.border = thinBorder;

        // Alternating zebra background
        if (isOdd) {
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
        }

        // Column Alignment: center first column (Sr No) or numeric values, left-align text
        const cellVal = cell.value ? String(cell.value) : '';
        const isNumeric = /^[\d.,\s₹%/-]+$/.test(cellVal.trim());
        cell.alignment = {
          vertical: 'middle',
          horizontal: colIdx === 1 || isNumeric ? 'center' : 'left',
        };
      });
    });

    // 8. Auto Column Widths based on contents
    data.headers.forEach((header, colIdx) => {
      let maxLen = header.length;
      data.rows.forEach((row) => {
        const val = row[colIdx] ? String(row[colIdx]) : '';
        if (val.length > maxLen) {
          maxLen = val.length;
        }
      });
      const column = ws.getColumn(colIdx + 1);
      column.width = Math.min(Math.max(maxLen + 4, 14), 50);
    });

    // 9. Write workbook to buffer and trigger browser download
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  } catch (err) {
    console.error('Failed to export table to Excel:', err);
    alert('Excel export failed. Please try again.');
  }
}

/**
 * Print a table with official university letterhead via a clean hidden iframe
 */
export function printTable(
  target: HTMLTableElement | StructuredTableData,
  customTitle?: string
): void {
  try {
    const data: StructuredTableData =
      target instanceof HTMLTableElement ? extractTableData(target, customTitle) : target;

    const title = data.title || 'MPKV_Document';
    const timestamp = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    // Remove existing print iframe if any
    const oldIframe = document.getElementById('mpkv-print-iframe');
    if (oldIframe) {
      oldIframe.remove();
    }

    const iframe = document.createElement('iframe');
    iframe.id = 'mpkv-print-iframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document || iframe.contentDocument;
    if (!doc) {
      throw new Error('Unable to access print iframe document');
    }

    const printHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${escapeHtml(title)} - MPKV Rahuri</title>
        <style>
          @page {
            size: A4 auto;
            margin: 12mm 15mm;
          }
          * {
            box-sizing: border-box;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            color: #111827;
            background: #ffffff;
            margin: 0;
            padding: 0;
            font-size: 10pt;
            line-height: 1.4;
          }
          .letterhead {
            border-bottom: 2px solid #047857;
            padding-bottom: 12px;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }
          .letterhead-title {
            text-align: left;
          }
          .univ-name-mr {
            font-size: 14pt;
            font-weight: 800;
            color: #064e3b;
            margin: 0;
          }
          .univ-name-en {
            font-size: 11pt;
            font-weight: 700;
            color: #1e293b;
            margin: 2px 0 0 0;
          }
          .univ-meta {
            font-size: 8.5pt;
            color: #64748b;
            margin: 2px 0 0 0;
          }
          .doc-banner {
            background-color: #f8fafc;
            border-left: 4px solid #047857;
            padding: 8px 12px;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .doc-title {
            font-size: 12pt;
            font-weight: 700;
            color: #0f172a;
            margin: 0;
          }
          .doc-meta {
            font-size: 8.5pt;
            color: #64748b;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 9.5pt;
            margin-top: 8px;
          }
          thead {
            display: table-header-group;
          }
          tr {
            page-break-inside: avoid;
          }
          th {
            background-color: #f1f5f9;
            color: #0f172a;
            font-weight: 700;
            text-align: left;
            border: 1px solid #94a3b8;
            padding: 8px 10px;
          }
          td {
            border: 1px solid #cbd5e1;
            padding: 6px 10px;
            vertical-align: top;
          }
          tbody tr:nth-child(even) {
            background-color: #f8fafc;
          }
          .print-footer {
            margin-top: 24px;
            padding-top: 8px;
            border-top: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            font-size: 8pt;
            color: #64748b;
          }
        </style>
      </head>
      <body>
        <div class="letterhead">
          <div class="letterhead-title">
            <h1 class="univ-name-mr">महात्मा फुले कृषि विद्यापीठ, राहुरी</h1>
            <h2 class="univ-name-en">MAHATMA PHULE KRISHI VIDYAPEETH, RAHURI</h2>
            <p class="univ-meta">मध्यवर्ती परिसर, राहुरी, जि. अहिल्यानगर - ४१३७२२, महाराष्ट्र | Central Campus, Rahuri, Maharashtra</p>
          </div>
        </div>

        <div class="doc-banner">
          <div>
            <h3 class="doc-title">${escapeHtml(title)}</h3>
            ${data.subtitle ? `<p style="margin:2px 0 0 0;font-size:9pt;color:#475569;">${escapeHtml(data.subtitle)}</p>` : ''}
          </div>
          <div class="doc-meta">
            मुद्रण दिनांक / Date: ${escapeHtml(timestamp)}
          </div>
        </div>

        <table>
          <thead>
            <tr>
              ${data.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${data.rows
              .map(
                (row) => `
              <tr>
                ${row.map((cell) => `<td>${escapeHtml(String(cell ?? '-'))}</td>`).join('')}
              </tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="print-footer">
          <span>अधिकृत संकेतस्थळ: https://mpkv.ac.in | Official Portal Document</span>
          <span>एकूण नोंदी / Records: ${data.rows.length}</span>
        </div>
      </body>
      </html>
    `;

    doc.open();
    doc.write(printHtml);
    doc.close();

    // Trigger print after iframe renders
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      // Remove iframe after 2 seconds
      setTimeout(() => {
        iframe.remove();
      }, 2000);
    }, 250);
  } catch (err) {
    console.error('Failed to print table:', err);
    window.print();
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
