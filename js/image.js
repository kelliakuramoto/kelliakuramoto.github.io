/** Responsive pictures. `npm run images` (scripts/optimize-images.mjs) makes the WebP copies and image-manifest.js. */
import { esc } from './dom.js';
import { IMAGES } from './image-manifest.js';

// How wide a picture usually is on screen. Pass your own `sizes` where it is narrower or wider.
export const DEFAULT_SIZES = '(min-width: 800px) 60vw, 100vw';

const copy = (src, width) => src.replace(/^images\//, 'images/opt/').replace(/\.[^./]+$/, `-${width}.webp`);

// The attributes that make `src` responsive, or '' for a picture that has no copies (SVGs, new files).
//   sizes  what share of the screen it fills (see DEFAULT_SIZES)
//   lazy   false for pictures that are on screen at load
export function imgAttrs(src, { sizes = DEFAULT_SIZES, lazy = true } = {}) {
  const entry = IMAGES[src];
  if (!entry) return '';
  const { w, h, widths } = entry;
  const srcset = widths.map(width => `${copy(src, width)} ${width}w`).join(', ');
  return `src="${copy(src, widths[Math.min(1, widths.length - 1)])}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async"`;
}

// An <img> tag: img('images/a.png', { alt: 'A screen', sizes: '100vw' }). A picture without copies still renders, as a plain <img>.
export function img(src, { alt = '', className = '', ...options } = {}) {
  const attrs = imgAttrs(src, options) || `src="${esc(src)}"${options.lazy === false ? '' : ' loading="lazy"'} decoding="async"`;
  return `<img ${className ? `class="${esc(className)}" ` : ''}${attrs} alt="${esc(alt)}">`;
}
