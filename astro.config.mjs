// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com',
  // Update `base` if you deploy to a subpath (e.g. GitHub Pages project site).
  // base: '/ap-physics',
  build: {
    format: 'directory',
  },
});
