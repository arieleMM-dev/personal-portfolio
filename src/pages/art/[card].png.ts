import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { projects, projectOrder, inProgress, type Language, type ProjectId } from '../../data/work';
import { tideLayer } from '../../data/tide';

export function getStaticPaths() {
  const cards = [...projectOrder, ...inProgress].flatMap(id =>
    ['es', 'en'].map(lang => ({ params: { card: id + '-' + lang }, props: { id, lang } })));
  return [...cards, { params: { card: 'ariel' }, props: { lang: 'es' } }];
}

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// Keep the same water sculpture and project names as the page itself.
export const GET: APIRoute = async ({ props }) => {
  const { id, lang } = props as { id?: ProjectId; lang: Language };
  const title = id ? projects[id].displayTitle[lang] : 'Ariel Morillo';
  const lines = id ? title.split(' ').reduce<string[]>((rows, word) => {
    const last = rows.length - 1;
    if (last < 0 || rows[last].length + word.length >= 14) rows.push(word);
    else rows[last] += ' ' + word;
    return rows;
  }, []) : ['Ariel', 'Morillo'];
  const size = id ? Math.min(94, 820 / Math.max(...lines.map(l => l.length))) : 124;
  const waves = [0, 1, 2].map(level => tideLayer(level)
    .replace(/<svg [^>]*>|<\/svg>/g, '').replaceAll('light', 'light' + level)).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><radialGradient id="sky"><stop stop-color="#124878"/><stop offset="1" stop-color="#030916"/></radialGradient></defs>
    <rect width="1200" height="630" fill="#030916"/>
    <circle cx="870" cy="306" r="540" fill="url(#sky)"/>
    <g transform="translate(574 17) scale(1.15)">${waves}</g>
    <g font-family="sans-serif" fill="#f3fbff">
      <g stroke="#97e4ff" stroke-width="3" fill="none"><path d="M80 95l24 -12 24 12 -24 12z M80 104l24 12 24 -12 M80 113l24 12 24 -12"/></g>
      <text x="149" y="114" fill="#b6e8ff" font-size="29">${id ? 'Ariel Morillo' : 'Backend Developer'}</text>
      ${lines.map((line, i) => `<text x="74" y="${315+size*(.36+i-(lines.length-1)/2)}" font-size="${size}" font-weight="bold" letter-spacing="-3">${escapeXml(line)}</text>`).join('')}
      <text x="80" y="548" font-size="26" fill="#b6d6f3">${id ? escapeXml(projects[id].tags.slice(0,3).join('   /   ')) : 'Node.js   /   TypeScript   /   PostgreSQL'}</text>
    </g>
  </svg>`;
  const png = await sharp(new TextEncoder().encode(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
