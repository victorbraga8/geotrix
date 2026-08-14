import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gotrix-sao-goncalo.com.br',
  integrations: [sitemap()],
  output: 'static',
});