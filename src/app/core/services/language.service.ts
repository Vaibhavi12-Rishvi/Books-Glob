import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { EN } from '../constants/i18n-en.const';
import { GU } from '../constants/i18n-gu.const';
import { STORAGE_KEYS } from '../constants/storage-keys.const';
import { Dictionary, Language } from '../../models/language.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storage = inject(StorageService);

  /** Gujarati unless the visitor picked English before. */
  readonly lang = signal<Language>(
    this.storage.get(STORAGE_KEYS.LANGUAGE) === 'en' ? 'en' : 'gu',
  );
  readonly t = computed<Dictionary>(() => (this.lang() === 'en' ? EN : GU));

  constructor() {
    effect(() => {
      document.documentElement.lang = this.lang();
    });
  }

  use(lang: Language): void {
    this.lang.set(lang);
    this.storage.set(STORAGE_KEYS.LANGUAGE, lang);
  }
}
