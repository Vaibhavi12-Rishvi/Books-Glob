// @ts-check
// Architecture rules, enforced. `npm run lint` must pass before merge (and it is
// what stops AI-generated code from breaking the project conventions).
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended, ...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'app', style: 'camelCase' }],
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'app', style: 'kebab-case' }],

      // RULE: HTML only in .html, CSS only in .scss. Zero inline template/styles.
      '@angular-eslint/component-max-inline-declarations': ['error', { template: 0, styles: 0, animations: 0 }],

      // RULE: interfaces & types live in *.model.ts under a models/ folder only.
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSInterfaceDeclaration',
          message: 'Declare interfaces in a models/*.model.ts file, not here.',
        },
        {
          selector: 'TSTypeAliasDeclaration',
          message: 'Declare types in a models/*.model.ts file, not here.',
        },
        {
          selector: 'TSEnumDeclaration',
          message: 'Declare enums in a models/*.model.ts file, not here.',
        },
      ],
    },
  },
  {
    // Models are the one place types are allowed.
    files: ['src/app/models/**/*.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    // RULE: components/pages never call HTTP directly. Business logic belongs in services/stores.
    files: ['src/app/**/*.ts'],
    ignores: ['**/app.config.ts', '**/*.service.ts', '**/*.store.ts', '**/*.interceptor.ts', '**/*.spec.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: '@angular/common/http', message: 'HTTP calls go in a *.service.ts, not in components/pages.' },
            { name: 'primeng/api', importNames: ['MessageService', 'ConfirmationService'], message: 'Use NotificationService / ConfirmService instead.' },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.spec.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: { '@angular-eslint/template/label-has-associated-control': 'off' }, // PrimeNG wraps inputs
  },
);
