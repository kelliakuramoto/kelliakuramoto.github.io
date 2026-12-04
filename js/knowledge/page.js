import { $$, showOnly } from '../dom.js';
import { animateScrollTo, alignTo } from '../scroll.js';
import { closeButton, isOpen, nav, overview, reader, readerContent, readerType, view } from './state.js';
import { instant, LAYER_MS } from './motion.js';
import { hashFor, setUrl } from './urls.js';

// =====================================================
// PAGE: what every page in the reader (and the question page) does when it opens.
//   showReader()   swaps the overview for the reader, and scrolls to the top, a heading, a mention, or where you were
//   enter()        records the page in `nav` (the trail [ CLOSE ] goes back along) and in the address bar
// =====================================================

// Swaps the overview for the reader and focuses [ CLOSE ].
// Scroll: animated to the top when coming from the overview, otherwise set at once (the old page is already hidden)
// or restored to `top` when returning to a page, or set to a heading (a [[essay:id#heading]] link), or to the first place the page
// links to `mention` (opened from a Consume page: see scrollToMention).
export function showReader(label, wide = false, top = 0, heading = null, mention = null) {
  const fromOverview = isOpen() && !reader.classList.contains('is-open');
  readerType.textContent = '[ THE LAB ]';
  readerContent.classList.toggle('is-wide', wide);
  const show = () => showOnly([overview, reader], reader);
  if (isOpen()) show(); else instant(show);          // the layer is hidden (opened from Consume): it only fades in
  const aimed = !top && ((heading && scrollToHeading(heading)) || (mention && scrollToMention(mention)));
  if (!aimed) {
    if (fromOverview && !top) animateScrollTo(view, 0);
    else view.scrollTop = top;
  }
  closeButton.focus({ preventScroll: true });
}

// Scrolls the page so `target` sits `gap` pixels below the top, and keeps it there while the page settles (images above it load, see alignTo in js/scroll.js).
// Returns false when there is no target.
function scrollToElement(target, gap) {
  if (!target) return false;
  alignTo(view, target, gap, readerContent);
  return true;
}

// The heading whose data-heading is `anchor` (see blocks.js), with a little room above it.
const scrollToHeading = anchor =>
  scrollToElement($$('[data-heading]', readerContent).find(el => el.dataset.heading === anchor), 2 * parseFloat(getComputedStyle(document.documentElement).fontSize));

// The first link in the text to `ref` ("media:the-score"), a third of the way down so the words around it show. Opened from a Consume page,
// the essay lands where that item is mentioned. An essay that only lists the item (links: / parent:) has no such link and opens at the top.
// The page opens at the top, and once it has faded in it scrolls down to that place (on every screen size). Touching, wheeling or pressing a key
// first lets the reader take over. Returns false when there is no such link.
const scrollToMention = ref => {
  const target = $$('.my-mind-prose .ref-link[data-ref]', readerContent).find(el => el.dataset.ref === ref);
  if (!target) return false;
  const gap = view.clientHeight / 3;
  const taken = ['wheel', 'touchstart', 'keydown'];
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
    taken.forEach(type => view.removeEventListener(type, cancel));
  };
  taken.forEach(type => view.addEventListener(type, cancel, { passive: true }));
  view.scrollTop = 0;
  setTimeout(() => {
    if (cancelled || !target.isConnected) return cancel();
    const end = view.scrollTop + target.getBoundingClientRect().top - view.getBoundingClientRect().top - gap;
    const ms = animateScrollTo(view, end);
    setTimeout(() => {
      if (!cancelled && target.isConnected) alignTo(view, target, gap, readerContent);   // images above it may have moved it while it scrolled
      cancel();
    }, ms + 50);
  }, LAYER_MS);
  return true;
};

// ---- Going back ---------------------------------------------------
// Opening something from a page that is already open (an essay from the definitions, a definition from an
// essay, a definition from Consume...) shows it as a second layer. [ CLOSE ] then returns to the page you
// came from, on the same essay / definition and scroll position, instead of the Knowledge overview.
//   current  what the reader shows now: { kind, id } or null for the overview
//   trail    the pages to go back to: { kind, id, scroll }, or 'outside' when Knowledge itself was opened from
//            somewhere else (Consume), so closing the last page closes the whole layer

// Call when a page opens. `back` is the trail entry when [ CLOSE ] is returning to it (nothing to remember then).
export function enter(state, trigger, back) {
  if (!back) {
    if (!nav.current) nav.returnFocus = trigger;   // opened from the overview: focus returns to that card
    else if (!(nav.current.kind === state.kind && (state.kind === 'definition' || state.kind === 'question'))) {   // definition -> definition just swaps
      nav.trail.push({ ...nav.current, scroll: view.scrollTop });
    }
  }
  nav.current = state;
  setUrl(hashFor(state))
}
