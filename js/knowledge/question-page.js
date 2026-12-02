import { $, $$, showOnly } from '../dom.js';
import { animateScrollTo } from '../scroll.js';
import { isMobile } from '../breakpoints.js';
import { connections, refKey } from '../content/index.js';
import { parseRef, resolve } from '../content/graph.js';
import { cardFor, detailCard, detailTarget } from '../content/kinds.js';
import { isOpen, nav, overview, reader, view } from './state.js';
import { VIEW_MS, fadeSwap } from './motion.js';
import { enter } from './page.js';
import { responsesBoard, responsesSection } from './responses.js';

// =====================================================
// QUESTION PAGE: a question opens inside the overview, not the reader.
//   openQuestion(item, trigger, back)   shows the form, the responses and what the question links to
//   closeQuestion()                     puts the overview back
//   swapRight(change)                   fades the right-hand side out, makes the change, fades it back in
// =====================================================

// ---- Questions ----------------------------------------------------
// A question does not open the reader. The overview stays exactly where it is: the question list is its first column,
// the other two columns step aside, and the form and the responses take their place, like a case study on the home page.
const questionPanel = () => {
  let panel = $('#myMindQuestionPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'myMindQuestionPanel';
    panel.className = 'my-mind-column questions-main';
    overview.append(panel);
  }
  return panel;
};

// The right-hand side of the overview changes like every other page: what is showing fades out, the change is made while it is
// invisible, then the new side fades in (the same two halves as present() in motion.js).
const rightSide = () => overview.classList.contains('is-question') ? [questionPanel()]
  : $$('.my-mind-overview > .my-mind-column:not(:first-child):not(.questions-main)');
export function swapRight(change) {
  if (!isOpen() || !VIEW_MS) { change(); return; }
  fadeSwap(rightSide, change);
}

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
  const panel = questionPanel();
  // What the question links to (Consume items, essays, definitions, thoughts) fills the fourth column
  const linked = connections(item).map(linkedCard).join('');
  const board = await responsesBoard(item.id);   // the responses are ready before anything fades, so the page never fills in afterwards
  if (nav.currentQuestionId !== item.id) return;   // another page was opened while they loaded
  showOnly([overview, reader], overview);
  $$('[data-ref^="question:"]', overview).forEach(card => card.classList.toggle('active', card.dataset.ref === `question:${item.id}`));
  // On a phone the question's page sits below the list: scroll down to it right away, as a case study does, while the page changes.
  // (Before the first question opens its area is hidden, so it will start where the list ends.)
  if (isMobile.matches) {
    const list = overview.firstElementChild, gap = parseFloat(getComputedStyle(overview).rowGap) || 0;
    const top = overview.classList.contains('is-question') ? panel.getBoundingClientRect().top : list.getBoundingClientRect().bottom + gap;
    animateScrollTo(view, top - view.getBoundingClientRect().top + view.scrollTop - parseFloat(getComputedStyle(view).paddingTop));
  }
  swapRight(() => {
    panel.innerHTML = `
      <h2 class="my-mind-column-title questions-bar"><button type="button" class="close-btn" data-question-close>[ CLOSE ]</button></h2>
      <div class="questions-responses">${responsesSection(item, board)}</div>
      <aside class="questions-linked" aria-label="Linked">${linked}</aside>`;
    panel.scrollTop = 0;
    overview.classList.add('is-question');
  });
}

export function closeQuestion() {
  overview.classList.remove('is-question');
  $$('[data-ref^="question:"].active', overview).forEach(card => card.classList.remove('active'));
  nav.currentQuestionId = null;
}
