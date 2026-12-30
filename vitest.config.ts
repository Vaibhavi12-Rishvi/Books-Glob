import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Standalone config for running the full Angular spec suite via bare `npx vitest run` (ng test also
// covers this). The @analogjs/vite-plugin-angular plugin JIT-compiles components and inlines
// templateUrl/styleUrl so component specs can run outside of ng test's own build pipeline.
export default defineConfig({
  plugins: [angular()],
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.spec.ts'],
    setupFiles: [resolve(__dirname, 'src/test-setup.ts'), resolve(__dirname, 'src/test-theme-setup.ts')],
  },
});
