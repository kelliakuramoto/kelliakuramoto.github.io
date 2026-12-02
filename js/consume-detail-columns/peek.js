import { get } from '../content/index.js';
import { peekFor } from '../content/kinds.js';
import { PROJECTS } from '../project-data.js';
import { projectTile } from '../navigation.js';

// =====================================================
// CONSUME DETAIL PAGE: the reference beside a link
// Hovering (or focusing) a link in the related items, or in the description under the item, fades in the item it points to beside it.
//   page    .consume-detail-columns        links   its related items        refBox   where the reference appears
// =====================================================
export function initPeek(page, links, refBox) {
  // The reference card appears beside the card that holds the link, and fades in. The other related items step aside; the card with the link stays.
  // A link in the description under the item has no related card to stay beside: all the related items step aside and the reference takes the first of their columns.
  let source = null, clearTimer = 0;
  const show = (link, y) => {
    // a [[project:id]] link shows the project's tile, like on the home page; any other link shows its item
    const project = link.dataset.project && PROJECTS.find(p => p.id === link.dataset.project), item = !project && get(link.dataset.ref);
    if (!(project || item) || page.classList.contains('is-stacked')) return;   // one stacked column: no preview
    clearTimeout(clearTimer);
    refBox.innerHTML = project ? projectTile(project) : peekFor(item, link.dataset.block);
    const gap = parseFloat(getComputedStyle(links.querySelector('.consume-detail-board')).columnGap) || 0;
    const board = links.querySelector('.consume-detail-board');
    const dr = page.getBoundingClientRect(), br = board.getBoundingClientRect(), inDesc = !!link.closest('.consume-detail-columns-why'), home = inDesc ? null : link.closest('.media-card') || link, hr = (home || link).getBoundingClientRect();
    const w = parseFloat(board.dataset.colw) || (dr.width - 3 * gap) / 4;   // as wide as a related-items column
    // Next to the card that holds the link, in whichever of the three columns is free beside it: the column after it, or the one before when it sits last
    const step = w + gap, cols = Math.max(1, Math.round((br.width + gap) / step));
    const first = Math.round((hr.left - br.left) / step), last = Math.round((hr.right - br.left + gap) / step) - 1;
    // with a single column of related items the item steps aside and the reference takes its column
    const col = inDesc ? 0 : cols === 1 ? -1 : last + 1 < cols ? last + 1 : first - 1 >= 0 ? first - 1 : last;
    refBox.style.width = `${w}px`;
    refBox.style.left = `${br.left - dr.left + col * step}px`;
    // the line of the link you are on (a link can wrap over several lines)
    const lines = [...link.getClientRects()];
    const lr = (y == null ? lines[0] : lines.reduce((a, b) => Math.abs(b.top + b.height / 2 - y) < Math.abs(a.top + a.height / 2 - y) ? b : a)) || link.getBoundingClientRect();
    refBox.style.top = `${Math.max(0, Math.min(lr.top + lr.height / 2 - dr.top - refBox.offsetHeight / 2, dr.height - refBox.offsetHeight))}px`;   // centred on the link's line, nudged to stay fully visible near the top or bottom
    void refBox.offsetWidth;   // so the fade runs from the card's starting state
    refBox.classList.add('is-on');
    source?.classList.remove('is-peek-source');
    source = home; home?.classList.add('is-peek-source');
    page.classList.toggle('is-peeking-desc', inDesc);
    page.classList.add('is-peeking');
  };
  const hide = () => {
    refBox.classList.remove('is-on');
    page.classList.remove('is-peeking', 'is-peeking-desc');
    source?.classList.remove('is-peek-source'); source = null;
    clearTimer = setTimeout(() => refBox.replaceChildren(), (parseFloat(getComputedStyle(refBox).transitionDuration) || 0) * 1000 + 50);   // once it has faded out
  };
  // links in the related items, and in the description under the item
  const peekLink = e => { const l = e.target.closest('.ref-link[data-ref], [data-project]'); return l && l.closest('.consume-detail-columns-links, .consume-detail-columns-why') ? l : null; };
  page.addEventListener('mouseover', e => { const l = peekLink(e); if (l) show(l, e.clientY); });
  page.addEventListener('mouseout', e => { const l = peekLink(e); if (l && !l.contains(e.relatedTarget)) hide(); });
  page.addEventListener('focusin', e => { const l = peekLink(e); if (l) show(l); });
  page.addEventListener('focusout', e => { if (peekLink(e)) hide(); });
}
