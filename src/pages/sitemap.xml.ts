import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { projectPath, projectOrder, inProgress } from '../data/work';
import { LOCALES, homePath } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  // Keep the experimental gallery and its test pieces out until they are indexable.
  const paths = [
    ...LOCALES.map((locale) => homePath(locale)),
    ...[...projectOrder, ...inProgress].flatMap((id) =>
      LOCALES.map((locale) => projectPath(id, locale)),
    ),
  ];
  const entries = paths.map((path) => `<url><loc>${new URL(path, site ?? SITE.url)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
