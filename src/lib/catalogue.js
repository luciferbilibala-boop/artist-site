import { getCollection } from 'astro:content';
import { absolute, films } from '../films';
import { artist, isDraftSeries } from './published.mjs';
import observations from './observations.json';

export const catalogueURL = absolute('/works/catalogue/');
const seriesNames = {
  absence: '不在场 / ASSENZA · Absence',
  'brittle-thorn': '徒花棘 / The Brittle Thorn',
  'post-sacred': '后神圣时代 / Post-Sacred',
  'promised-land': '前往应许之地 / Toward the Promised Land',
  'evidence-of-the-illusion': '幻觉的证据 / Neo-Cthulhu: Evidence of the Illusion',
  nobody: 'NOBODY', 'wonderful-life': 'Wonderful Life',
};
const media = { 'Monotype on paper': '纸本独幅版画', Monotype: '独幅版画', 'Oil on canvas': '布面油画' };
export const descriptionFor = id => observations[id]?.join(' ');
export const artworkURL = id => catalogueURL + '#' + id;
const slugOf = entry => entry.id.replace(/\.md$/, '');

export function facts(image) {
  const panel = ['the-inherited-loop1', 'the-inherited-loop2'].includes(image.id);
  const [zh, en] = observations[image.id] || [];
  if (!zh || !en) throw Error('Missing bilingual artwork record for ' + image.id);
  const medium = panel ? 'Oil on canvas' : image.medium;
  return {
    id: image.id, url: artworkURL(image.id), title: image.caption.split(',')[0].trim(),
    image: absolute(image.src), year: panel ? '2025' : image.year,
    medium: medium ? { zh: media[medium], en: medium } : null,
    dimensions: panel ? '40 × 60 cm' : image.dimensions || null,
    ...(panel ? { diptych: '被继承的循环 / The Inherited Loop', panel: image.id.endsWith('1') ? '左联 / Left panel' : '右联 / Right panel' } : {}),
    observation: { zh, en },
  };
}

export async function catalogue() {
  const works = await getCollection('works', ({ id }) => !isDraftSeries(id));
  const studio = await getCollection('studio');
  const seen = new Set();
  return works.sort((a,b) => a.data.order - b.data.order).map(entry => {
    const slug = slugOf(entry);
    const path = '/works/' + slug + '/';
    const film = films.find(f => f.original === path);
    const images = [...entry.data.images, ...(entry.data.diptychImages || [])];
    const records = images.map(image => {
      if (seen.has(image.id)) throw Error('Duplicate artwork identifier ' + image.id);
      seen.add(image.id);
      const sheet = studio.find(s => s.data.sourceSeries === slug && s.data.sourceWork === image.id);
      return { ...facts(image), ...(sheet ? {studio: absolute('/studio/' + slugOf(sheet) + '/')} : {}) };
    });
    return {
      slug, name: seriesNames[slug] || entry.data.title, series: absolute(path),
      archive: absolute('/works/records/' + slug + '.json'), artist,
      ...(film ? { seriesFilm: {name:film.name, url:absolute(film.watch), source:film.work} } : {}),
      records,
    };
  });
}
