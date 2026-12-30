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
