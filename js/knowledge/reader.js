import { $, $$, esc, formatDate, on, showOnly } from '../dom.js';
import { flashCard } from '../cards.js';
import { pageBlocks } from '../blocks.js';
import { animateScrollTo, backToTop, isMobile } from '../navigation.js';
import { connections, get, refKey } from '../content/index.js';
import { parseRef, resolve } from '../content/graph.js';
import { richText } from '../content/richtext.js';
import { cardFor, connectionsHTML, detailCard, detailTarget, KIND_LABELS } from '../content/kinds.js';
import { carouselHTML, initCarousels } from '../media.js';
import { OPENABLE, closeButton, hooks, isOpen, nav, overview, reader, readerContent, readerType, view } from './state.js';
import { DEFINITIONS } from './collections.js';
import { VIEW_MS, instant, present } from './motion.js';
import { hashFor, setUrl } from './urls.js';
import { unlock } from './access.js';
import { responsesBoard, responsesSection } from './responses.js';

// =====================================================
// READER: the pages that open over the Knowledge overview (an article, an experiment, a question, the definitions deck).
//   openPage(kind, id, trigger)   THE way to open any page, whatever its kind
//   goBack()                      [ CLOSE ]: back to the page you came from, or the overview
//   closeReader()                 straight back to the overview
// =====================================================

const READER_LABELS = {
  ...KIND_LABELS,
  definition: 'WHAT I HAVE DEFINED',
};

// Text on the reading page: [[links]] work.
const linked = richText;

// Swaps the overview for the reader and focuses [ CLOSE ].
// Scroll: animated to the top when coming from the overview, otherwise set at once (the old page is already hidden)
// or restored to `top` when returning to a page, or set to a heading (a [[article:id#heading]] link), or to the first place the page
// links to `mention` (opened from a Consume page: see scrollToMention).
function showReader(label, wide = false, top = 0, heading = null, mention = null) {
  const fromOverview = isOpen() && !reader.classList.contains('is-open');
  readerType.textContent = `[ ${label} ]`;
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

// Scrolls the page so `target` sits `gap` pixels below the top. Images above it can still be loading and would push it down,
// so it is lined up again as each one loads (unless the reader has been scrolled since). Returns false when there is no target.
function scrollToElement(target, gap) {
  if (!target) return false;
  const align = () => { view.scrollTop += target.getBoundingClientRect().top - view.getBoundingClientRect().top - gap; };
  align();
  let at = view.scrollTop;
  $$('img', readerContent).filter(img => !img.complete).forEach(img =>
    img.addEventListener('load', () => { if (view.scrollTop === at) { align(); at = view.scrollTop; } }, { once: true }));
  return true;
}

// The heading whose data-heading is `anchor` (see blocks.js), with a little room above it.
const scrollToHeading = anchor =>
  scrollToElement($$('[data-heading]', readerContent).find(el => el.dataset.heading === anchor), 2 * parseFloat(getComputedStyle(document.documentElement).fontSize));

// The first link in the text to `ref` ("media:the-score"), a third of the way down so the words around it show. Opened from a Consume page,
// the essay lands where that item is mentioned. An essay that only lists the item (links: / parent:) has no such link and opens at the top.
const scrollToMention = ref =>
  scrollToElement($$('.knowledge-prose .ref-link[data-ref]', readerContent).find(el => el.dataset.ref === ref), view.clientHeight / 3);

// ---- Going back ---------------------------------------------------
// Opening something from a page that is already open (an article from the definitions, a definition from an
// article, a definition from Consume...) shows it as a second layer. [ CLOSE ] then returns to the page you
// came from, on the same article / definition and scroll position, instead of the Knowledge overview.
//   current  what the reader shows now: { kind, id } or null for the overview
//   trail    the pages to go back to: { kind, id, scroll }, or 'outside' when Knowledge itself was opened from
//            somewhere else (Consume), so closing the last page closes the whole layer

// Call when a page opens. `back` is the trail entry when [ CLOSE ] is returning to it (nothing to remember then).
function enter(state, trigger, back) {
  if (!back) {
    if (!nav.current) nav.returnFocus = trigger;   // opened from the overview: focus returns to that card
    else if (!(nav.current.kind === state.kind && (state.kind === 'definition' || state.kind === 'question'))) {   // definition -> definition just swaps
      nav.trail.push({ ...nav.current, scroll: view.scrollTop });
    }
  }
  nav.current = state;
  setUrl(hashFor(state))
}

export function goBack() {
  const back = nav.trail.pop();
  if (back === 'outside') { hooks.closeLayer(); return; }
  if (!back) { closeReader(); return; }
  openPage(back.kind, back.id, null, back);
}

// THE way to open any page in the reader, whatever its kind:
//   openPage('article', 'no-advice', triggerElement)
//   openPage('article', 'life-is-a-sprint', triggerElement, null, 'invest-in-your-life')   opens it scrolled to that heading
//   openPage('article', 'no-advice', triggerElement, null, null, 'media:the-score')   opens it where it first links to that item
// It picks the right screen (the definitions deck for definitions, the reader for the rest),
// and refuses (returns false) when the item does not exist, has no page of its own (media),
// `back` is only used by [ CLOSE ] to return to a page.
// Opens any page by kind + id. Returns false when there is nothing to open.
export function openPage(kind, id, trigger, back = null, heading = back?.heading || null, mention = null) {
  const item = get(kind, id);
  if (!item || !OPENABLE.has(kind)) return false;
  if (item.locked && !unlock()) return false;   // locked: true on an essay or experiment asks for the password (js/knowledge/access.js)
  if (kind === 'definition') openDefinitions(id, trigger, back);
  else if (kind === 'question') openQuestion(item, trigger, back);
  else openReader(kind, id, trigger, back, heading, mention);
  return true;
}

function openReader(kind, id, trigger, back = null, heading = null, mention = null) {
  const item = get(kind, id);
  if (!item) return;
  closeQuestion();
  enter({ kind, id, heading }, trigger, back);
  present(() => {

    // Articles and questions have a date; experiments get no byline
    const byline = item.date
    ? `<div class="knowledge-byline"><time datetime="${esc(item.date)}">${formatDate(item.date, 'long')}</time></div>`
    : '';

    const header = `
      <header class="knowledge-article-header">
        <h1>${esc(item.title || item.text)}</h1>
        <p class="knowledge-deck">${esc(item.subheader || item.byline || '')}</p>
        ${byline}
      </header>`;
    const prose = `<div class="knowledge-prose">${pageBlocks(item.blocks || [], { text: linked })}</div>`;

    readerContent.innerHTML = `<div class="essay">
          <div class="knowledge-column">${header}${prose}</div>
          <aside class="knowledge-column essay-aside" aria-hidden="true"><div class="consume-peek"></div></aside>
        </div>`;

    backToTop(view, readerContent);   // [ BACK TO THE TOP ] when the page is taller than the screen
    showReader(READER_LABELS[kind], true, back?.scroll, back ? null : heading, back ? null : mention);   // going back returns to the scroll position, not the heading or the mention
    nav.currentQuestionId = null;
  });
}

// ---- Questions ----------------------------------------------------
// A question does not open the reader. The overview stays exactly where it is: the question list is its first column,
// the other two columns step aside, and the form and the responses take their place, like a case study on the home page.
const questionPanel = () => {
  let panel = $('#knowledgeQuestionPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'knowledgeQuestionPanel';
    panel.className = 'knowledge-column questions-main';
    overview.append(panel);
  }
  return panel;
};

// The right-hand side of the overview changes like every other page: what is showing fades out, the change is made while it is
// invisible, then the new side fades in (the same two halves as present() in motion.js).
const rightSide = () => overview.classList.contains('is-question') ? [questionPanel()]
  : $$('.knowledge-overview > .knowledge-column:not(:first-child):not(.questions-main)');
function swapRight(change) {
  if (!isOpen() || !VIEW_MS) { change(); return; }
  const half = VIEW_MS / 2;
  const fade = (els, from, to, fill) => els.map(el => el.animate([{ opacity: from }, { opacity: to }], { duration: half, easing: 'ease-out', fill }));
  const out = fade(rightSide(), 1, 0, 'forwards');
  out[0].finished.then(() => { change(); fade(rightSide(), 0, 1, 'none'); out.forEach(animation => animation.cancel()); });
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

async function openQuestion(item, trigger, back = null) {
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
      <h2 class="knowledge-column-title questions-bar"><button type="button" class="close-btn" data-question-close>[ CLOSE ]</button></h2>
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
on(overview, 'click', event => {
  if (event.target.closest('[data-question-close]')) goBack();
});

export function closeReader() {
  if (overview.classList.contains('is-question')) { nav.current = null; nav.trail = []; setUrl('#mymind'); if (isMobile.matches) animateScrollTo(view, 0); swapRight(closeQuestion); return; }
  if (!reader.classList.contains('is-open')) return;
  nav.current = null;
  nav.trail = [];
  setUrl('#mymind');
  showOnly([overview, reader], overview);
  animateScrollTo(view, 0);
  nav.returnFocus?.focus?.({ preventScroll: true });
}

// ---- Definitions ------------------------------------------------
// One carousel of flash cards (js/media.js). The related column beside it follows the card on screen.

// The right column: whatever connects to this term (media it came from, essays that use it, ...).
// Nothing to maintain: connections come from the graph (js/content/graph.js).
const EXAMPLE_KINDS = ['article', 'experiment', 'question', 'thought', 'definition'];   // everything except media, which is where the word came from
const columnHTML = (title, text, connected) => {
  const body = text ? `<p class="definitions-text">${richText(text)}</p>` : '';
  return `<h2 class="knowledge-column-title">${title}</h2>${body}${connected}`;   // the title is always there, even when the column is empty
};
const originHTML = term => columnHTML('Origin', term.origin, connectionsHTML(term, { kinds: ['media'] }));
const exampleHTML = term => columnHTML('Used in a sentence', term.example, connectionsHTML(term, { kinds: EXAMPLE_KINDS }));

// Four equal .knowledge-column sections, the same grid as the Consume board.
//   left   every term as a Consume quote card; clicking one moves the carousel
//   middle the flash card carousel
//   origin   the term's origin text, plus any media it came from (filled in by the carousel:change handler below)
//   example  the term's example text, plus the essays and experiments that use it
const definitionsPage = start => `
  <div class="definitions">
    <nav class="knowledge-column definitions-nav" aria-label="Terms">
      <h2 class="knowledge-column-title">Words</h2>
      ${DEFINITIONS().map((term, i) => `<a href="#${esc(term.id)}" data-term-index="${i}">${esc(term.word)}</a>`).join('')}
    </nav>
    <section class="knowledge-column" aria-label="Definition">
      <h2 class="knowledge-column-title">Definition</h2>
      ${carouselHTML({
        label: 'Definitions',
        start,
        slides: DEFINITIONS().map(term => flashCard({
          front: richText(term.text),
          back: esc(term.word),
        })),
      })}
    </section>
    <aside class="knowledge-column" aria-label="Origin">
      <div data-origin></div>
    </aside>
    <aside class="knowledge-column" aria-label="Example">
      <div data-example></div>
    </aside>
  </div>`;

function openDefinitions(id, trigger, back = null) {
  closeQuestion();
  const start = Math.max(0, DEFINITIONS().findIndex(term => term.id === id));
  enter({ kind: 'definition', id }, trigger, back);
  present(() => {
    nav.currentQuestionId = null;
    readerContent.innerHTML = definitionsPage(start);
    initCarousels(readerContent);                              // fires carousel:change, which fills the related column
    showReader(READER_LABELS.definition, true, back?.scroll);   // wide: the three columns use the overview's width
    $('.car', readerContent).focus({ preventScroll: true });   // so ← → turn the cards
  });
}

// The origin and example columns follow the card on screen
on(readerContent, 'carousel:change', event => {
  const origin = $('[data-origin]', readerContent);
  if (!origin) return;                                    // some other carousel, not the definitions deck
  if (nav.current?.kind === 'definition') nav.current.id = DEFINITIONS()[event.detail.index].id;   // so going back lands on this card
  setUrl(hashFor(nav.current), { replace: true });
  origin.innerHTML = originHTML(DEFINITIONS()[event.detail.index]);
  $('[data-example]', readerContent).innerHTML = exampleHTML(DEFINITIONS()[event.detail.index]);
  $$('.definitions-nav a', readerContent).forEach(link => {          // the current term is highlighted, like the active sidebar link
    const isCurrent = Number(link.dataset.termIndex) === event.detail.index;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  });
});

// A term link in the left column moves the carousel to that definition
on(readerContent, 'click', event => {
  const termLink = event.target.closest('[data-term-index]');
  const car = $('.car', readerContent);
  if (!termLink || !car) return;
  event.preventDefault();
  car.show(Number(termLink.dataset.termIndex));
  car.focus({ preventScroll: true });                      // so ← → keep turning the cards instead of switching CREATE / CONSUME
});
