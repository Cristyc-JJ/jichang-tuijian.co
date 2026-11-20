import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichang-tuijian.co',
  integrations: [sitemap({ filter: (page) => !/\/404(?:\.html|\/)$/.test(page) && !/\/jichang\/[^/]+\/$/.test(page) })],
  output: 'static',
  trailingSlash: 'always'
});
