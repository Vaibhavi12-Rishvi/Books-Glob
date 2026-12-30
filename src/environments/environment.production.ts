export const environment = {
  production: true,
  envName: 'prod' as const,
  appName: 'My App',
  /** PrimeUI license key (required by PrimeNG 22+): https://primeui.dev */
  primeNgLicenseKey: '',
  apiBase: 'https://api.example.com/api/v1',
  /** DEMO ONLY: used by features/posts. Delete together with that feature. */
  demoApiBase: 'https://jsonplaceholder.typicode.com',
};
