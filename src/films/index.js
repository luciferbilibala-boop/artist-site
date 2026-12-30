import records from './catalog.json';
export const artist = '白海东（Hydon BAI）';
export const absolute = path => new URL(path, 'https://hydonbai.art').href;
export const clock = t => new Date(Math.round(t * 1000)).toISOString().slice(14,23).replace(/\.000$/, '');
// First publication dates belong in the catalog, never derive them from build time.
const approved = records.filter(f=>!f.reviewOnly);
if (process.env.GITHUB_ACTIONS==='true' && approved.some(f=>
  !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+]08:00$/.test(f.uploadDate) || !Number.isFinite(Date.parse(f.uploadDate))
)) {
  throw new Error('Confirm the first website publication timestamp (+08:00) before deploying new films');
}
export const films = approved.map(f => ({
  ...f, artist, watch: '/films/'+f.slug+'/', archive: '/films/'+f.slug+'.json',
  duration: 'PT'+Math.floor(f.seconds/60)+'M'+Number((f.seconds%60).toFixed(3))+'S',
  tracks: ['zh','en'].map(lang => ({lang,src:'/films/'+f.slug+'.'+lang+'.vtt'}))
}));
export const paths = () => films.map(f=>({params:{slug:f.slug},props:{f}}));
export const listing = ({name,artist,year,uploadDate,watch,archive,summary,en}) =>
  ({name,artist,year,uploadDate,watch:absolute(watch),archive:absolute(archive),summary,en});
export function schema(f) {
  const creator = {'@type':'Person','@id':absolute('/about/#artist'),name:artist,alternateName:['白海东','Hydon BAI'],url:absolute('/about/')};
  const source = {'@type':'CreativeWork',name:f.work,url:absolute(f.original),creator};
  if (f.paintings) {
    source.dateCreated = String(f.sourceYear);
    source.hasPart = f.paintings.map(p => ({
      '@type':'VisualArtwork','@id':p.id??p.url,url:p.url,name:p.zh,alternateName:p.en,
      image:p.panels?p.panels.map(panel=>absolute(panel.image)):absolute(p.image),dateCreated:source.dateCreated,creator,
      artMedium:[f.medium.zh,f.medium.en],size:p.dimensions,
      ...(p.panels && {hasPart:p.panels.map(panel=>({
        '@type':'VisualArtwork','@id':panel.url,url:panel.url,name:p.zh+' · '+panel.zh,alternateName:p.en+' · '+panel.en,
        image:absolute(panel.image),dateCreated:source.dateCreated,creator,artMedium:[f.medium.zh,f.medium.en],
        ...(panel.dimensions ? {size:panel.dimensions} : {description:panel.sizeNote})
      }))})
    }));
  }
  return {
    '@context':'https://schema.org','@type':'VideoObject','@id':absolute(f.watch)+'#film',
    name:f.name,description:f.summary,abstract:f.en,url:absolute(f.watch),
    mainEntityOfPage:absolute(f.watch),thumbnailUrl:absolute(f.poster),contentUrl:absolute(f.video),
    uploadDate:f.uploadDate,dateCreated:String(f.year),duration:f.duration,encodingFormat:'video/mp4',
    creator,isBasedOn:source,
    ...(f.width && {width:f.width,height:f.height}),
    ...(f.inner && f.paintings && {alternateName:f.inner}),
    ...(f.score && {hasPart:{'@type':'MusicComposition',name:f.score.name??'原创配乐 / Original score',description:f.score.zh+' '+f.score.en}}),
    ...(f.references && {mentions:f.references.map(ref=>({
      '@type':ref.type,name:ref.name,alternateName:ref.zh,
      ...(ref.year && {dateCreated:String(ref.year)}),
      ...(ref.director && {director:{'@type':'Person',name:ref.director}})
    }))}),
    transcript:f.cues.map(([, ,zh,en,spoken])=>[spoken,zh,en].filter(Boolean).join(' / ')).join('\n'),
    caption:f.tracks.map(t=>({'@type':'MediaObject',contentUrl:absolute(t.src),encodingFormat:'text/vtt',inLanguage:t.lang}))
  };
}
