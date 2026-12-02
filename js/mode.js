import { $$ } from './dom.js';

// Keeps the address bar in step with the open project.
// pushState doesn't fire hashchange, and it lets the browser Back button work.
export function setHash(id) {
  const next = id ? '#' + id : '';
  if (location.hash === next) return;
  history.pushState(null, '', location.pathname + location.search + next);
}

// =====================================================
// CREATE / Consume toggle
// =====================================================
const modeBtns = $$('.bottom-bar-btn');

// CSS reads body[data-mode] to crossfade the views; aria-pressed marks the active button
export function setMode(mode, { url = true } = {}) {
  document.body.dataset.mode = mode;
  modeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  document.dispatchEvent(new CustomEvent('mode:changed'));   // js/knowledge/index.js closes itself on this
  // The Consume board has its own address, #consume, to copy and share (a Consume page is #consume/media/<id>, Knowledge is #mymind/...)
  if (!url) return;
  if (mode === 'consume' && !/^#(consume|mymind)/.test(location.hash)) setHash('consume');
  else if (mode === 'create' && location.hash === '#consume') setHash('');
}

// A pasted #consume link, and Back / Forward between #consume and the home page
const modeFromHash = () => {
  if (location.hash === '#consume' && document.body.dataset.mode !== 'consume') setMode('consume', { url: false });
  else if (!location.hash && document.body.dataset.mode !== 'create') setMode('create', { url: false });
};
window.addEventListener('popstate', modeFromHash);
if (location.hash === '#consume') modeFromHash();

modeBtns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

// =====================================================
// ARROW KEYS: ← CREATE   → CONSUME
// =====================================================
document.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;   // leave browser shortcuts alone (Cmd+← = Back)

  // Don't steal arrows from typing, or from the carousels and photobook,
  // which use ← → to turn their own pages
  if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable], .carousel, .photobook-viewer, .modal')) return;   // <- edited line

  setMode(e.key === 'ArrowLeft' ? 'create' : 'consume');
});
