import {films} from '../../films';
export function getStaticPaths(){
  return films.flatMap(f=>f.tracks.map(({lang})=>({params:{track:f.slug+'.'+lang},props:{f,lang}})));
}
const time = n=>new Date(Math.round(n*1000)).toISOString().slice(11,23);
export function GET({props:{f,lang}}){
  const lines=f.cues.map(([a,b,zh,en])=>time(a)+' --> '+time(b)+'\n'+(lang==='zh'?zh:en));
  return new Response('WEBVTT\n\n'+lines.join('\n\n')+'\n',{headers:{'Content-Type':'text/vtt; charset=utf-8'}});
}
