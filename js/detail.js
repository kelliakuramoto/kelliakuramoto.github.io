import { $, on, setHash } from './dom.js';
import { onEscape } from './escape.js';
import { get, refKey } from './content/index.js';
import { detailHTML, detailTarget, hasDetail, peekFor } from './content/kinds.js';
import { questionsReady } from './knowledge/questions.js';
import { PROJECTS } from './project-data.js';
import { projectTile } from './navigation.js';
import { backToTop } from './scroll.js';

// =====================================================
// CONSUME DETAIL PAGE
// Clicking a card with data-detail="media:id" fades in this page over the board (the same fade as the
// Knowledge layer). What is on it comes from the graph: see detailParts() in js/content/kinds.js.
// Its header says CONSUME. The pieces are shuffled every time it opens.
// A page opened from a link on another page (a thought, a quote's parent...) fades in on top of it, and closing it fades back to that page.
// The open page is mirrored in the address bar as #consume/media/<id>, so it can be linked to and Back / Forward work.
// A link to a book, podcast or poem inside an essay does what its card on the board does: with something attached it opens this
// page on top of the essay (and the link is not followed); with nothing attached it follows the link as before.
// =====================================================

const base = $('#consumeDetail');
const board = $('#consumeView');
const knowledge = $('#myMindView');

// The open pages, bottom to top. The first is the markup in index.html; a page opened from another one is a copy of it on top,
// so it fades in over the page it came from, and closing it fades back to that page exactly as it was (scroll position and all).
//   over   it was opened from a link inside Knowledge, so it sits on top of the Knowledge layer too
const layers = [];   // { ref, el, over, returnFocus }
let hashBefore = '';   // the hash to restore when the last page closes

const top = () => layers[layers.length - 1];
const isOpen = () => layers.length > 0;
const contentOf = el => el.querySelector('.consume-detail-content');
const hashFor = ref => `#consume/${ref.replace(':', '/')}`;

// ---- URLs ---------------------------------------------------------
const DETAIL_HASH = /^#consume\/media\/([^/]+)$/;

// A thought marked 'full' (thoughts.js) spans two columns of the page
const FULL = 'media-card--full';

// ---- Four-column page -------------------------------------
// Column 1 is the card as it is on the board, columns 2-3 scroll with the links, column 4 shows a reference while a link is hovered.
// The red line beside the links goes light gray once they scroll, and a red stretch of it shows how far down you are.
// Every related item is one column wide; one marked wide (width: 'full' in the data) takes two. Cards go under the shortest column(s).
function layoutD4(area) {
  const boardEl = area.querySelector('.consume-detail-board');
  if (!boardEl) return;
  const cards = [...boardEl.children];
  let last = '';
  const place = () => {
    let width = boardEl.clientWidth;
    if (!width) return;
    const gap = parseFloat(getComputedStyle(boardEl).columnGap) || 0;
    // The page has as many columns as the Consume board (--board-cols columns, none narrower than --board-col-min, in styles.css): the card takes one, the items the rest
    const d4 = boardEl.closest('.d4'), root = getComputedStyle(document.documentElement);
    const rem = parseFloat(root.fontSize), min = parseFloat(root.getPropertyValue('--board-col-min')) * rem, most = parseInt(root.getPropertyValue('--board-cols'), 10);
    const total = Math.max(1, Math.min(most, Math.floor(((d4 ? d4.clientWidth : width) + gap) / (min + gap))));
    if (d4) { d4.style.setProperty('--d4-cols', total); d4.classList.toggle('is-stacked', total === 1); d4.classList.toggle('is-two', total === 2); width = boardEl.clientWidth; }
    const cols = Math.max(1, total - 1), slots = cols;
    const colW = (width - gap * (slots - 1)) / slots;
    const wide = card => card.classList.contains(FULL) && cols > 1;
    // A thought marked 'full' (thoughts.js) spans two columns; 'three-quarters' spans two at three quarters of their width, centred; the rest are one column
    const quarters = card => card.classList.contains('media-card--three-quarters');
    cards.forEach(card => { card.style.width = `${wide(card) ? (colW * 2 + gap) * (quarters(card) ? 0.75 : 1) : colW}px`; });
    const sizes = cards.map(card => Math.round(card.offsetHeight)).join();
    const signature = `${width}|${sizes}`;
    if (signature === last) return;
    last = signature;
    // Cards are balanced: each order is packed with every card under the shortest column(s), leftmost first, and the order that makes the page
    // shortest, with the columns ending as evenly as possible, is kept. The same page always comes out the same (the orders tried are seeded).
    const items = cards.map((card, i) => ({ card, i, h: card.offsetHeight, span: wide(card) ? 2 : 1 }));
    const hasWide = items.some(item => item.span === 2);
    const pack = order => {
      const heights = Array(cols).fill(0), spots = [];
      order.forEach(({ card, h, span }) => {
        let start = 0, top = Infinity;
        for (let c = 0; c + span <= cols; c++) {
          const reach = Math.max(...heights.slice(c, c + span));
          // wide cards go to the leftmost spot; single-column cards to the rightmost when there are wide cards (so the two kinds sort into their own
          // columns), otherwise to the leftmost, so the items fill left to right and no column is left empty before a filled one
          if (span === 1 && hasWide ? reach <= top : reach < top) { top = reach; start = c; }
        }
        spots.push({ card, start, top });
        for (let c = start; c < start + span; c++) heights[c] = top + h + gap;
      });
      return { spots, heights, tall: Math.max(...heights), spread: Math.max(...heights) - Math.min(...heights) };
    };
    let seed = items.length * 2654435761 % 4294967296;
    const random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const orders = [items, [...items].sort((a, b) => b.h - a.h || a.i - b.i)];   // as written, and tallest first
    for (let n = 0; n < 400; n++) orders.push(items.map(item => [random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item));
    let best = null;
    orders.forEach(order => { const packed = pack(order); if (!best || packed.tall < best.tall - 1 || (Math.abs(packed.tall - best.tall) <= 1 && packed.spread < best.spread)) best = packed; });
    best.spots.forEach(({ card, start, top }) => {
      card.style.left = `${start * (colW + gap) + (wide(card) && quarters(card) ? (colW * 2 + gap) * 0.125 : 0)}px`;
      card.style.top = `${top}px`;
    });
    const heights = best.heights;
    boardEl.dataset.colw = colW;
    boardEl.style.height = `${Math.max(0, ...heights) - gap}px`;
  };
  let queued = false;
  const again = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; place(); }); };
  const observer = new ResizeObserver(again);
  observer.observe(boardEl);
  cards.forEach(card => observer.observe(card));
  document.fonts?.ready.then(again);
  place();
}

function initD4(el) {
  const d4 = el.querySelector('.d4');
  if (!d4) return;
  const links = d4.querySelector('.d4-links'), refBox = d4.querySelector('.d4-ref');
  layoutD4(links);
  // [ BACK TO THE TOP ] under the items when the page is taller than the screen: the related items scroll on a wide screen, the whole page in one column
  backToTop(() => (getComputedStyle(links).overflowY !== 'visible' ? links : el), links.querySelector('.consume-detail-board'));
  // The reference card appears beside the card that holds the link, and fades in. The other related items step aside; the card with the link stays.
  // A link in the description under the item has no related card to stay beside: all the related items step aside and the reference takes the first of their columns.
  let source = null, clearTimer = 0;
  const show = (link, y) => {
    // a [[project:id]] link shows the project's tile, like on the home page; any other link shows its item
    const project = link.dataset.project && PROJECTS.find(p => p.id === link.dataset.project), item = !project && get(link.dataset.ref);
    if (!(project || item) || d4.classList.contains('is-stacked')) return;   // one stacked column: no preview
    clearTimeout(clearTimer);
    refBox.innerHTML = project ? projectTile(project) : peekFor(item, link.dataset.block);
    const gap = parseFloat(getComputedStyle(links.querySelector('.consume-detail-board')).columnGap) || 0;
    const board = links.querySelector('.consume-detail-board');
    const dr = d4.getBoundingClientRect(), br = board.getBoundingClientRect(), inDesc = !!link.closest('.d4-why'), home = inDesc ? null : link.closest('.media-card') || link, hr = (home || link).getBoundingClientRect();
    const w = parseFloat(board.dataset.colw) || (dr.width - 3 * gap) / 4;   // as wide as a related-items column
    // Next to the card that holds the link, in whichever of the three columns is free beside it: the column after it, or the one before when it sits last
    const step = w + gap, cols = Math.max(1, Math.round((br.width + gap) / step));
    const first = Math.round((hr.left - br.left) / step), last = Math.round((hr.right - br.left + gap) / step) - 1;
    // with a single column of related items the item steps aside and the reference takes its column
    const col = inDesc ? 0 : cols === 1 ? -1 : last + 1 < cols ? last + 1 : first - 1 >= 0 ? first - 1 : last;
    refBox.style.width = `${w}px`;
    refBox.style.left = `${br.left - dr.left + col * step}px`;
    // the line of the link you are on (a link can wrap over several lines)
    const lines = [...link.getClientRects()];
    const lr = (y == null ? lines[0] : lines.reduce((a, b) => Math.abs(b.top + b.height / 2 - y) < Math.abs(a.top + a.height / 2 - y) ? b : a)) || link.getBoundingClientRect();
    refBox.style.top = `${Math.max(0, Math.min(lr.top + lr.height / 2 - dr.top - refBox.offsetHeight / 2, dr.height - refBox.offsetHeight))}px`;   // centred on the link's line, nudged to stay fully visible near the top or bottom
    void refBox.offsetWidth;   // so the fade runs from the card's starting state
    refBox.classList.add('is-on');
    source?.classList.remove('is-peek-source');
    source = home; home?.classList.add('is-peek-source');
    d4.classList.toggle('is-peeking-desc', inDesc);
    d4.classList.add('is-peeking');
  };
  const hide = () => {
    refBox.classList.remove('is-on');
    d4.classList.remove('is-peeking', 'is-peeking-desc');
    source?.classList.remove('is-peek-source'); source = null;
    clearTimer = setTimeout(() => refBox.replaceChildren(), (parseFloat(getComputedStyle(refBox).transitionDuration) || 0) * 1000 + 50);   // once it has faded out
  };
  // links in the related items, and in the description under the item
  const peekLink = e => { const l = e.target.closest('.ref-link[data-ref], [data-project]'); return l && l.closest('.d4-links, .d4-why') ? l : null; };
  d4.addEventListener('mouseover', e => { const l = peekLink(e); if (l) show(l, e.clientY); });
  d4.addEventListener('mouseout', e => { const l = peekLink(e); if (l && !l.contains(e.relatedTarget)) hide(); });
  d4.addEventListener('focusin', e => { const l = peekLink(e); if (l) show(l); });
  d4.addEventListener('focusout', e => { if (peekLink(e)) hide(); });
}

// The page for the next layer: the one in index.html first, then copies of it (without the ids, which must stay unique).
function newLayerElement() {
  if (!isOpen()) return base;
  const el = base.cloneNode(true);
  el.removeAttribute('id');
  el.querySelectorAll('[id]').forEach(child => child.removeAttribute('id'));
  el.classList.remove('is-open', 'is-over-my-mind');
  el.style.setProperty('--layer', layers.length);   // stacks above the page beneath it (see .consume-detail in styles.css)
  base.after(el);
  return el;
}

// Scrolls a page to the card that shows `ref` ("thought:id", "media:quote-id"): a third of the way down, so the cards around it show.
// Nothing happens when the page has no such card. The page is still settling as it opens (the columns are placed, pictures and fonts load),
// so it keeps lining up for a moment, and stops as soon as the reader scrolls.
function scrollToItem(el, ref) {
  const card = ref && [...el.querySelectorAll('[data-item]')].find(c => c.dataset.item === ref);
  if (!card) return false;
  // On the four-column page the related items scroll in their own column; on a phone the whole page does
  const links = el.querySelector('.d4-links');
  const scroller = links && getComputedStyle(links).overflowY !== 'visible' ? links : el;
  let reading = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type => scroller.addEventListener(type, () => { reading = true; }, { once: true, passive: true }));
  const until = performance.now() + 1500;
  const align = () => {
    if (reading || !el.isConnected || performance.now() > until) return;
    scroller.scrollTo({ top: scroller.scrollTop + card.getBoundingClientRect().top - scroller.getBoundingClientRect().top - scroller.clientHeight / 3, behavior: 'instant' });   // instant: the page may scroll smoothly otherwise
    requestAnimationFrame(align);
  };
  align();
  return true;
}

// `over`: opened from a link inside Knowledge, so the page goes on top of the essay (and the essay can't be clicked behind it).
// `focus`: the item the link was about when it is a child of this page (a thought or quote): the page scrolls to its card.
function open(ref, trigger, { updateUrl = true, over = false, focus = null } = {}) {
  const item = get(ref);
  if (!item || !hasDetail(item)) return false;
  if (top()?.ref === ref) {   // already the page on top: it just comes to the front
    top().el.classList.toggle('is-over-my-mind', over);
    top().over = over;
    knowledge.inert = over;
    scrollToItem(top().el, focus);
    top().el.querySelector('[data-detail-close]').focus({ preventScroll: true });
    return true;
  }
  const el = newLayerElement();
  const layer = { ref, el, over, returnFocus: trigger };
  contentOf(el).innerHTML = detailHTML(item);
  el.dataset.page = ref;   // which item this page is about: an essay opened from it scrolls to where the essay mentions the item (js/knowledge/index.js)
  initD4(el);
  el.scrollTop = 0;
  scrollToItem(el, focus);
  layers.forEach(other => { other.el.inert = true; });   // only the page on top can be tabbed to or clicked
  layers.push(layer);
  el.inert = false;
  el.classList.toggle('is-over-my-mind', over);
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('consume-detail-open');
  board.inert = true;   // nothing behind the page can be tabbed to or clicked while it is open
  knowledge.inert = over;
  void el.offsetWidth;   // a page that was only just added starts hidden, so the fade runs
  el.classList.add('is-open');
  el.querySelector('[data-detail-close]').focus({ preventScroll: true });
  if (updateUrl) {
    if (!DETAIL_HASH.test(location.hash)) hashBefore = location.hash;
    setHash(hashFor(ref));
  }
  return true;
}

// Closes the page on top with the same fade it came in with; the page beneath is still there, as it was.
function closeTop({ updateUrl = true } = {}) {
  const layer = layers.pop();
  if (!layer) return;
  const { el } = layer;
  const next = top();
  if (next) {
    next.el.inert = false;
    knowledge.inert = next.over;
  } else {
    knowledge.inert = false;
    board.inert = false;
    document.body.classList.remove('consume-detail-open');
  }
  if (updateUrl && DETAIL_HASH.test(location.hash)) setHash(next && !layer.over ? hashFor(next.ref) : hashBefore);
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  // once it has faded out: a copy is thrown away; the page in index.html is just put back as it was
  setTimeout(() => {
    if (el !== base) el.remove();
    else if (!layers.includes(layer) && !el.classList.contains('is-open')) el.classList.remove('is-over-my-mind');
  }, (parseFloat(getComputedStyle(el).transitionDuration) || 0) * 1000 + 50);
  layer.returnFocus?.focus?.({ preventScroll: true });
}

// Every page, one fade each; only the last one touches the address bar.
function closeAll({ updateUrl = true } = {}) {
  while (layers.length > 1) closeTop({ updateUrl: false });
  closeTop({ updateUrl });
}

on(document, 'click', event => {
  const card = event.target.closest('[data-detail]');
  if (card && !event.target.closest('[data-ref]')) open(card.dataset.detail, card, { over: document.body.classList.contains('my-mind-open'), focus: card.dataset.focus });   // a link inside the card does its own thing
});
// A link to a book, podcast or poem that has a page on Consume opens that page and nothing else: its web address is taken off the link
// just before it can be clicked, so nothing can follow it (some viewers open an address even after the click was cancelled).
const dropAddress = event => {
  const link = event.target.closest?.('a.consume-link[data-ref][href]');
  const item = link && get(link.dataset.ref);
  if (!item || !detailTarget(item)) return;
  link.removeAttribute('href'); link.removeAttribute('target');
  link.tabIndex = 0; link.setAttribute('role', 'link');
};
['pointerdown', 'mouseover', 'focusin', 'touchstart'].forEach(type => document.addEventListener(type, dropAddress, { capture: true, passive: true }));
// A link to a book, podcast or poem in an essay (or its References list): the same as clicking its card on the board.
// Ctrl / Cmd / Shift / middle click still follow the link, as in any browser.
on(document, 'click', event => {
  const link = event.target.closest('.consume-link[data-ref]');
  const item = link && get(link.dataset.ref);
  const target = item && detailTarget(item);   // the item's own page, or its parent's when it is a child (a quote inside a book)
  if (!target || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();   // do not follow the link: the page opens instead
  const child = target !== item && refKey(item.kind, item.id);   // a link to something on the page (a thought, a quote): scroll to it
  open(refKey(target.kind, target.id), link, { over: document.body.classList.contains('my-mind-open'), focus: child });
});
// Cards are article[role=button]: Enter / Space open them too
on(document, 'keydown', event => {
  const card = event.target.closest?.('[data-detail], .consume-detail [data-ref], .consume-link[data-ref]:not([href])');   // cards on the board, cards on the page that open Knowledge, and essay links with no web address
  if (card === event.target && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); card.click(); }
});
onEscape(3, () => isOpen() && (top().over || !document.body.classList.contains('my-mind-open')), () => closeTop());
on(document, 'click', event => { if (event.target.closest('[data-detail-close]')) closeTop(); });
// [ CONSUME ] goes straight to the board: the same as picking CONSUME in the toggle, which also closes every page and Knowledge
on(document, 'click', event => { if (event.target.closest('[data-detail-home]')) $('.bottom-bar-btn[data-mode="consume"]').click(); });
on(document, 'mode:changed', () => closeAll());

// ---- Deep links ---------------------------------------------------
// Runs on page load (a pasted link) and on Back / Forward. A link to an item that does not exist, or has nothing attached, is cleared.
function routeFromHash() {
  const match = DETAIL_HASH.exec(location.hash);
  if (!match) {
    // Knowledge (#mymind/...) opens on top of this page, so the page stays while it is open.
    // A page that is itself on top of Knowledge closes when Back returns to the essay.
    if (!isOpen()) return;
    if (top().over) closeTop({ updateUrl: false });
    else if (!location.hash.startsWith('#mymind')) closeAll({ updateUrl: false });
    return;
  }
  const ref = `media:${decodeURIComponent(match[1])}`;
  if (top()?.ref === ref) return;
  const beneath = layers.findIndex(layer => layer.ref === ref);
  if (beneath >= 0) {   // Back to a page that is already open beneath: close what is on top of it
    while (layers.length - 1 > beneath) closeTop({ updateUrl: false });
    return;
  }
  if (document.body.dataset.mode !== 'consume') $('.bottom-bar-btn[data-mode="consume"]')?.click();
  if (!open(ref, null, { updateUrl: false })) {
    closeAll({ updateUrl: false });
    history.replaceState(null, '', location.pathname + location.search);
  }
}

window.addEventListener('popstate', routeFromHash);
questionsReady.then(routeFromHash);   // a pasted link waits for the questions: a thought can link to one, and a page can hold things only a question attached

// Definitions on this page open their Knowledge page: js/knowledge/index.js handles data-ref
