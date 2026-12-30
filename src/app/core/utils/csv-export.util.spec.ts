import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { asExcelText, downloadCsv } from './csv-export.util';

describe('asExcelText', () => {
  it('should wrap all-digit values so Excel keeps them as text', () => {
    expect(asExcelText('9781234567890')).toBe('="9781234567890"');
    expect(asExcelText('0012345')).toBe('="0012345"');
  });

  it('should leave non-numeric values unchanged', () => {
    expect(asExcelText('978-1-23456-789-0')).toBe('978-1-23456-789-0');
    expect(asExcelText('SKU-1')).toBe('SKU-1');
  });

  it('should return an empty string for empty / null-ish values', () => {
    expect(asExcelText('')).toBe('');
    expect(asExcelText(null)).toBe('');
    expect(asExcelText(undefined)).toBe('');
  });
});

// downloadCsv (shared util) test suite.
describe('downloadCsv', () => {
  let createObjectURLSpy: ReturnType<typeof vi.spyOn>;
  let revokeObjectURLSpy: ReturnType<typeof vi.spyOn>;
  let clickSpy: ReturnType<typeof vi.spyOn>;
  let capturedBlob: Blob | undefined;

  beforeEach(() => {
    capturedBlob = undefined;
    createObjectURLSpy = vi.spyOn(URL, 'createObjectURL').mockImplementation((obj) => {
      capturedBlob = obj as Blob;
      return 'blob:mock-url';
    });
    revokeObjectURLSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const readBlobText = (blob: Blob): Promise<string> => blob.text();

  it('should download an empty csv blob when rows is empty', async () => {
    downloadCsv('empty.csv', []);

    expect(await readBlobText(capturedBlob!)).toBe('');
    expect(capturedBlob!.type).toBe('text/csv;charset=utf-8;');
  });

  it('should download an empty csv blob when rows is null-ish', () => {
    downloadCsv('empty.csv', null as unknown as Record<string, unknown>[]);

    expect(createObjectURLSpy).toHaveBeenCalled();
  });

  it('should write headers from the keys of the first row', async () => {
    downloadCsv('data.csv', [{ name: 'Widget', qty: 5 }]);

    const text = await readBlobText(capturedBlob!);
    expect(text.split('\r\n')[0]).toBe('name,qty');
  });

  it('should write one line per row in header order', async () => {
    downloadCsv('data.csv', [
      { name: 'Widget', qty: 5 },
      { name: 'Gadget', qty: 2 },
    ]);

    const lines = (await readBlobText(capturedBlob!)).split('\r\n');
    expect(lines).toEqual(['name,qty', 'Widget,5', 'Gadget,2']);
  });

  it('should quote and escape values containing commas, quotes, or newlines', async () => {
    downloadCsv('data.csv', [{ note: 'has, comma' }, { note: 'has "quote"' }, { note: 'line\nbreak' }]);

    const lines = (await readBlobText(capturedBlob!)).split('\r\n');
    expect(lines[1]).toBe('"has, comma"');
    expect(lines[2]).toBe('"has ""quote"""');
    expect(lines[3]).toBe('"line\nbreak"');
  });

  it('should render null and undefined values as empty strings', async () => {
    downloadCsv('data.csv', [{ a: null, b: undefined }]);

    const lines = (await readBlobText(capturedBlob!)).split('\r\n');
    expect(lines[1]).toBe(',');
  });

  it('should stringify Date values', async () => {
    const date = new Date(2026, 0, 1);
    downloadCsv('data.csv', [{ createdAt: date }]);

    const lines = (await readBlobText(capturedBlob!)).split('\r\n');
    expect(lines[1]).toBe(date.toString());
  });

  it('should trigger an anchor click with the given filename', () => {
    downloadCsv('export.csv', [{ a: 1 }]);

    expect(clickSpy).toHaveBeenCalled();
  });

  it('should revoke the object url after triggering the download', () => {
    downloadCsv('export.csv', [{ a: 1 }]);

    expect(revokeObjectURLSpy).toHaveBeenCalledWith('blob:mock-url');
  });
});
