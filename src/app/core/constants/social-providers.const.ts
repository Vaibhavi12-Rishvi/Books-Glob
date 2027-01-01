import type { SocialProviderOption } from '../../models/auth.model';

/** Social sign-in buttons, in the order they are shown. */
export const SOCIAL_PROVIDERS: SocialProviderOption[] = [
  { id: 'google', name: 'Google', icon: 'pi pi-google' },
  { id: 'microsoft', name: 'Microsoft', icon: 'pi pi-microsoft' },
  { id: 'apple', name: 'Apple', icon: 'pi pi-apple' },
];
