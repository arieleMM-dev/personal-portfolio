import type { APIRoute } from 'astro';
import { tideLayer, horizon } from '../../data/tide';

const names = ['deep', 'middle', 'crest', 'horizon'];
export const getStaticPaths = () => names.map((name, level) => ({
  params: { name }, props: { level },
}));

export const GET: APIRoute = ({ props }) => new Response(
  props.level === 3 ? horizon() : tideLayer(props.level),
  { headers: { 'Content-Type': 'image/svg+xml' } },
);
