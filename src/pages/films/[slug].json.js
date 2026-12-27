import {paths,listing,absolute} from '../../films';
export function getStaticPaths(){return paths()}
export function GET({props:{f}}){
  const segment = ([startSeconds,endSeconds,zh,en,spoken])=>({startSeconds,endSeconds,zh,en,spoken});
  return Response.json({...f,...listing(f),original:absolute(f.original),video:absolute(f.video),poster:absolute(f.poster),
    scenes:f.scenes.map(segment),cues:f.cues.map(segment),tracks:f.tracks.map(t=>({...t,src:absolute(t.src)}))});
}
