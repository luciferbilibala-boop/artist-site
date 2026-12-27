// Keep draft series out of public discovery until their artwork is confirmed.
export const isDraftSeries = id => ['other', 'sculpture'].includes(id.replace(/\.md$/, ''));
export const isPublishedImage = src => !!src && !src.includes('/placeholder/');
export const artist = {
  '@type': 'Person', '@id': 'https://hydonbai.art/about/#artist',
  name: '白海东', alternateName: 'Hydon BAI', url: 'https://hydonbai.art/about/',
};
