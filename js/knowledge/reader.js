import { esc, formatDate, on, showOnly } from '../dom.js';
import { pageBlocks } from '../blocks.js';
import { animateScrollTo, backToTop } from '../scroll.js';
import { isMobile } from '../breakpoints.js';
import { get } from '../content/index.js';
import { richText } from '../content/richtext.js';
import { KIND_LABELS } from '../content/kinds.js';
import { OPENABLE, hooks, nav, overview, reader, readerContent, view } from './state.js';
import { setUrl } from './urls.js';
import { unlock } from './access.js';
import { present } from './motion.js';
import { enter, showReader } from './page.js';
import { closeQuestion, openQuestion, swapRight } from './question-page.js';
import { openDefinitions } from './definitions.js';

// =====================================================
// READER: the pages that open over the Knowledge overview (an essay, an experiment, a question, the definitions deck).
//   openPage(kind, id, trigger)   THE way to open any page, whatever its kind
//   goBack()                      [ CLOSE ]: back to the page you came from, or the overview
//   closeReader()                 straight back to the overview
// The pages themselves: this file (essays and experiments), question-page.js, definitions.js. page.js is what they share.
// =====================================================

// Text on the reading page: [[links]] work.
const linked = richText;

export function goBack() {
  const back = nav.trail.pop();
  if (back === 'outside') { hooks.closeLayer(); return; }
  if (!back) { closeReader(); return; }
  openPage(back.kind, back.id, null, back);
}

// THE way to open any page in the reader, whatever its kind:
//   openPage('essay', 'no-advice', triggerElement)
//   openPage('essay', 'life-is-a-sprint', triggerElement, null, 'invest-in-your-life')   opens it scrolled to that heading
//   openPage('essay', 'no-advice', triggerElement, null, null, 'media:the-score')   opens it where it first links to that item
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

    // Essays and questions have a date; experiments get no byline
    const byline = item.date
    ? `<div class="my-mind-byline"><time datetime="${esc(item.date)}">${formatDate(item.date, 'long')}</time></div>`
    : '';

    const header = `
      <header class="my-mind-essay-header">
        <h1>${esc(item.title || item.text)}</h1>
        <p class="my-mind-deck">${esc(item.subheader || item.byline || '')}</p>
        ${byline}
      </header>`;
    const prose = `<div class="my-mind-prose">${pageBlocks(item.blocks || [], { text: linked })}</div>`;

    readerContent.innerHTML = `<div class="essay">
          <div class="my-mind-column">${header}${prose}</div>
          <aside class="my-mind-column essay-aside" aria-hidden="true"><div class="consume-peek"></div></aside>
        </div>`;

    backToTop(view, readerContent);   // [ BACK TO THE TOP ] when the page is taller than the screen
    showReader(KIND_LABELS[kind], true, back?.scroll, back ? null : heading, back ? null : mention);   // going back returns to the scroll position, not the heading or the mention
    nav.currentQuestionId = null;
  });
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
