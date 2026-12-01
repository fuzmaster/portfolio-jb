import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jacobbritten.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
