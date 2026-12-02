// The browser's scroll bars are hidden; the bottom bar's top line shows the scrolling instead: it turns light gray once the page is scrolled and a red
// line fills along it. It follows whatever scrolls: the page on top (a Consume detail page, the Knowledge view, the Consume board, a case study), or the window.
// A page that scrolls less than 10vh shows no line.
const visible = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
const scrollable = el => el && visible(el) && /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1;
function scroller() {
  const detail = [...document.querySelectorAll('.consume-detail.is-open')].pop();
  const links = detail?.querySelector('.consume-detail-columns-links');
  const responses = document.querySelector('.my-mind-overview.is-question > .questions-main');   // a question's responses scroll on their own
  const candidates = [document.body.classList.contains('my-mind-open') && responses, detail && (scrollable(links) ? links : detail), ...['#myMindView', '#consumeView', '#scrollArea'].map(id => document.querySelector(id))];
  return candidates.find(scrollable) || (document.scrollingElement.scrollHeight > innerHeight + 1 ? document.scrollingElement : null);
}
function progress() {
  const s = scroller(), max = s ? s.scrollHeight - s.clientHeight : 0, y = s ? s.scrollTop : 0;
  const long = max >= innerHeight * 0.1;   // a page that scrolls less than 10vh shows no progress line
  document.body.classList.toggle('is-scrollable', long);
  document.body.classList.toggle('is-scrolled', long && y > 0);
  document.body.style.setProperty('--page-p', long ? Math.min(1, y / max) : 0);
}

let queued = false;
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; progress(); }); } };
new MutationObserver(queue).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-mode'] });
document.addEventListener('scroll', queue, { capture: true, passive: true });   // scroll does not bubble: any scrolling page updates the bar
window.addEventListener('resize', queue);
progress();
