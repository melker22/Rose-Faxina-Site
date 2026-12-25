// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rosefaxina.com',
  output: 'static',
  // Keep HTML whitespace rules: the JSX-like default drops spaces between inline elements.
  compressHTML: true,
});
