import { $, shuffle } from './dom.js';
import { peekFrame, deskFrame } from './cards.js';
import { all, refKey } from './content/index.js';
import { cardFor, peekLinks, hasDetail, detailCard, attachedKinds, onBoard } from './content/kinds.js';

// =====================================================
// Consume board
// The items live in js/content/data/library.js. This file only draws the board.
// A card with things attached (quotes, definitions, thoughts, questions, essays) shows small sticky notes peeking out from
// behind its cover when you hover it, and opens its own detail page when you click it (js/detail.js).
// A quote with a connection keeps the "Peek into my mind" overlay.
// A quote attached to a book, podcast or poem is not on the board: it shows on that item's detail page (see onBoard in kinds.js).
// =====================================================

// One board tile.
//   hasDetail(item)   something is attached: sticky notes on hover + click opens the detail page
//   cardFor(item, false) display-only card (clicking it follows the book/podcast's own url)
//   peekLinks(item)   one button per connected page; [] means no overlay at all
const boardCard = item => hasDetail(item)
  ? deskFrame(detailCard(item), refKey(item.kind, item.id), attachedKinds(item))
  : peekFrame(cardFor(item, false), peekLinks(item));

const board = $('#board');
const order = shuffle(all('media').filter(onBoard));   // shuffled once, so drawing the board again keeps the same order

// The board is laid out in as many columns as fit (--board-cols columns, none narrower than --board-col-min, in styles.css).
const boardCols = () => {
  const root = getComputedStyle(document.documentElement), gap = parseFloat(getComputedStyle(board).columnGap) || 0;
  const min = parseFloat(root.getPropertyValue('--board-col-min')) * parseFloat(root.fontSize), most = parseInt(root.getPropertyValue('--board-cols'), 10);
  const width = board.clientWidth || board.parentElement?.clientWidth || window.innerWidth;
  return Math.max(1, Math.min(most, Math.floor((width + gap) / (min + gap))));
};

// About how tall a card is (in widths), so the columns come out even without measuring anything
const heightOf = item => ({ book: 1.55, podcast: 1.3, poem: 1.4 }[item.type] ?? 0.45 + (item.text || '').length / 350);

// Deals the cards into columns. The cards with something attached (sticky notes) go first, each to the shortest column, and the plain cards
// follow the same way, so every column ends with its plain cards: they sit towards the bottom of the page.
function intoColumns(items, count) {
  const columns = Array.from({ length: count }, () => ({ items: [], height: 0 }));
  const deal = list => list.forEach(item => {
    const column = columns.reduce((best, c) => (c.height < best.height ? c : best));
    column.items.push(item);
    column.height += heightOf(item) + 0.05;
  });
  deal(items.filter(hasDetail));
  deal(items.filter(item => !hasDetail(item)));
  return columns;
}

// Draws the board. It runs again when the questions finish loading (js/knowledge/questions.js): a question can link to a card,
// which gives that card its sticky notes and a detail page.
let drawnCols = 0;
export function drawBoard() {
  if (!board) return;
  drawnCols = boardCols();
  board.style.columnCount = drawnCols;   // exactly the columns the cards were dealt into
  board.style.columnWidth = 'auto';
  board.innerHTML = intoColumns(order, drawnCols).map(column => `<div class="board-col">${column.items.map(boardCard).join('')}</div>`).join('');
}
drawBoard();
window.addEventListener('resize', () => { if (board && boardCols() !== drawnCols) drawBoard(); });
