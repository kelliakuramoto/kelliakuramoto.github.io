import { $, esc } from '../dom.js';
import { connections, refKey } from '../content/index.js';
import { parseRef, resolve } from '../content/graph.js';
import { KIND_LABELS, cardFor, detailCard, detailTarget } from '../content/kinds.js';
import { isOpen, nav, readerContent } from './state.js';
import { VIEW_MS, present } from './motion.js';
import { enter, showReader } from './page.js';
import { responsesBoard, responsesSection } from './responses.js';

// =====================================================
// QUESTION PAGE: a question opens in the reader like an essay.
//   openQuestion(item, trigger, back)   the question, the form, the responses, and what the question links to underneath
// Under the question: Responses and Related, each with a heading like the Definitions page and its items in .response-board (two Consume columns, as elsewhere on the site).
// =====================================================

// A card for something the question links to, and it always opens something:
//   Consume items open their detail page; one that is a child (a quote inside a book) opens its parent's page, scrolled to it
//   essays, experiments and definitions open their Knowledge page; a thought opens the page of the media it belongs to
const linkedCard = other => {
  if (other.kind !== 'media') return cardFor(other, true, true);
  const ref = other.parent && parseRef(other.parent);
  const parent = ref && resolve(ref.kind, ref.id)?.item;
  const target = (parent && detailTarget(parent)) || detailTarget(other);   // a child always goes to its parent's page
  if (!target) return cardFor(other, false, true);   // nothing of its own to show: the card links out to its address
  const html = detailCard(other);
  return target === other ? html
    : html.replace(`data-detail="${refKey(other.kind, other.id)}"`, `data-detail="${refKey(target.kind, target.id)}" data-focus="${refKey(other.kind, other.id)}"`);
};

export async function openQuestion(item, trigger, back = null) {
  enter({ kind: 'question', id: item.id }, trigger, back);
  nav.currentQuestionId = item.id;
  const linked = connections(item).map(linkedCard).join('');   // Consume items, essays, definitions and thoughts the question links to
  const page = board => `<div class="essay"><div class="my-mind-column">
      <header class="my-mind-essay-header"><h1>${esc(item.text)}</h1></header>
      ${responsesSection(item, board)}
      ${linked ? `<h2 class="my-mind-column-title questions-related">Related</h2><div class="response-board">${linked}</div>` : ''}
    </div></div>`;

  // Opened from outside Knowledge (a link on a Consume page): the layer is closed, so the question page is drawn at once and the layer fades in
  // showing it, instead of the overview showing while the responses load. The responses then fade in where they belong.
  if (!isOpen()) {
    readerContent.innerHTML = page();
    showReader(KIND_LABELS.question, true, back?.scroll);
    const board = await responsesBoard(item.id);
    const target = nav.currentQuestionId === item.id && $('#myMindResponses', readerContent);
    if (target) {
      target.innerHTML = board;
      target.animate([{ opacity: 0 }, { opacity: 1 }], { duration: VIEW_MS, easing: 'ease-out' });
    }
    return;
  }

  const board = await responsesBoard(item.id);   // the responses are ready before anything fades, so the page never fills in afterwards
  if (nav.currentQuestionId !== item.id) return;   // another page was opened while they loaded
  present(() => {
    readerContent.innerHTML = page(board);
    showReader(KIND_LABELS.question, true, back?.scroll);   // wide, like an essay: its text is the middle of the three columns
  });
}
