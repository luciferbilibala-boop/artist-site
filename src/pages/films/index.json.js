import {films,listing} from '../../films';
export const GET = () => Response.json(films.map(listing));
