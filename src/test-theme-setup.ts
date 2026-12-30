import { Theme } from '@primeuix/styled';
import Aura from '@primeuix/themes/aura';

// Register the same PrimeNG theme the app uses (see app.config.ts). ng test runs Vitest
// non-isolated, so ThemeService's deferred updatePreset() can fire while a later spec file
// is running; without a full preset in place that leaves Theme without options and every
// PrimeNG component then throws "Cannot read properties of undefined (reading 'transform')".
Theme.setTheme({ preset: Aura, options: { darkModeSelector: '.app-dark' } });
