import type { Language } from './language.model';

export type BookIntent = 'donate' | 'sell' | 'buy' | 'all';

export interface RegisterRequest {
  fullName: string;
  mobile: string;
  email: string;
  password: string;
  address: string;
  preferredLanguage: Language;
  intent: BookIntent;
}

export interface OtpVerifyRequest {
  mobile: string;
  otp: string;
}

/** The two ways a parent can sign in. */
export type LoginMethod = 'password' | 'otp';

/** Legal documents that can be opened from the signup form. */
export type LegalDocument = 'terms' | 'privacy';

/** One selectable answer to "what do you want to do on BookBridge?". */
export interface IntentOption {
  value: BookIntent;
  icon: string;
  label: string;
}

export type SocialProvider = 'google' | 'microsoft' | 'apple';

export interface SocialProviderOption {
  id: SocialProvider;
  /** Brand name, not translated. */
  name: string;
  icon: string;
}
