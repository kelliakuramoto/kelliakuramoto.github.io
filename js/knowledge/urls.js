import { setHash } from '../dom.js';
import { nav } from './state.js';

// ---- URLs ---------------------------------------------------------
// Whatever is open in Knowledge is mirrored in the address bar as #mymind/<kind>/<id>, or #mymind/<kind>/<id>/<heading> when it was opened at a heading,
// so any page can be linked to directly and the browser Back button works.
export const hashFor = page =>
  page ? `#mymind/${page.kind}/${encodeURIComponent(page.id)}${page.heading ? `/${encodeURIComponent(page.heading)}` : ''}` : '#mymind';

export function setUrl(next, { replace = false } = {}) {
  if (location.hash === next) return;   // already there (e.g. we got here via Back / a pasted link)
  if (next.startsWith('#mymind') && !location.hash.startsWith('#mymind')) {
    nav.hashBefore = location.hash;
  }
  setHash(next, { replace });
}
