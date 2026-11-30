import { esc, formatDate, shuffle } from '../dom.js';
import { articleCard, bookCard, imageCard, podcastCard, quoteCard, textCard, flashCard, deskFrame } from '../cards.js';
import { thoughtCard } from '../blocks.js';
import { all, connections, parseRef, refKey, resolve } from './graph.js';
import { richText, URL_TOKEN, urlWords } from './richtext.js';
import { thoughtBlocks } from './data/thoughts.js';
import { mess } from '../stack.js';

// =====================================================
// KINDS: how each kind of content LOOKS.
// (graph.js knows what exists and how it connects; this file only draws it.)
//
// ADDING A NEW KIND (say "recipe"):
//   1. a data file, and one register() line in content/index.js
//   2. one entry in CARDS below (and in PEEKS if its hover preview should differ from its card)
//   3. optionally: link words in richtext.js (DEFAULT_WORDS) and section titles in CONNECTION_LABELS below
// Nothing else in the site needs to learn about it.
// =====================================================

// Link markup removed, for places that show text without links:
//   plain('I love [[free-bread|bread]] and [[operating-system]]') -> 'I love bread and operating-system'
const plain = text => text
  .replace(URL_TOKEN, (m, address, label) => urlWords(address, label))
  .replace(/\[\[(?:[a-z]+:)?([\w-]+)(?:#[^\]|]+)?(?:\|([^\]]+))?\]\]/g, (m, id, label) => label || id)
  .replace(/\*{1,3}(\S(?:.*?\S)?)\*{1,3}/g, '$1');   // **bold** and *italic* show as plain words

// The attributes that make a card clickable, the same for EVERY kind:
//   refAttrs(essay) -> 'data-ref="article:no-advice" tabindex="0" role="button" aria-label="Open: ..."'
// The single click handler in js/knowledge/index.js looks for data-ref and opens that page.
export const refAttrs = item =>
  `data-ref="${refKey(item.kind, item.id)}" tabindex="0" role="button" aria-label="Open: ${esc(plain(item.title || item.word || item.text))}"`;

// ---- Media (the Consume board) --------------------------------------
// Cover colours for books that have no `color` of their own, picked by position in the library.
const BOOK_COLORS = ['#2f4858', '#1d3a2b', '#7a2a33', '#5b5266'];

// One drawing function per media `type` (the `type:` field in library.js).
// Add a new media type here and the board, the peeks and the connection lists all pick it up.
// `extra` (href, attrs) overrides the defaults, e.g. detailCard() below removes the link and adds a click hook.
const MEDIA_CARDS = {
  book:    (item, extra) => bookCard({ ...item, color: item.color || BOOK_COLORS[all('media').indexOf(item) % BOOK_COLORS.length], href: item.url, ...extra }),
  podcast: (item, extra) => podcastCard({ ...item, href: item.url, ...extra }),
  poem:    (item, extra) => imageCard({ src: item.image, ratio: '4/5', title: item.title, sub: item.by, href: item.url, ...extra }),
  quote:   (item, extra) => quoteCard({ ...item, ...extra }),
};

// ---- One card per kind ------------------------------------------------
// Each function draws one item. `open` = true makes the card open that item's page in Knowledge
// (adds data-ref); false makes it display-only (the Consume board, hover previews).
// The small line above a preview card, by kind (also the reading page's label, see reader.js)
export const KIND_LABELS = {
  article: 'WHAT I THINK I KNOW',
  experiment: 'WHAT I WANT TO KNOW',
  question: 'WHAT I DON’T KNOW',
};

const CARDS = {
  media: item => MEDIA_CARDS[item.type](item),
  article: (item, open, preview) => articleCard({
    title: item.title, sub: item.subheader, date: item.date,
    dateLabel: item.date && formatDate(item.date, 'short'),
    attrs: open ? refAttrs(item) : '',
    ...(preview && { label: KIND_LABELS.article, className: 'c-card--preview' }),   // previews are squares with a label on top
  }),
  experiment: (item, open) => bookCard({
    title: item.title, by: item.byline, color: item.color || '#e8e8e8', image: item.image,
    ink: 'var(--text)', attrs: open ? refAttrs(item) : '',
  }),
  thought: (item, open) => thoughtFor(item, open),
  definition: (item, open) => articleCard({ title: item.word, sub: plain(item.text.split('\n')[0]), attrs: open ? refAttrs(item) : '' }),
  question: (item, open, preview) => textCard({
    text: plain(item.text), attrs: open ? refAttrs(item) : '',
    ...(preview && { label: KIND_LABELS.question }),
  }),   // a question may hold [[links]]: cards show just the words
};

// 'full' in thoughts.js spans both columns on a detail page; 'three-quarters' spans them at three quarters of the width
const widthClass = item => item.width === 'full' ? 'c-card--full' : item.width === 'three-quarters' ? 'c-card--full c-card--three-quarters' : '';
const thoughtFor = (item, open, className = widthClass(item)) => thoughtCard({
  blocks: thoughtBlocks(item), date: item.date, dateLabel: item.date && formatDate(item.date, 'short'),
  attrs: open ? thoughtAttrs(item) : '',
  format: richText,   // [[links]] in a thought work on a detail page too
  className,
});

// A thought has no page of its own: clicking it opens the detail page of the media it belongs to (when that has one).
const parentOf = item => {
  const ref = item.parent && parseRef(item.parent);
  return ref && resolve(ref.kind, ref.id)?.item;
};
const thoughtAttrs = item => {
  const parent = parentOf(item);
  return parent && hasDetail(parent) ? `${detailAttrs(parent)} data-focus="${refKey(item.kind, item.id)}"` : '';   // data-focus: the page scrolls to this thought when it opens
};

// THE card for any item, whatever its kind.
//   cardFor(essay)          clickable article row (Knowledge lists)
//   cardFor(book, false)    plain card with no click behaviour (Consume board)
//   cardFor(essay, true, true)   the preview version: a label on top, and a square for an essay (hover previews, Consume detail pages, "Used in a sentence")
// Can be passed straight to .map(): items.map(cardFor) works.
export const cardFor = (item, open = true, preview = false) => CARDS[item.kind](item, open, preview);

// The small preview shown when you hover a link inside an essay. Defaults to the item's own card;
// list a kind here only when its preview should look different.
const PEEKS = {
  definition: item => flashCard({ front: richText(item.text), back: esc(item.word), attrs: '' }),
};

// The preview HTML for any item (returns '' when a kind has no preview).
// `block` (a quote's id inside a thought, from [[thought:quote-id]]) shows just that quote, without the rest of the thought or its date.
export const peekFor = (item, block) => block && item.kind === 'thought'
  ? cardFor({ ...item, date: undefined, width: undefined, blocks: thoughtBlocks(item).filter(b => b.id === block) }, false)
  : (PEEKS[item.kind] || (i => cardFor(i, false, true)))(item);

// ---- Connections ------------------------------------------------------
// Section titles for the "connected" lists, looked up as CONNECTION_LABELS[kind of the page][kind of the target].
//   '_' is the fallback for any kind not listed. This is only copy: edit the words freely.
const CONNECTION_LABELS = {
  definition: { media: 'Origin', article: 'Used in a sentence', _: 'Related' },
  media:      { article: 'Written about in', definition: 'Concepts', _: 'Related' },
  _:          { media: 'References', definition: 'Concepts', article: 'See also', experiment: 'See also', question: 'Questions', thought: 'Thoughts', _: 'Related' },
};

// The heading for one group of connections, e.g. labelFor('definition', 'media') -> "Origin".
const labelFor = (owner, target) => {
  const table = CONNECTION_LABELS[owner] || CONNECTION_LABELS._;
  return table[target] || table._ || CONNECTION_LABELS._[target] || 'Related';
};

// EVERYTHING CONNECTED TO `item`, as ready-made cards grouped by kind under a heading.
// This is how definitions get "Origin" / "Used in a sentence" in the Definitions page's right column.
// You never list these by hand: they come from [[links]] and `links:` via the graph.
//   kinds    limit to some kinds, e.g. ['media']
// Empty groups are left out; nothing connected returns ''.
export function connectionsHTML(item, { kinds } = {}) {
  const groups = new Map();
  const standsFor = new Map();   // a media card shown for a thought -> that thought, so a click scrolls the page to it
  const listed = new Set(connections(item).map(other => refKey(other.kind, other.id)));   // so nothing shows twice
  for (const other of connections(item, { kinds })) {
    const parent = other.kind === 'thought' && parentOf(other);   // a thought shows as the media it belongs to
    const shown = parent || other;
    if (parent && (listed.has(refKey(parent.kind, parent.id)))) continue;
    if (parent) { listed.add(refKey(parent.kind, parent.id)); standsFor.set(parent, other); }
    if (!groups.has(shown.kind)) groups.set(shown.kind, []);
    groups.get(shown.kind).push(shown);
  }
  return [...groups].map(([kind, items]) => {
    // media with a detail page opens it (like on the Consume board), otherwise it links out to its own url; the rest open pages
    const cards = items.map(other => (hasDetail(other) ? detailCard(other, standsFor.get(other)) : cardFor(other, kind !== 'media', true))).join('');
    return `<section class="connections">${cards}</section>`;
  }).join('');
}

// ---- "Peek into my mind" ------------------------------------------------
// Button labels by kind, used when a media item connects to more than one page.
const PEEK_LABELS = { article: 'ESSAY', definition: 'CONCEPT', experiment: 'EXPERIMENT', question: 'QUESTION' };

// The buttons for the "Peek into my mind" overlay on a Consume card: one per page it connects to.
//   peekLinks(book) -> [{ ref: 'article:no-advice', label: 'PEEK INTO MY MIND' }]
// An item with no connections returns [], so it gets no overlay at all.
export function peekLinks(item) {
  const links = connections(item, { kinds: Object.keys(PEEK_LABELS) });
  return links.map(other => ({
    ref: refKey(other.kind, other.id),
    label: links.length === 1 ? 'PEEK INTO MY MIND' : PEEK_LABELS[other.kind],
  }));
}

// ---- Consume detail page ------------------------------------------------
// A book, podcast or poem with things attached to it opens a detail page (js/detail.js).
// What is attached comes from the graph: quotes (media of type 'quote'), definitions, thoughts and questions that link to it,
// plus essays / experiments that [[link]] to it. Nothing is listed by hand on the item.
// Essays and experiments are listed by title.

export function detailParts(item) {
  const parent = parentOf(item);   // a child's page doesn't list the item it belongs to
  // ...nor thoughts that belong to something else and only mention it (a thought about a poem that quotes one of the poem's lines)
  const mentionedBy = o => { const home = o.kind === 'thought' && parentOf(o); return home && !(home.kind === item.kind && home.id === item.id); };
  const linked = connections(item).filter(o => !(parent && o.kind === parent.kind && o.id === parent.id) && !mentionedBy(o));   // on every page, not only on a child's
  return {
    quotes: linked.filter(o => o.kind === 'media' && o.type === 'quote'),
    media: linked.filter(o => o.kind === 'media' && o.type !== 'quote'),   // books, podcasts, poems linked in (either direction)
    definitions: linked.filter(o => o.kind === 'definition'),
    thoughts: linked.filter(o => o.kind === 'thought'),
    questions: linked.filter(o => o.kind === 'question'),
    pages: linked.filter(o => o.kind === 'article' || o.kind === 'experiment'),
  };
}

// One entry per attached item, as the name of its kind ('quote', 'definition', 'thought', 'question', 'page'), for the sticky notes on the board.
export const attachedKinds = item => {
  const parts = detailParts(item);
  return [
    ...parts.quotes.map(() => 'quote'), ...parts.media.map(() => 'media'), ...parts.definitions.map(() => 'definition'), ...parts.thoughts.map(() => 'thought'),
    ...parts.questions.map(() => 'question'), ...parts.pages.map(() => 'page'),
  ];
};

// An item with a `parent` (library.js) belongs to that parent: it is not a card on the Consume board, it shows on the parent's
// detail page. Change `parent` to `links` on the item and it returns to the board.
export const onBoard = item => !item.parent;

// Every media item with something attached (a book, podcast, poem or quote) gets sticky notes on hover and a detail page.
export const hasDetail = item => item.kind === 'media'
  && Object.values(detailParts(item)).some(list => list.length);

// The item whose detail page a link to `item` should open: its own page when it has one, otherwise the media it belongs to when it is a
// child (a quote with a `parent` and nothing attached is not on the board, so a link to it opens its parent's page). null when there is nothing to open.
export function detailTarget(item) {
  if (hasDetail(item)) return item;   // a child with a page of its own (its own thoughts, links...) opens that page
  const parent = parentOf(item);
  return parent && hasDetail(parent) ? parent : null;
}

// The board card for an item with a detail page: no outside link, clicking it opens the page instead.
const detailAttrs = item =>
  `data-detail="${refKey(item.kind, item.id)}" tabindex="0" role="button" aria-label="Open notes: ${esc(item.title || item.episode || item.text)}"`;

// `focus`: an item on that page (a thought) the card stands for; the page opens scrolled to it (js/detail.js)
export const detailCard = (item, focus) => MEDIA_CARDS[item.type](item, { href: '', attrs: `${detailAttrs(item)}${focus ? ` data-focus="${refKey(focus.kind, focus.id)}"` : ''}` });

// Marks a card on a detail page with the item it shows (data-item="thought:id"), so a link to that item can scroll the page to it (js/detail.js).
const marked = (html, item) => html.replace(/^(\s*<\w+)/, `$1 data-item="${refKey(item.kind, item.id)}"`);

// The cards for what is attached to an item on its detail page (quotes, definitions, thoughts, questions), unshuffled.
// Definitions and questions open their Knowledge page when clicked.
// A quote that is a child (it has a `parent`) shows its author, like a quote on the Consume board: its own `by`, else its parent's.
// Quotes that are only linked in, not children, show no author.
// The thoughts marked `stacked: true` (thoughts.js) of one page sit in one pile, as wide as the first of them: a messy loop (js/stack.js).
// One stacked thought on its own is just a card. Thoughts that are not stacked are cards, as always.
const stackCard = list => `<div class="c-card c-stack ${widthClass(list[0])}" tabindex="0" role="group" aria-roledescription="stack of thoughts" aria-label="${list.length} thoughts, click to turn to the next">${
  shuffle(list).map((t, i) => `<div class="c-stack-sheet${i === 0 ? ' is-top' : ''}${i > 6 ? ' is-deep' : ''}" style="--p:${i};${mess()}"${i ? ' inert' : ''}>${marked(thoughtFor(t, false, ''), t)}</div>`).join('')}</div>`;

const quoteBy = q => q.parent ? q.by || parentOf(q)?.by || '' : '';

const attachedCards = ({ quotes, media, definitions, thoughts, questions }) => [
  // a quote with something attached of its own (an essay that links to it, a thought) opens its own page, like a book or podcast does
  ...quotes.map(q => marked(hasDetail(q)
    ? deskFrame(MEDIA_CARDS.quote(q, { href: '', attrs: detailAttrs(q), by: quoteBy(q) }), refKey(q.kind, q.id), attachedKinds(q))
    : MEDIA_CARDS.quote(q, { by: quoteBy(q) }), q)),
  // a book, podcast or poem with things attached of its own opens its own page and has the sticky notes, like on the board;
  // one without links out to its own url
  ...media.map(m => marked(hasDetail(m) ? deskFrame(detailCard(m), refKey(m.kind, m.id), attachedKinds(m)) : MEDIA_CARDS[m.type](m), m)),
  ...definitions.map(term => marked(flashCard({
    front: richText(term.text), back: esc(term.word), attrs: refAttrs(term),
  }), term)),
  ...thoughts.filter(t => !t.stacked || thoughts.filter(o => o.stacked).length < 2).map(t => marked(cardFor(t, false), t)),
  ...(thoughts.filter(t => t.stacked).length > 1 ? [stackCard(thoughts.filter(t => t.stacked))] : []),
  ...questions.map(q => marked(cardFor(q, true, true), q)),
];

// The detail page content, laid out like an essay: title, deck, then the attached cards.
// Pieces are shuffled, so the order is different every time the page opens.
export function detailHTML(item) {
  const parts = detailParts(item);
  const cards = [
    ...attachedCards(parts),
    ...parts.pages.map(page => marked(cardFor(page, true, true), page)),
  ];
  // [ VIEW ] opens the book, podcast or poem itself, to the right of the title
  const view = item.url
    ? `<a class="consume-view-btn" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">[ VIEW ]</a>` : '';
  // The same three-column layout as an essay (.essay in styles.css): everything sits in the middle column, the cards one under another.
  return `<div class="essay"><div class="knowledge-column">
    <header class="knowledge-article-header">
      <div class="consume-detail-title"><h1>${esc(item.title || item.episode || item.text)}</h1>${view}</div>
      <p class="knowledge-deck">${esc(item.by || item.show || '')}</p>
    </header>
    <div class="consume-detail-cards"><div class="consume-detail-board">${shuffle(cards).join('')}</div></div>
  </div><aside class="knowledge-column essay-aside" aria-hidden="true"><div class="consume-peek"></div></aside></div>`;
}
