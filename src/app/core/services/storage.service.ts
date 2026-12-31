import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  get(key: string): string | null {
    try { return sessionStorage.getItem(key) ?? localStorage.getItem(key); } catch { return null; }
  }
  /** persist = false keeps the value only until the browser tab is closed. */
  set(key: string, value: string, persist = true): void {
    this.remove(key);
    try { (persist ? localStorage : sessionStorage).setItem(key, value); } catch { /* storage unavailable */ }
  }
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch { /* storage unavailable */ }
  }
  getJson<T>(key: string): T | null {
    const raw = this.get(key);
    if (!raw) return null;
    try { return JSON.parse(raw) as T; } catch { return null; }
  }
  setJson(key: string, value: unknown, persist = true): void {
    this.set(key, JSON.stringify(value), persist);
  }
}
