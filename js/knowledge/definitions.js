import { $, $$, esc, on } from '../dom.js';
import { flashCard } from '../cards.js';
import { richText } from '../content/richtext.js';
import { connectionsHTML } from '../content/kinds.js';
import { carouselHTML, initCarousels } from '../media.js';
import { nav, readerContent } from './state.js';
import { DEFINITIONS } from './collections.js';
import { present } from './motion.js';
import { hashFor, setUrl } from './urls.js';
import { enter, showReader } from './page.js';
import { closeQuestion } from './question-page.js';

// =====================================================
// DEFINITIONS: the deck of flash cards, with the term's origin and an example beside it.
//   openDefinitions(id, trigger, back)   opens the deck at that term
// =====================================================

const LABEL = 'WHAT I HAVE DEFINED';

// ---- Definitions ------------------------------------------------
// One carousel of flash cards (js/media.js). The related column beside it follows the card on screen.

// The right column: whatever connects to this term (media it came from, essays that use it, ...).
// Nothing to maintain: connections come from the graph (js/content/graph.js).
const EXAMPLE_KINDS = ['essay', 'experiment', 'question', 'thought', 'definition'];   // everything except media, which is where the word came from
const columnHTML = (title, text, connected) => {
  const body = text ? `<p class="definitions-text">${richText(text)}</p>` : '';
  return `<h2 class="my-mind-column-title">${title}</h2>${body}${connected}`;   // the title is always there, even when the column is empty
};
const originHTML = term => columnHTML('Origin', term.origin, connectionsHTML(term, { kinds: ['media'] }));
const exampleHTML = term => columnHTML('Used in a sentence', term.example, connectionsHTML(term, { kinds: EXAMPLE_KINDS }));

// Four equal .my-mind-column sections, the same grid as the Consume board.
//   left   every term as a Consume quote card; clicking one moves the carousel
//   middle the flash card carousel
//   origin   the term's origin text, plus any media it came from (filled in by the carousel:change handler below)
//   example  the term's example text, plus the essays and experiments that use it
const definitionsPage = start => `
  <div class="definitions">
    <nav class="my-mind-column definitions-nav" aria-label="Terms">
      <h2 class="my-mind-column-title">Words</h2>
      ${DEFINITIONS().map((term, i) => `<a href="#${esc(term.id)}" data-term-index="${i}">${esc(term.word)}</a>`).join('')}
    </nav>
    <section class="my-mind-column" aria-label="Definition">
      <h2 class="my-mind-column-title">Definition</h2>
      ${carouselHTML({
        label: 'Definitions',
        start,
        slides: DEFINITIONS().map(term => flashCard({
          front: richText(term.text),
          back: esc(term.word),
        })),
      })}
    </section>
    <aside class="my-mind-column" aria-label="Origin">
      <div data-origin></div>
    </aside>
    <aside class="my-mind-column" aria-label="Example">
      <div data-example></div>
    </aside>
  </div>`;

export function openDefinitions(id, trigger, back = null) {
  closeQuestion();
  const start = Math.max(0, DEFINITIONS().findIndex(term => term.id === id));
  enter({ kind: 'definition', id }, trigger, back);
  present(() => {
    nav.currentQuestionId = null;
    readerContent.innerHTML = definitionsPage(start);
    initCarousels(readerContent);                              // fires carousel:change, which fills the related column
    showReader(LABEL, true, back?.scroll);   // wide: the three columns use the overview's width
    $('.carousel', readerContent).focus({ preventScroll: true });   // so ← → turn the cards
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
  const car = $('.carousel', readerContent);
  if (!termLink || !car) return;
  event.preventDefault();
  car.show(Number(termLink.dataset.termIndex));
  car.focus({ preventScroll: true });                      // so ← → keep turning the cards instead of switching CREATE / CONSUME
});
