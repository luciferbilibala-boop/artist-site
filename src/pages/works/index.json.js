import { catalogue, catalogueURL } from '../../lib/catalogue';
import { artist } from '../../lib/published.mjs';
export async function GET() {
  const groups = await catalogue();
  const series = groups.map(({name,series,archive,seriesFilm,records}) => ({
    name, url: series, archive, seriesFilm,
    items: records.map(({title,url}) => ({title,url})),
  }));
  return Response.json({artist,catalogue:catalogueURL,series});
}
