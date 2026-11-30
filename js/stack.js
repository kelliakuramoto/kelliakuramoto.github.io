import { on } from './dom.js';

// ---- Stacked thoughts (a thought with `stacked: true` in thoughts.js; the pile is drawn by stackCard in js/content/kinds.js) ----
// The thoughts that belong to one detail page and are marked stacked sit in one messy pile. Clicking the pile lifts the top one away and slips it
// under the bottom of the pile, so the pile never gets smaller and loops forever. Each sheet knows its place in the pile as --p (0 = on top).
const LIFT_MS = 750;   // how long a lifted sheet takes to leave, before it is slipped under the pile

const sheetsOf = stack => [...stack.querySelectorAll(':scope > .c-stack-sheet')];
const inOrder = stack => sheetsOf(stack).sort((a, b) => a.style.getPropertyValue('--p') - b.style.getPropertyValue('--p'));
const rnd = (a, b) => a + Math.random() * (b - a);
const reflow = el => void el.offsetWidth;

// A new random nudge and tilt, so the pile is never tidy
export const mess = () => `--jx:${rnd(-0.6, 0.6).toFixed(2)}rem;--jy:${rnd(-0.4, 0.4).toFixed(2)}rem;--rot:${rnd(-3.5, 3.5).toFixed(2)}deg`;
const messUp = sheet => { sheet.style.cssText += mess(); };

// Sets every sheet's place from the order given: --p, which one is on top, which are too deep to draw, and that only the top one can be tabbed to or clicked
function place(order) {
  order.forEach((sheet, p) => {
    sheet.style.setProperty('--p', p);
    sheet.classList.toggle('is-top', p === 0);
    sheet.classList.toggle('is-deep', p > 6);
    sheet.inert = p !== 0;
  });
}

function next(stack) {
  if (stack.dataset.busy) return;
  stack.dataset.busy = '1';
  const order = inOrder(stack);
  const top = order.shift();                      // the top sheet lifts away…
  top.classList.add('is-gone'); top.classList.remove('is-top'); top.inert = true;
  place(order);
  setTimeout(() => {                              // …and when it has gone, it slips under the pile with a new mess
    top.classList.add('is-snap'); top.style.opacity = 0; top.classList.remove('is-gone'); messUp(top);
    place([...order, top]);
    reflow(top); top.classList.remove('is-snap'); top.style.opacity = '';
    delete stack.dataset.busy;
  }, LIFT_MS);
}

function previous(stack) {
  if (stack.dataset.busy) return;
  stack.dataset.busy = '1';
  const order = inOrder(stack);
  const last = order.pop();                       // the bottom sheet comes back lifted, and settles on top
  last.classList.add('is-snap', 'is-gone'); reflow(last);
  last.classList.remove('is-snap'); reflow(last);
  last.classList.remove('is-gone');
  place([last, ...order]);
  setTimeout(() => { delete stack.dataset.busy; }, LIFT_MS - 100);
}

// A link to a thought that is somewhere in the pile brings that thought to the top (no animation), so the page can scroll to it
export function showInStack(card) {
  const sheet = card.closest('.c-stack-sheet');
  const stack = sheet?.parentElement;
  if (!sheet || sheet.classList.contains('is-top')) return;
  const order = inOrder(stack);
  const at = order.indexOf(sheet);
  place([...order.slice(at), ...order.slice(0, at)]);
}

// Links and buttons inside the top thought keep doing their own thing; anything else on the pile turns it
on(document, 'click', event => {
  const stack = event.target.closest('.c-stack');
  if (stack && !event.target.closest('a, button, [data-ref], [data-project], [data-detail]')) next(stack);
});
// ← → turn the pile when it has focus. This listens first (capture) and stops the key there, so the site's own ← CREATE / → CONSUME arrows (js/navigation.js) don't also fire.
on(window, 'keydown', event => {
  const stack = event.target.classList?.contains('c-stack') && event.target;
  if (!stack) return;
  const turn = { Enter: next, ' ': next, ArrowRight: next, ArrowLeft: previous }[event.key];
  if (!turn) return;
  event.preventDefault();
  event.stopPropagation();
  turn(stack);
}, true);
