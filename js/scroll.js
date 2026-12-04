import { $, on } from './dom.js';

const scrollArea = $('#scrollArea');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- Scroll animation ------------------------------------------
// Duration and curve are the tokens --motion-scroll and --ease-scroll in styles.css.
// (Native smooth scrolling can't be given a duration or curve, so this is done by hand.)
const rootStyle = getComputedStyle(document.documentElement);
const SCROLL_MS = parseFloat(rootStyle.getPropertyValue('--motion-scroll')) * 1000;
const SCROLL_MS_PER_PX = 0.8;   // extra time per pixel scrolled
const SCROLL_MAX_MS = 4500;

// Builds an easing function from CSS-style cubic-bezier control points.
// The curve is defined by x(t) and y(t), so Newton's method solves for the t
// that matches the given progress x, then returns y at that t.
function cubicBezier(x1, y1, x2, y2) {
  const sample = (a, b, c, t) => ((a * t + b) * t + c) * t;
  const A = [1 - 3 * x2 + 3 * x1, 3 * x2 - 6 * x1, 3 * x1];
  const B = [1 - 3 * y2 + 3 * y1, 3 * y2 - 6 * y1, 3 * y1];
  return x => {
    let t = x;
    for (let i = 0; i < 8; i++) {            // Newton's method: find t where x(t) = x
      const err = sample(...A, t) - x;
      const slope = (3 * A[0] * t + 2 * A[1]) * t + A[2];
      if (Math.abs(err) < 1e-5 || slope === 0) break;
      t -= err / slope;
    }
    return sample(...B, t);
  };
}
// The curve from --ease-scroll, written as cubic-bezier(x1, y1, x2, y2)
const easeScroll = cubicBezier(...rootStyle.getPropertyValue('--ease-scroll').match(/-?[\d.]+/g).map(Number));

// Id of the running animation frame, so it can be cancelled
let scrollFrame;
const stopScroll = () => cancelAnimationFrame(scrollFrame);

// Let the user take over: touching or wheeling mid-animation cancels it
['wheel', 'touchstart'].forEach(evt =>
  window.addEventListener(evt, stopScroll, { passive: true })
);
on(scrollArea, 'wheel', stopScroll, { passive: true });

// [ BACK TO THE TOP ] at the end of a long page: an essay, experiment or question in Knowledge, a Consume detail page, a case study.
//   scroller  the element that scrolls (Knowledge view, or the detail page itself), or a function that returns it (a case study scrolls the page on mobile and the right panel on desktop)
//   host      the page's content element; the button goes at the end of it, and only shows while the page is taller than the screen
// Safe to call every time the page's content is replaced (it clears the old button first).
const watched = new WeakSet();
export function backToTop(scroller, host) {
  host.querySelector(':scope > .back-to-top')?.remove();
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'close-btn back-to-top';
  button.textContent = '[ BACK TO THE TOP ]';
  button.hidden = true;
  const area = () => (typeof scroller === 'function' ? scroller() : scroller);
  button.addEventListener('click', () => animateScrollTo(area(), 0));
  host.append(button);
  const update = () => {
    const button = host.querySelector(':scope > .back-to-top');
    if (!button) return;
    const el = area() === window ? document.scrollingElement : area();
    const top = el === document.scrollingElement ? 0 : el.getBoundingClientRect().top;
    button.hidden = true;   // measured without the button, so it can't cause its own appearance
    // Where the content itself ends, not the empty padding under it (which can make a short page scroll a little): taller than the screen?
    const bottom = host.getBoundingClientRect().bottom - parseFloat(getComputedStyle(host).paddingBottom) - top + el.scrollTop;
    button.hidden = bottom <= el.clientHeight;
  };
  update();
  if (!watched.has(host)) {   // content (images, balancing, fonts) and the window change the height after the page is drawn
    watched.add(host);
    const observer = new ResizeObserver(update);
    observer.observe(host);
    observer.observe(typeof scroller === 'function' ? document.documentElement : scroller);
    if (typeof scroller === 'function') observer.observe(scrollArea);
    host.addEventListener('backtotop:update', update);
  }
}

// Puts `target` `offset` pixels below the top of `scroller` (an element that scrolls), and keeps it there while the page settles around it: pictures
// above it load, fonts arrive, columns are placed (js/consume-detail-columns/layout.js sends 'columns:placed'). `root` is the page that holds
// the pictures and sends those events. It gives up as soon as the reader wheels, touches or presses a key, or after a while.
const ALIGN_MS = 10000;
const USER_SCROLL = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
export function alignTo(scroller, target, offset, root = scroller) {
  let done = false;
  const images = [...root.querySelectorAll('img')].filter(img => !img.complete);
  const stop = () => {
    done = true;
    clearTimeout(timer);
    root.removeEventListener('columns:placed', align);
    sizes.disconnect();
    USER_SCROLL.forEach(type => scroller.removeEventListener(type, stop));
    images.forEach(img => img.removeEventListener('load', align));
  };
  function align() {
    if (done) return;
    if (!target.isConnected) { stop(); return; }
    scroller.scrollTo({ top: scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - offset, behavior: 'instant' });   // instant: the page may scroll smoothly otherwise
  }
  const sizes = new ResizeObserver(align);   // anything above the target changing height moves it
  [scroller, ...scroller.children].forEach(el => sizes.observe(el));
  const timer = setTimeout(stop, ALIGN_MS);
  images.forEach(img => img.addEventListener('load', align, { once: true }));
  root.addEventListener('columns:placed', align);
  USER_SCROLL.forEach(type => scroller.addEventListener(type, stop, { passive: true }));   // the reader takes over
  document.fonts?.ready.then(align);
  align();
}

// Animate `container` (the window, or the scrollable right panel) to `top`. Every scroll on the site goes through here, so they all feel the same:
// the duration is --motion-scroll plus a little more for every pixel of distance (a long scroll gets longer, up to SCROLL_MAX_MS), on the --ease-scroll curve.
// Returns how long the scroll will take in ms (0 when it jumps).
export function animateScrollTo(container, top) {
  const isWindow = container === window;
  const read  = () => (isWindow ? window.scrollY : container.scrollTop);
  const write = y => (isWindow ? window.scrollTo(0, y) : (container.scrollTop = y));

  const start  = read();
  const change = top - start;

  stopScroll();
  if (reduceMotion.matches || Math.abs(change) < 1) { write(top); return 0; }

  const ms = Math.min(SCROLL_MAX_MS, SCROLL_MS + Math.abs(change) * SCROLL_MS_PER_PX);

  const t0 = performance.now();
  const step = now => {
    const p = Math.min((now - t0) / ms, 1);
    write(start + change * easeScroll(p));
    if (p < 1) scrollFrame = requestAnimationFrame(step);
  };
  scrollFrame = requestAnimationFrame(step);
  return ms;
}
