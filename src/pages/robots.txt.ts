import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

export const GET: APIRoute = ({ site }) => new Response(
  `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site ?? SITE.url)}\n`,
  { headers: { 'Content-Type': 'text/plain' } },
);
