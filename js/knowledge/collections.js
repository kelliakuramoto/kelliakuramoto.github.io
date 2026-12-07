import { $ } from '../dom.js';
import { essayCard } from '../cards.js';
import { all } from '../content/index.js';
import { cardFor, refAttrs } from '../content/kinds.js';
import { isSmall } from '../breakpoints.js';
import { carouselHTML, initCarousels } from '../media.js';

// =====================================================
// COLLECTIONS: the lists on the Knowledge overview (the definitions row, essays, experiments; questions are in questions.js).
// =====================================================

// Every definition, read from the graph each time (so a definition added to data/definitions.js just appears).
// A function rather than a constant, because the graph is the single source of truth.
export const DEFINITIONS = () => all('definition');

// The single row that opens the definitions: the same essayCard as the essays below it
const definitionsRow = () => essayCard({
  title: 'Shortcuts to my shared language',
  sub: `${DEFINITIONS().length} concepts to help you understand my mind`,
  attrs: refAttrs({ kind: 'definition', id: DEFINITIONS()[0].id, title: 'Shortcuts to my shared language' }),
});

// Each list's items as HTML. On a phone (one column) a list with more than one item is a carousel (BACK / NEXT, round and round), one item at a time, the width of one column;
// otherwise the items sit in the list as before.
const lists = new Map();

function paint(root) {
  const items = lists.get(root);
  const label = root.closest('section')?.querySelector('.the-lab-column-title')?.textContent || '';
  const start = Number(root.querySelector('.carousel')?.dataset.index) || 0;   // the slide on screen, kept when the list is rebuilt
  root.innerHTML = isSmall.matches && items.length > 1 ? carouselHTML({ slides: items, label, start: Math.min(start, items.length - 1) }) : items.join('');
  initCarousels(root);
}

function renderList(root, items) {
  lists.set(root, items);
  paint(root);
}

isSmall.addEventListener('change', () => lists.forEach((_, root) => paint(root)));

export function renderInto(selector, items, toHTML) {
  const root = $(selector);
  if (root) renderList(root, items.map(item => toHTML(item)));
}

// Newest first. ISO dates (YYYY-MM-DD) sort correctly as plain strings.
const newestFirst = (a, b) => (b.date || '').localeCompare(a.date || '');

export function renderCollections() {
  const essays = all('essay').sort(newestFirst).map(item => cardFor(item));
  const root = $('#theLabEssays');
  if (root) renderList(root, [definitionsRow(), ...essays]);   // definitions always sit on top
  renderInto('#theLabExperiments', all('experiment'), cardFor);
}
