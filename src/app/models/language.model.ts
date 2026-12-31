import type { EN } from '../core/constants/i18n-en.const';

export type Language = 'gu' | 'en';
export type TranslationKey = keyof typeof EN;
export type Dictionary = Record<TranslationKey, string>;

export interface LanguageOption {
  value: Language;
  label: string;
}
