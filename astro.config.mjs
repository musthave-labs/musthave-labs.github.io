import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://musthave-labs.github.io',
  trailingSlash: 'ignore',
  markdown: { shikiConfig: { theme: 'github-light', wrap: true } },
});
