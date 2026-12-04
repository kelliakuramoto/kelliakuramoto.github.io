import { isOpen, overview, reader, readerContent, readerType, view } from './state.js';

// ---- Motion: every page change uses the same fades as the CSS ----
// Durations come from the same tokens as the CSS (both are 0 for reduced motion).
const cssSeconds = name => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) * 1000 || 0;
export const VIEW_MS = cssSeconds('--motion-view');       // overview <-> reader crossfade
export const LAYER_MS = cssSeconds('--motion-view');    // the whole Knowledge layer fading in / out
const EASE_OUT = getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim() || 'ease-out';

// Runs `change` with the CSS transitions switched off, so it takes effect at once (used while the layer is hidden)
export function instant(change) {
  const els = [overview, reader];
  els.forEach(el => { el.style.transition = 'none'; });
  change();
  void reader.offsetWidth;                          // apply it before the transitions come back
  els.forEach(el => { el.style.transition = ''; });
}

// Crossfades `elements()`: the old ones are copied into an overlay that fades out while `change` swaps in the new ones, which fade in over the same
// time (--motion-view) with the same ease-out as every other page fade, so the page never goes blank in between. The overlay sits where the old page
// was on screen (clipped to the Knowledge view), so it stays put while the new page scrolls to its start. `elements` is a function because the change
// can replace them.
export function fadeSwap(elements, change) {
  const box = view.getBoundingClientRect();
  const overlay = document.createElement('div');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.inert = true;
  Object.assign(overlay.style, {
    position: 'fixed', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
    overflow: 'hidden', pointerEvents: 'none', zIndex: 'calc(var(--z-overlay) + 1)',
  });
  elements().forEach(el => {
    const rect = el.getBoundingClientRect();
    const copy = el.cloneNode(true);
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(child => child.removeAttribute('id'));
    Object.assign(copy.style, { position: 'absolute', left: `${rect.left - box.left}px`, top: `${rect.top - box.top}px`, width: `${rect.width}px`, margin: '0' });
    overlay.append(copy);
  });
  document.body.append(overlay);

  change();
  const timing = { duration: VIEW_MS, easing: EASE_OUT };
  elements().forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, fill: 'backwards' }));
  overlay.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, fill: 'forwards' }).finished.then(() => overlay.remove());
}

// Page -> page while the reader is already open: the old page dissolves into the new one. From the overview (or a hidden layer) the CSS crossfade does the work.
export function present(render) {
  if (!reader.classList.contains('is-open') || !isOpen() || !VIEW_MS) { render(); return; }
  fadeSwap(() => [readerType, readerContent], render);
}
