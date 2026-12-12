import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep editor/parser dependencies behind the lazy lesson route. Avoid a
        // single vendor chunk that would preload them with the application shell.
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          const path = id.replaceAll('\\', '/');
          if (/node_modules\/(?:@codemirror|@lezer|codemirror|style-mod|w3c-keyname|crelt)\//.test(path)) return 'editor';
          if (/node_modules\/(?:parse5|entities|postcss)\//.test(path)) return 'html-css-parsers';
        },
      },
    },
  }, test: { environment: 'jsdom' } });
