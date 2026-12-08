/**
 * Text Atlas — 8 structured marquee bands
 *
 * Generates a single atlas texture divided into 8 horizontal bands.
 * Each band contains a long, repeating line of dev keywords that tiles
 * seamlessly when the UV is scrolled (fract wrap).
 */

const DEV_WORDS = [
  'SOFTWARE', 'ENGINEERING', 'ARCHITECTURE', 'FRONTEND', 'BACKEND',
  'REACT', 'TYPESCRIPT', 'WEBGL', 'GSAP', 'ASTRO', 'SHADER',
  'GLSL', 'NODE', 'API', 'CSS', 'HTML', 'JAVASCRIPT', 'ANIMATION',
  'CREATIVE', 'DIGITAL', 'MOTION', 'SYSTEMS', 'PRODUCT', 'DESIGN',
  'UX', 'UI', 'CODE', 'INTERFACE', 'EXPERIENCE', 'DEVELOPMENT',
  'INFRASTRUCTURE', 'PERFORMANCE', 'RESPONSIVE', 'DEPLOY',
];

/** Number of marquee text rows in the atlas */
export const MARQUEE_ROW_COUNT = 8;

/**
 * Pick a deterministic, shuffled sequence of whole words that fits cleanly
 * inside the atlas width so UV fract wrapping never slices or merges words.
 */
function buildSeamlessRowWords(
  ctx: CanvasRenderingContext2D,
  seed: number,
  atlasWidth: number,
  minSeparatorWidth: number,
): string[] {
  const words = [...DEV_WORDS];
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.abs(((seed * 2654435761) ^ (i * 340573321)) % (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }

  const chosen: string[] = [];
  let usedWidth = 0;
  for (const word of words) {
    const wordWidth = ctx.measureText(word).width;
    const nextWidth = usedWidth + wordWidth + minSeparatorWidth;
    if (nextWidth > atlasWidth) {
      if (chosen.length === 0) {
        chosen.push(word);
        usedWidth = nextWidth;
      }
      break;
    }
    chosen.push(word);
    usedWidth = nextWidth;
  }
  return chosen;
}

export function createTextAtlasCanvas(
  width = 4096,
  height = 2048,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Strict black background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, width, height);

  const bandHeight = height / MARQUEE_ROW_COUNT;
  const fontSize = Math.floor(bandHeight * 0.52);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `500 ${fontSize}px "JetBrains Mono", "Fira Code", monospace`;
  ctx.textBaseline = 'middle';

  const dotWidth = ctx.measureText('·').width;
  const minGap = ctx.measureText('   ·   ').width;

  for (let i = 0; i < MARQUEE_ROW_COUNT; i++) {
    const rowWords = buildSeamlessRowWords(ctx, i + 1, width, minGap);
    const y = i * bandHeight + bandHeight * 0.5;
    const widths = rowWords.map((word) => ctx.measureText(word).width);
    const wordsTotal = widths.reduce((sum, w) => sum + w, 0);
    const gap = Math.max(minGap, (width - wordsTotal) / rowWords.length);

    let x = gap * 0.5;
    for (let k = 0; k < rowWords.length; k++) {
      ctx.fillText(rowWords[k], x, y);
      const dotX = x + widths[k] + (gap - dotWidth) * 0.5;
      // Wrap the trailing dot cleanly if it crosses the seam.
      ctx.fillText('·', dotX >= width ? dotX - width : dotX, y);
      x += widths[k] + gap;
    }
  }

  return canvas;
}
