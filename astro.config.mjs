// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jasperkooij.com',

  vite: {
    plugins: [tailwindcss()],
    ssr: {
      external: ['sharp']
    }
  },

  adapter: cloudflare({
    routes: {
      extend: {
        exclude: [
          { pattern: '/sitemap-index.xml' },
          { pattern: '/sitemap-0.xml' },
          { pattern: '/llms.txt' },
        ]
      }
    }
  }),
  integrations: [svelte(), sitemap()]
});