import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Custom domain: served from the root. public/CNAME is copied into dist/.
export default defineConfig({
  site: 'https://ros.tengbps.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
