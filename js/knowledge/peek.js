import { $, on } from '../dom.js';
import { projectTile } from '../navigation.js';
import { isMobile, isPhone, isWide } from '../breakpoints.js';
import { PROJECTS } from '../project-data.js';
import { get } from '../content/index.js';
import { peekFor } from '../content/kinds.js';
import { view } from './state.js';

// ---- Peek beside the essay (previews are drawn by peekFor in js/content/kinds.js) --------------------------------------
// Hovering (or focusing) a link in the essay, or in a thought on a Consume detail page, shows a small preview of what it points at, level with the link.
// At six columns and under there is no side column, so the preview is attached to the cursor instead: above it, below it, to its right or to its left,
// whichever has room (placeBeside), over the text.
const CURSOR_GAP_REM = 1;   // the space between the cursor (or the link, for the keyboard) and the preview, which also clears the cursor's own size
const PEEK_LINKS = '.ref-link, [data-project]';
const peekColumn = link => $('.consume-peek', link.closest('.essay') || document);   // the preview column beside the page the link is on

// The preview for any link: what the item looks like as a small card (js/content/kinds.js decides)
// The preview HTML for a hovered link. Works for every kind: the graph finds the item from data-ref,
// and kinds.js decides how it looks (peekFor). Returns '' / undefined when there is nothing to show.
const peekCard = link => {
  if (link.dataset.project) {   // a [[project:id]] link: the same tile as on the home page, just the image (no hover caption)
    const project = PROJECTS.find(p => p.id === link.dataset.project);
    return project && projectTile(project);
  }
  const item = get(link.dataset.ref);
  return item && peekFor(item, link.dataset.block);
};

const clamp = (value, low, high) => Math.max(low, Math.min(value, Math.max(low, high)));   // `high` never goes below `low`, so a card bigger than the room sits at the top left

// Where a card of `size` goes next to `target` ({ left, top, right, bottom }: the cursor, or the link itself for the keyboard), kept inside `bounds`.
// It takes the first side with room for the whole card, in the order above, below, right, left, so the card never covers the target.
// If no side has room it takes the one with the most. Returns the card's top-left corner in screen coordinates.
const SIDES = ['above', 'below', 'right', 'left'];

function placeBeside(target, size, bounds, gap) {
  const room = { above: target.top - bounds.top, below: bounds.bottom - target.bottom, right: bounds.right - target.right, left: target.left - bounds.left };
  const needs = { above: size.height, below: size.height, right: size.width, left: size.width };
  const side = SIDES.find(name => room[name] - gap >= needs[name])
    || SIDES.reduce((best, name) => room[name] > room[best] ? name : best);
  // above and below are centred on the target across; right and left are level with it
  const centreX = (target.left + target.right) / 2, centreY = (target.top + target.bottom) / 2;
  const x = side === 'right' ? target.right + gap : side === 'left' ? target.left - gap - size.width : centreX - size.width / 2;
  const y = side === 'above' ? target.top - gap - size.height : side === 'below' ? target.bottom + gap : centreY - size.height / 2;
  return { x: clamp(x, bounds.left, bounds.right - size.width), y: clamp(y, bounds.top, bounds.bottom - size.height) };
}

function showPeek(link, event) {
  if (isPhone.matches && link.closest('#theLabReaderContent')) return;   // phones: no preview on an essay or experiment, a tap just follows the link
  const peek = peekColumn(link);
  const card = peek && peekCard(link);
  if (!card) return;                                       // not an essay page, or an unknown id
  peek.innerHTML = card;
  // The preview takes the side column on the same side as what the link sits in: the card, on a Consume detail page, or the link itself, in an essay.
  // Left of the page's middle column (the text or the cards) gives the left column, otherwise the right.
  const aside = peek.parentElement, column = link.closest('.essay > :first-child');
  const spot = (link.closest('.consume-detail-cards') && link.closest('.media-card') || link).getClientRects()[0];
  const half = box => box.left + box.width / 2;
  aside.classList.toggle('is-left', !!column && !!spot && !isWide.matches
    && half(spot) < half(column.getBoundingClientRect()) - 1);
  // Keep the card on screen, a rem inside the view
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const frame = (link.closest('.consume-detail') || view).getBoundingClientRect();
  const bounds = { left: frame.left + rem, top: frame.top + rem, right: frame.right - rem, bottom: frame.bottom - rem };
  const room = aside.getBoundingClientRect(), rects = link.getClientRects();
  const size = { width: peek.offsetWidth, height: peek.offsetHeight };
  if (isWide.matches) {
    // Six columns and under: attached to the cursor (a link reached with the keyboard has no cursor: the link itself stands in)
    const target = event?.type === 'mouseover'
      ? { left: event.clientX, right: event.clientX, top: event.clientY, bottom: event.clientY + rem }   // the pointer's tip, and its own height below it
      : link.getBoundingClientRect();
    const { x, y } = placeBeside(target, size, bounds, CURSOR_GAP_REM * rem);
    peek.style.top = `${y - room.top}px`;
    peek.style.left = `${x - room.left}px`;
  } else {
    // Beside the text: in the side column, level with the link
    peek.style.top = `${clamp(rects[0].top, bounds.top, bounds.bottom - size.height) - room.top}px`;
    peek.style.left = '';
  }
  peek.classList.add('is-visible');
}

const hidePeek = () => document.querySelectorAll('.consume-peek').forEach(peek => peek.classList.remove('is-visible'));

// One listener each, for the Knowledge reader and for every Consume detail page (there can be several, one on top of another)
const inPeekArea = link => link && !link.closest('.consume-detail-columns') && link.closest('#theLabReaderContent, .consume-detail');   // the four-column page shows its own reference
on(document, 'mouseover', event => { const link = event.target.closest(PEEK_LINKS); if (inPeekArea(link)) showPeek(link, event); });
on(document, 'mouseout', event => { if (inPeekArea(event.target.closest(PEEK_LINKS))) hidePeek(); });
on(document, 'focusin', event => { const link = event.target.closest(PEEK_LINKS); if (inPeekArea(link)) showPeek(link, event); });
on(document, 'focusout', event => { if (inPeekArea(event.target.closest(PEEK_LINKS))) hidePeek(); });
