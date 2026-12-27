import { getCollection } from 'astro:content';
import { isPublishedImage } from '../lib/published.mjs';

// Only approved series and original artwork images, never covers or detail shots.
const series = ['absence', 'brittle-thorn', 'evidence-of-the-illusion', 'nobody',
  'post-sacred', 'promised-land', 'wonderful-life'];

export async function GET({ site }) {
  const works = await getCollection('works');
  const absolute = path => new URL(path, site).href.replaceAll('&', '&amp;');
  const entries = series.map(slug => {
    const { data } = works.find(work => work.id.replace(/\.md$/, '') === slug);
    const paths = new Set([...data.images, ...(data.diptychImages || [])].map(image => image.src));
    const images = [...paths].map(path => {
      if (!isPublishedImage(path) || !path.startsWith('/images/works/' + slug + '/')) {
        throw new Error('Check artwork image for ' + slug);
      }
      return '<image:image><image:loc>' + absolute(path) + '</image:loc></image:image>';
    });
    return '<url><loc>' + absolute('/works/' + slug + '/') + '</loc>\n' + images.join('\n') + '</url>';
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
