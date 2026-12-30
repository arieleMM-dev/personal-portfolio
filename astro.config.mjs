// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { SITE } from './src/data/site.ts';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const { PUBLIC_SITE_URL } = loadEnv('production', '.', 'PUBLIC_');
export default defineConfig({
  site: PUBLIC_SITE_URL || SITE.url,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('node_modules/three/examples/')) return 'three-addons';
            if (id.includes('node_modules/three/')) return 'three-core';
            if (id.includes('node_modules/gsap/')) return 'gsap';
            if (id.includes('node_modules/ogl/')) return 'ogl';
            if (id.includes('node_modules/lenis/')) return 'lenis';
            return undefined;
          },
        },
      },
    },
  },
});
