import { $ } from '../dom.js';
import { essayCard } from '../cards.js';
import { all } from '../content/index.js';
import { KIND_LABELS, cardFor, refAttrs } from '../content/kinds.js';
import { isWide } from '../breakpoints.js';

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
  ...(isWide.matches && { label: KIND_LABELS.essay, className: 'media-card--preview' }),
});

export function renderInto(selector, items, toHTML) {
  const root = $(selector);
  if (root) root.innerHTML = items.map(item => toHTML(item)).join('');
}

// Newest first. ISO dates (YYYY-MM-DD) sort correctly as plain strings.
const newestFirst = (a, b) => (b.date || '').localeCompare(a.date || '');

export function renderCollections() {
  const essays = all('essay').sort(newestFirst).map(item => cardFor(item, true, isWide.matches)).join('');
  const root = $('#myMindEssays');
  if (root) root.innerHTML = definitionsRow() + essays;   // definitions always sit on top
  renderInto('#myMindExperiments', all('experiment'), cardFor);
}
isWide.addEventListener('change', renderCollections);   // squares at six columns, rows at twelve
