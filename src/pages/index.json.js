import { artist } from '../lib/published.mjs';
import { absolute, films } from '../films';
import { catalogueURL } from '../lib/catalogue';
import { getCollection } from 'astro:content';

export async function GET() {
  const notes = await getCollection('notes');
  return Response.json({
    artist, works: absolute('/works/index.json'), catalogue: catalogueURL,
    research: absolute('/research/index.json'),
    method: absolute('/method/'), essay: absolute('/method/essay/'),
    studio: absolute('/studio/'), archive: absolute('/archive/'),
    writings: notes.map(n => ({name:n.data.title,url:absolute('/notes/'+n.slug+'/')})),
    films: absolute('/films/index.json'),
    filmSources: films.map(f => ({film:f.name, watch:absolute(f.watch), original:f.work, source:absolute(f.original)})),
  });
}
