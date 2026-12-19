import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://2neoyoung-ellen.github.io',
  trailingSlash: 'ignore',
  markdown: { shikiConfig: { theme: 'github-light', wrap: true } },
});
