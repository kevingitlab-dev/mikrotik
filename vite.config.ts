import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Custom domain (ros.tengbps.com) is served from the root, so base is '/'.
// public/CNAME is copied verbatim into dist/.
export default defineConfig({
  base: '/',
  plugins: [tailwindcss()],
  build: { target: 'es2020' },
});
