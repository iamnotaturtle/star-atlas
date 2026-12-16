import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this project from /star-atlas/, while local preview
  // remains rooted at /.
  base: process.env.GITHUB_ACTIONS ? '/star-atlas/' : '/',
});
