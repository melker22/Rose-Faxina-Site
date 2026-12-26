// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rosefaxina.com',
  output: 'static',
  trailingSlash: 'always',
  // Keep HTML whitespace rules: the JSX-like default drops spaces between inline elements.
  compressHTML: true,
  // The Content-Security-Policy in public/.htaccess allows no inline script or style.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
