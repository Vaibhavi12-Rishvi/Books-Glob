import type { TranslationKey } from './language.model';

export interface NavItem {
  label: TranslationKey;
  icon: string;
  route: string;
  /** Only show when the user has one of these roles. Empty = everyone. */
  roles?: string[];
}
