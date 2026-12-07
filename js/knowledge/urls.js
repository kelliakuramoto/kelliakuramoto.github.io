import { setHash } from '../dom.js';
import { nav } from './state.js';

// ---- URLs ---------------------------------------------------------
// Links shared before the rename (#mymind/...) still work: the old address is swapped for the new one before any page reads it,
// both when the site loads and when only the #hash of the address is changed (the page doesn't reload then, it just fires popstate).
// This listener is added first, so it runs before the routers' own popstate listeners.
const upgradeOldHash = () => {
  if (/^#mymind(\/|$)/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + location.hash.replace('#mymind', '#thelab'));
};
upgradeOldHash();
window.addEventListener('popstate', upgradeOldHash);

// Whatever is open in Knowledge is mirrored in the address bar as #thelab/<kind>/<id>, or #thelab/<kind>/<id>/<heading> when it was opened at a heading,
// so any page can be linked to directly and the browser Back button works.
export const hashFor = page =>
  page ? `#thelab/${page.kind}/${encodeURIComponent(page.id)}${page.heading ? `/${encodeURIComponent(page.heading)}` : ''}` : '#thelab';

export function setUrl(next, { replace = false } = {}) {
  if (location.hash === next) return;   // already there (e.g. we got here via Back / a pasted link)
  if (next.startsWith('#thelab') && !location.hash.startsWith('#thelab')) {
    nav.hashBefore = location.hash;
  }
  setHash(next, { replace });
}
