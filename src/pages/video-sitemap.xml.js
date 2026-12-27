import {films,absolute} from '../films';
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function GET(){
  const entries=films.map(f=>`<url><loc>${absolute(f.watch)}</loc><video:video>
    <video:thumbnail_loc>${absolute(f.poster)}</video:thumbnail_loc>
    <video:title>${escape(f.name)}</video:title>
    <video:description>${escape(f.summary)}</video:description>
    <video:content_loc>${absolute(f.video)}</video:content_loc>
    <video:duration>${Math.round(f.seconds)}</video:duration>
    ${f.uploadDate ? '<video:publication_date>'+f.uploadDate+'</video:publication_date>' : ''}
  </video:video></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${entries.join('\n')}</urlset>`);
}
