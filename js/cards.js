import { esc, seededRandom } from './dom.js';
import { img } from './image.js';

// =====================================================
// Shared card components
// The Consume board, Knowledge view and Photography board all build their cards here.
// Every card also accepts:
//   href   makes the whole card an external link
//   attrs  extra HTML attributes for the card element (e.g. data-* hooks)
// =====================================================

// How wide a cover or photo is on screen, for the browser to pick a file size: a quarter of the screen in the board's columns, the whole screen in one column.
const CARD_SIZES = '(min-width: 800px) 25vw, 100vw';
const COVER_SIZES = '(min-width: 800px) 15vw, 56vw';   // a book cover is 56% of its card

// Wraps `phrase` in <mark> inside `text`. No phrase (or no match) leaves the text plain.
export function highlight(text, phrase) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (i === -1) return esc(text);
  return `${esc(text.slice(0, i))}<mark>${esc(phrase)}</mark>${esc(text.slice(i + phrase.length))}`;
}

// The card element: a link when `href` is set, otherwise an <article>.
// `className` adds a modifier next to media-card (e.g. 'media-flash').
export function wrap(inner, { href, attrs = '', className = '' } = {}) {
  const cls = className ? `media-card ${className}` : 'media-card';
  return href
    ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" ${attrs}>${inner}</a>`
    : `<article class="${cls}" ${attrs}>${inner}</article>`;
}

// Text under the media: an optional title, then any number of muted lines
function meta(title, ...lines) {
  const heading = title ? `<h3 class="media-title">${esc(title)}</h3>` : '';
  const subs = lines.filter(Boolean).map(line => `<p class="media-sub">${esc(line)}</p>`).join('');
  return `<div>${heading}${subs}</div>`;
}

// { text, highlight? (exact words to mark), by? }
export function quoteCard({ text, highlight: phrase, by, ...options }) {
  const media = `<div class="media-frame media-quote"><blockquote>${highlight(text, phrase)}</blockquote></div>`;
  return wrap(media + (by ? meta(null, by) : ''), options);
}

// { text, label? }
// Just text, no frame. Used for the questions in Knowledge.
// label (e.g. 'WHAT I DON’T KNOW') puts a small muted line above the text; previews use it, and the card is then drawn with its own frame.
export function textCard({ text, label, ...options }) {
  const question = `<p class="media-question">${esc(text)}</p>`;
  return wrap(label ? `<div class="media-question-card"><span class="media-label">${esc(label)}</span>${question}</div>` : question, options);
}

// { title, by, color?, image?, ink?, sub? }
//   color  cover colour when there is no image
//   ink    cover text colour (default white)
//   sub    line under the title (default: `by`)
export function bookCard({ title, by, sub = by, color, image, ink, ...options }) {
  const cover = image
    ? img(image, { className: 'media-cover-img', alt: `${title} cover`, sizes: COVER_SIZES })
    : `<div class="media-cover" style="background:${esc(color)}${ink ? `;color:${esc(ink)}` : ''}"><strong>${esc(title)}</strong><span>${esc(by)}</span></div>`;
  return wrap(`<div class="media-frame media-book">${cover}</div>${meta(title, sub)}`, options);
}

// { show, episode, minutes?, progress? (0-100), image? }
export function podcastCard({ show, episode, minutes, progress, image, ...options }) {
  const percent = Math.min(100, Math.max(0, Number(progress) || 0));
  const bar = progress == null ? '' : `<div class="media-progress" role="progressbar" aria-label="Listening progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></div>`;
  const cover = image ? img(image, { sizes: CARD_SIZES }) : '';
  return wrap(`<div class="media-frame media-podcast">${cover}${bar}</div>${meta(episode, show, minutes && `${minutes} min`)}`, options);
}

// { src?, alt?, ratio? ("4/5"), title?, sub? }
// Used for poems and photographs. No src = grey placeholder. No ratio = the image keeps its own shape.
const RATIO_OK = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/;

export function imageCard({ src, alt, ratio, title, sub, ...options }) {
  const style = RATIO_OK.test(ratio || '') ? ` style="--ratio:${esc(ratio)}"` : '';
  const picture = src ? img(src, { alt: alt || title || 'Photograph', sizes: CARD_SIZES }) : '';
  return wrap(`<div class="media-frame"${style}>${picture}</div>${title || sub ? meta(title, sub) : ''}`, options);
}

// { title, sub?, date? (ISO, for the datetime attribute), dateLabel? (text shown), label? (small muted line above the title, e.g. 'WHAT I THINK I KNOW') }
// A card with a label is a square preview (see .media-card--preview in styles.css), so pass className: 'media-card--preview' with it.
export function essayCard({ title, sub, date, dateLabel, label, ...options }) {
  const time = date ? `<time datetime="${esc(date)}">${esc(dateLabel || date)}</time>` : '';
  const tag = label ? `<span class="media-label">${esc(label)}</span>` : '';
  const copy = `<div class="media-essay-copy">${tag}<h3 class="media-title">${esc(title)}</h3>${sub ? `<p class="media-sub">${esc(sub)}</p>` : ''}${time}</div>`;
  return wrap(`<div class="media-essay">${copy}</div>`, options);
}

// { front, back }
// An index card: the word (back) on top, a red line, then the definition (front) on blue ruled lines. There is nothing to turn over.
// front and back are HTML, so escape text first (or use richText from js/content/richtext.js).
export function flashCard({ front, back, ...options }) {
  const card = `<div class="media-flash-inner">
    <div class="media-flash-word">${back}</div>
    <hr class="media-flash-rule">
    <div class="media-flash-body"><div class="media-flash-def">${front}</div></div>
  </div>`;
  return wrap(card, { className: 'media-flash', ...options });
}

// Wraps ANY card so hovering or focusing it fades in "Peek into my mind" button(s).
// `links` come from peekLinks() in js/content/kinds.js: [{ ref: 'essay:no-advice', label: 'PEEK INTO MY MIND' }].
// The overlay is placed inside the card's first .media-frame, so it covers only the image / quote / cover
// and never the title and text underneath. No links = the card comes back untouched.
// Each button opens its item through [data-ref] (that handler calls preventDefault,
// so on a card that is a link the click doesn't also follow the link).
export const peekFrame = (card, links = []) => {
  if (!links.length) return card;
  const template = document.createElement('template');
  template.innerHTML = card;
  const media = template.content.querySelector('.media-frame');
  if (!media) return card;
  const buttons = links.map(({ ref, label }) => `<button type="button" data-ref="${esc(ref)}">[ ${esc(label)} ]</button>`).join('');
  media.insertAdjacentHTML('beforeend', `<div class="media-peek">${buttons}</div>`);
  return `<div class="media-peek-frame">${template.innerHTML}</div>`;
};

const between = (random, min, max) => min + random() * (max - min);
const NOTE_EDGES = ['top', 'right', 'left'];

// Wraps a Consume card that has things attached with small sticky notes tucked behind its cover. On hover or focus they slide out a
// little from the top, right and left edges, as a hint that the card opens. There is one note per attached item,
// coloured by kind (see the .sticky-note--* colours in styles.css). Edges, positions and tilt come from `seed` (the item's id), so a card
// always looks the same.
//   kinds  one name per attached item, e.g. ['quote', 'definition', 'thought'] (see attachedKinds() in js/content/kinds.js)
export const deskFrame = (card, seed, kinds = []) => {
  const template = document.createElement('template');
  template.innerHTML = card;
  const root = template.content.firstElementChild;
  if (!root || !kinds.length) return card;
  const random = seededRandom(seed);
  // one note per attached item, dealt out to the three edges in turn, starting from a seeded edge
  const first = Math.floor(random() * NOTE_EDGES.length);
  const notes = kinds.map((kind, i) => ({ kind, edge: NOTE_EDGES[(first + i) % NOTE_EDGES.length] }));
  const onEdge = {};
  notes.forEach(({ edge }) => { onEdge[edge] = (onEdge[edge] || 0) + 1; });
  const count = {};
  const html = notes.map(({ kind, edge }) => {
    const n = count[edge] = (count[edge] || 0) + 1;                       // 1st, 2nd... note on this edge
    const k = onEdge[edge];
    // Up to two notes on an edge sit at fixed distances; more are spread evenly along the whole edge so they never run off the card
    const spread = (n - 1) / (k - 1);
    const along = edge === 'top'
      ? (k <= 2
        ? `left:${Math.round(10 + (n - 1) * 42 + between(random, 0, 22))}%`
        : `left:calc(${(8 + between(random, 0, 22) * 0.2).toFixed(1)}% + (84% - var(--size)) * ${spread.toFixed(3)})`)
      : (k <= 2
        ? `top:${(1.25 + (n - 1) * 3.6 + between(random, 0, 1.6)).toFixed(2)}rem`
        : `top:calc(${(1.25 + between(random, 0, 1.6) / 2).toFixed(2)}rem + (100% - 5rem) * ${spread.toFixed(3)})`);
    const tilt = between(random, -7, 7).toFixed(1);
    return `<span class="sticky-note sticky-note--${kind} sticky-note--${edge}" style="${along};--tilt:${tilt}deg" aria-hidden="true"></span>`;
  }).join('');
  // The notes sit on a layer the size of the COVER (not the whole card, which also holds the title underneath), so notes along the
  // left and right edges never run down past the cover. A cover with no known shape (a quote) uses the whole card.
  const media = root.querySelector(':scope > .media-frame');
  const shape = media?.classList.contains('media-book') ? (root.classList.contains('media-card--experiment') ? '1' : '4 / 5') : media?.classList.contains('media-podcast') ? '1'
    : /--ratio:\s*([^;"]+)/.exec(media?.getAttribute('style') || '')?.[1]?.trim();
  root.insertAdjacentHTML('afterbegin', `<span class="sticky-notes"${shape ? ` style="--cover-shape:${esc(shape)}"` : ''} aria-hidden="true">${html}</span>`);
  root.classList.add('has-sticky-notes');
  return template.innerHTML;
};
