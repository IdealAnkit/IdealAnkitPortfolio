import { defineConfig } from 'astro/config';

// SITE_BASE is only set for the preview copy (for example "portfolio-preview").
export default defineConfig({
  site: 'https://idealankit.me',
  base: `/${process.env.SITE_BASE ?? ''}`,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  markdown: { shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, wrap: false } },
  devToolbar: { enabled: false },
});
