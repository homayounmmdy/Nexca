import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
   plugins: [react()],
   resolve: {
      alias: {
         '@': path.resolve(__dirname, './src'),
      },
      // The workspace packages (@nexca/ui, @nexca/templates) resolve React from
      // the repo root; make sure every import shares a single copy.
      dedupe: ['react', 'react-dom'],
   },
   test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/tests/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      server: {
         deps: {
            // svg-world-maps ships ESM that Node cannot import directly from dist.
            inline: ['svg-world-maps'],
         },
      },
   },
});
