function escapeCsvValue(value: string | number | boolean | Date | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = value instanceof Date ? value.toString() : String(value);
  return /["\n\r,]/.test(str) ? `"${str.replaceAll('"', '""')}"` : str;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// Excel parses long digit strings (ISBNs, barcodes, numeric SKUs) as numbers —
// showing them in scientific notation and dropping leading zeros. Wrapping
// them as ="…" makes Excel keep the exact text. Non-numeric values are
// returned unchanged so they stay clean in other tools.
export function asExcelText(value: string | null | undefined): string {
  if (!value) return '';
  return /^\d+$/.test(value) ? `="${value}"` : value;
}

// Generic, reusable CSV download helper — not coupled to any one feature's
// row shape. Column order follows the keys of the first row.
export function downloadCsv(filename: string, rows: Record<string, unknown>[]): void {
  if (!rows || rows.length === 0) {
    triggerDownload(new Blob([''], { type: 'text/csv;charset=utf-8;' }), filename);
    return;
  }

  const headers = Object.keys(rows[0]);
  const lines = [
    headers.map(escapeCsvValue).join(','),
    ...rows.map((row) =>
      headers.map((h) => escapeCsvValue(row[h] as string | number | boolean | Date | null | undefined)).join(','),
    ),
  ];

  triggerDownload(new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' }), filename);
}
