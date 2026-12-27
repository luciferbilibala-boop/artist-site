import { research } from '../../lib/research';
export const GET = async () => Response.json(await research());
