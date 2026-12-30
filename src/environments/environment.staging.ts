export const environment = {
  production: false,
  envName: 'staging' as const,
  appName: 'BookBridge',
  /** false = no auth backend yet: auth forms validate, then show a "design preview" notice and send nothing. */
  authConnected: false,
  /** PrimeUI license key (required by PrimeNG 22+): https://primeui.dev */
  primeNgLicenseKey: '',
  apiBase: 'https://api-staging.example.com/api/v1',
  /** DEMO ONLY: used by features/posts. Delete together with that feature. */
  demoApiBase: 'https://jsonplaceholder.typicode.com',
};
