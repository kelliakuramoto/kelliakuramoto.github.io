// =====================================================
// CONSUME DETAIL PAGE: the columns of related items
// The page has as many columns as the Consume board (--board-cols columns, none narrower than --board-col-min, in styles.css):
// the card takes one, the related items the rest. Every related item is one column wide.
// layoutColumns() measures and writes the styles; arrange() is the packing itself, with no DOM in it.
// =====================================================

// Cards are balanced: each order is packed with every card under the shortest column(s), leftmost first, and the order that makes the page
// shortest, with the columns ending as evenly as possible, is kept. The same page always comes out the same (the orders tried are seeded).
//   items  [{ card, i, h }]: the card, its position as written, and its height
// Returns { spots: [{ card, start, top }], heights } for the best order: each card's first column and top, and where each column ends.
export function arrange(items, cols, gap) {
  const pack = order => {
    const heights = Array(cols).fill(0), spots = [];
    order.forEach(({ card, h }) => {
      let start = 0, top = Infinity;
      for (let c = 0; c < cols; c++) {
        const reach = heights[c];
        // the leftmost column that ends highest up, so the items fill left to right and no column is left empty before a filled one
        if (reach < top) { top = reach; start = c; }
      }
      spots.push({ card, start, top });
      heights[start] = top + h + gap;
    });
    return { spots, heights, tall: Math.max(...heights), spread: Math.max(...heights) - Math.min(...heights) };
  };
  let seed = items.length * 2654435761 % 4294967296;
  const random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const orders = [items, [...items].sort((a, b) => b.h - a.h || a.i - b.i)];   // as written, and tallest first
  for (let n = 0; n < 400; n++) orders.push(items.map(item => [random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item));
  let best = null;
  orders.forEach(order => { const packed = pack(order); if (!best || packed.tall < best.tall - 1 || (Math.abs(packed.tall - best.tall) <= 1 && packed.spread < best.spread)) best = packed; });
  return best;
}

// Places the related items of one page. `area` is the element holding them (.consume-detail-columns-links).
export function layoutColumns(area) {
  const boardEl = area.querySelector('.consume-detail-board');
  if (!boardEl) return;
  const cards = [...boardEl.children];
  let last = '';
  const place = () => {
    let width = boardEl.clientWidth;
    if (!width) return;
    const gap = parseFloat(getComputedStyle(boardEl).columnGap) || 0;
    // The page has as many columns as the Consume board (--board-cols columns, none narrower than --board-col-min, in styles.css): the card takes one, the items the rest
    const page = boardEl.closest('.consume-detail-columns'), root = getComputedStyle(document.documentElement);
    const rem = parseFloat(root.fontSize), min = parseFloat(root.getPropertyValue('--board-col-min')) * rem, most = parseInt(root.getPropertyValue('--board-cols'), 10);
    const total = Math.max(1, Math.min(most, Math.floor(((page ? page.clientWidth : width) + gap) / (min + gap))));
    if (page) { page.style.setProperty('--consume-detail-columns', total); page.classList.toggle('is-stacked', total === 1); page.classList.toggle('is-two', total === 2); width = boardEl.clientWidth; }
    const cols = Math.max(1, total - 1), slots = cols;
    const colW = (width - gap * (slots - 1)) / slots;
    cards.forEach(card => { card.style.width = `${colW}px`; });
    const sizes = cards.map(card => Math.round(card.offsetHeight)).join();
    const signature = `${width}|${sizes}`;
    if (signature === last) return;
    last = signature;
    const items = cards.map((card, i) => ({ card, i, h: card.offsetHeight }));
    const best = arrange(items, cols, gap);
    best.spots.forEach(({ card, start, top }) => {
      card.style.left = `${start * (colW + gap)}px`;
      card.style.top = `${top}px`;
    });
    const heights = best.heights;
    boardEl.dataset.colw = colW;
    boardEl.style.height = `${Math.max(0, ...heights) - gap}px`;
    boardEl.dispatchEvent(new CustomEvent('columns:placed', { bubbles: true }));   // a page scrolled to a card lines it up again (alignTo in js/scroll.js)
  };
  let queued = false;
  const again = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; place(); }); };
  const observer = new ResizeObserver(again);
  observer.observe(boardEl);
  cards.forEach(card => observer.observe(card));
  document.fonts?.ready.then(again);
  place();
}
