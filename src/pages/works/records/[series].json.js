import { catalogue } from '../../../lib/catalogue';
export async function getStaticPaths() {
  return (await catalogue()).map(group => ({params:{series:group.slug},props:{group}}));
}
export const GET = ({props}) => Response.json(props.group);
