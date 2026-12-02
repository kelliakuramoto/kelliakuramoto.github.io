import { backToTop } from '../scroll.js';
import { layoutColumns } from './layout.js';
import { initPeek } from './peek.js';

// =====================================================
// CONSUME DETAIL PAGE: the four columns (card | related items | reference)
// Column 1 is the card as it is on the board, the middle columns scroll with the related items, and the last shows a reference while a link is hovered.
// The red line beside the links goes light gray once they scroll, and a red stretch of it shows how far down you are.
//   layout.js  places the related items     peek.js  shows the reference beside a link     (markup: detailHTML() in js/content/kinds.js)
// =====================================================
export function initDetailColumns(el) {
  const page = el.querySelector('.consume-detail-columns');
  if (!page) return;
  const links = page.querySelector('.consume-detail-columns-links'), refBox = page.querySelector('.consume-detail-columns-ref');
  layoutColumns(links);
  // [ BACK TO THE TOP ] under the items when the page is taller than the screen: the related items scroll on a wide screen, the whole page in one column
  backToTop(() => (getComputedStyle(links).overflowY !== 'visible' ? links : el), links.querySelector('.consume-detail-board'));
  initPeek(page, links, refBox);
}
