import { animateScrollTo } from './navigation.js';

// The buttons at the top of a page ([ CLOSE ] and the one on the left) move into the bottom bar, far left and far right,
// with [ BACK TO THE TOP ] between them while the page is longer than the screen. The bar's usual buttons step aside.
// Pages: a Consume detail page, a Knowledge page (essay, experiment, question...) and a case study.
const bar = document.querySelector('.page-bar');
const [leftBtn, topBtn, closeBtn] = bar ? bar.children : [];
// The up arrow only shows once the page has been scrolled down: not while it is at the top
const scrolled = el => { for (let e = el; e; e = e.parentElement) if (e.scrollTop > 0) return true; return window.scrollY > 0; };   // the page or whatever holds it

// ---- Scroll progress -----------------------------------------------------------------------------------------------
// The browser's scroll bars are hidden; the bottom bar's top line shows the scrolling instead: it turns light gray once the page is scrolled and a red
// line fills along it. It follows whatever scrolls: the page on top (a Consume detail page, the Knowledge view, the Consume board, a case study), or the window.
const visible = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
const scrollable = el => el && visible(el) && /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1;
function scroller() {
  const detail = [...document.querySelectorAll('.consume-detail.is-open')].pop();
  const links = detail?.querySelector('.d4-links');
  const candidates = [detail && (scrollable(links) ? links : detail), ...['#knowledgeView', '#consumeView', '#scrollArea'].map(id => document.querySelector(id))];
  return candidates.find(scrollable) || (document.scrollingElement.scrollHeight > innerHeight + 1 ? document.scrollingElement : null);
}
function progress() {
  const s = scroller(), max = s ? s.scrollHeight - s.clientHeight : 0, y = s ? s.scrollTop : 0;
  const long = max >= innerHeight * 0.1;   // a page that scrolls less than 10vh shows no progress line
  document.body.classList.toggle('is-scrollable', long);
  document.body.classList.toggle('is-scrolled', long && y > 0);
  document.body.style.setProperty('--page-p', long ? Math.min(1, y / max) : 0);
}

// The page on top right now, with its three buttons
function current() {
  const open = selector => [...document.querySelectorAll(selector)].pop();
  const over = open('.consume-detail.is-open.is-over-knowledge');
  const reader = document.body.classList.contains('knowledge-open') && open('.knowledge-reader.is-open');
  const detail = open('.consume-detail.is-open');
  const project = open('.project.is-open');
  if (over || (detail && !reader && !project && document.body.dataset.mode === 'consume')) {
    const el = over || detail, links = el.querySelector('.d4-links');
    return { kind: 'detail', left: el.querySelector('[data-detail-home]'), close: el.querySelector('[data-detail-close]'),
      top: document.body.classList.contains('is-scrolled') ? () => animateScrollTo(links && getComputedStyle(links).overflowY !== 'visible' ? links : el, 0) : null };
  }
  if (reader) {
    const content = reader.querySelector('.knowledge-reader-content'), back = content?.querySelector(':scope > .back-to-top');
    return { kind: 'reader', left: reader.querySelector('#knowledgeReaderType'), close: reader.querySelector('#knowledgeClose'),
      top: back && !back.hidden && scrolled(content) ? () => back.click() : null };
  }
  if (project) {
    const back = project.querySelector(':scope > .back-to-top');
    return { kind: 'project', left: null, close: project.querySelector('.close-btn'), top: back && !back.hidden && scrolled(project) ? () => back.click() : null };
  }
  return null;
}

let page = null, queued = false;
function sync() {
  queued = false;
  progress();
  page = current();
  if (!page || !page.close) { delete document.body.dataset.pagebar; return; }
  document.body.dataset.pagebar = page.kind;
  leftBtn.textContent = page.left ? page.left.textContent : '';
  leftBtn.style.visibility = page.left ? '' : 'hidden';
  topBtn.style.visibility = page.top ? '' : 'hidden';
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };

if (bar) {
  leftBtn.addEventListener('click', () => page?.left?.click());
  closeBtn.addEventListener('click', () => page?.close?.click());
  topBtn.addEventListener('click', () => page?.top?.());
  new MutationObserver(queue).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-mode'] });
  document.addEventListener('scroll', queue, { capture: true, passive: true });   // scroll does not bubble: any scrolling page updates the bar
  window.addEventListener('resize', queue);
  sync();
}
