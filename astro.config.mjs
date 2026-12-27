import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { isDraftSeries } from './src/lib/published.mjs';

export default defineConfig({
  site: 'https://hydonbai.art',
  integrations: [sitemap({
    filter(url) {
      const [, section, slug] = new URL(url).pathname.split('/');
      return section !== 'works' || !slug || !isDraftSeries(slug);
    },
  })],
});
