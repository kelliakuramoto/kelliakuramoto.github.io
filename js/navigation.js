import { $, $$, on, esc, showOnly } from './dom.js';
import { PROJECTS } from './project-data.js';
import { img } from './image.js';
import { isMobile } from './breakpoints.js';
import { animateScrollTo, backToTop } from './scroll.js';
import { setHash, setMode } from './mode.js';


// =====================================================
// CREATE: project grid + sidebar, and which case study is open
// =====================================================
const scrollArea = $('#scrollArea');
// One tile of the project grid. The hover preview beside an essay uses it too (js/knowledge/peek.js).
export const projectTile = project => `<a href="#${esc(project.id)}" class="grid-item"><div class="media">${img(project.thumbnail, { alt: project.alt, sizes: '(min-width: 800px) 40vw, 100vw', lazy: false })}<div class="grid-caption"><h3>${esc(project.title)}</h3><p class="grid-desc">${esc(project.description)}</p></div></div></a>`;
const navRoot = $('#projectNavItems');
const gridRoot = $('#projectGrid');
if (navRoot) {
  const groups = [...new Set(PROJECTS.map(project => project.group))];
  navRoot.innerHTML = groups.map(group => `<h3>${esc(group)}</h3>${PROJECTS.filter(project => project.group === group).map(project => `<a href="#${esc(project.id)}" class="nav-link">${esc(project.question)}</a>`).join('')}`).join('');
}
if (gridRoot) {
  gridRoot.innerHTML = PROJECTS.map(project => projectTile(project)).join('');
}
const navLinks = $$('.nav-link');
const gridItems = $$('.grid-item');
const projects = $$('.project');
const closeBtns = $$('.project .close-btn');   // only the case studies: the Knowledge reader has its own [ CLOSE ]
const projectGrid = $('#projectGrid');

// Where the page should scroll so `el` sits at the top, honouring the CSS
// scroll-margin-top on the element and scroll-padding-top on <html>
function pageTopOf(el) {
  const px = v => parseFloat(v) || 0;
  const margin  = px(getComputedStyle(el).scrollMarginTop);
  const padding = px(getComputedStyle(document.documentElement).scrollPaddingTop);
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin - padding);
}

// Desktop: the right panel scrolls, so animate it back to the top.
// Mobile: the whole page scrolls, so animate `target` to the top of the screen.
function scrollToStart(target) {
  if (isMobile.matches) {
    animateScrollTo(window, pageTopOf(target));
  } else {
    animateScrollTo(scrollArea, 0);
  }
}

// ---- View switching --------------------------------------------
// Only one view is "visible" at a time; CSS handles the crossfade.
const views = [projectGrid, ...projects];

// Show `view` (the grid or one project) and hide the rest
function showView(view) {
  if (view) showOnly(views, view);
}

// Open a project by id: highlight its sidebar link, show it, scroll to its start
function showDetail(id) {
  const target = document.getElementById(id);
  if (!target || !views.includes(target)) return;
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  showView(target);
  target.dispatchEvent(new Event('backtotop:update'));
  scrollToStart(target);
  setHash(id);
}

// Back to the overview grid
function showAll() {
  navLinks.forEach(l => l.classList.remove('active'));
  showView(projectGrid);
  scrollToStart(scrollArea);
  setHash('');
}

// A [[project:id]] link inside Knowledge (js/content/richtext.js): switch to CREATE (which closes Knowledge) and open that case study.
// It remembers the Knowledge page it came from (and the mode behind it); [ CLOSE ] on the case study goes back there.
let cameFrom = null;
on(document, 'click', event => {
  const link = event.target.closest('[data-project]');
  if (!link) return;
  event.preventDefault();
  cameFrom = location.hash.startsWith('#mymind')
    ? { hash: location.hash, scroll: $('#myMindView').scrollTop, mode: document.body.dataset.mode }
    : null;
  setMode('create');
  showDetail(link.dataset.project);
});

// ---- Event wiring ----------------------------------------------
// Sidebar questions and grid tiles both open their project
[...navLinks, ...gridItems].forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    cameFrom = null;   // opened from the sidebar or the grid: [ CLOSE ] goes to the overview
    showDetail(link.getAttribute('href').slice(1));
  });
});

// [ BACK TO THE TOP ] at the end of every case study that is taller than the screen
projects.forEach(project => backToTop(() => (isMobile.matches ? window : scrollArea), project));

// [ CLOSE ] returns to the overview grid, or to the Knowledge page the case study was opened from (js/knowledge/index.js reopens it)
closeBtns.forEach(btn => btn.addEventListener('click', () => {
  showAll();
  if (!cameFrom) return;
  const back = cameFrom;
  cameFrom = null;
  if (back.mode !== document.body.dataset.mode) setMode(back.mode);
  document.dispatchEvent(new CustomEvent('knowledge:return', { detail: back }));
}));

// The address decides which case study is open: a pasted #bizbuysell link, and Back / Forward between the grid and a case study
function routeFromHash() {
  const id = location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (target && views.includes(target)) { if (!target.classList.contains('is-open')) showDetail(id); }
  else if (!location.hash && !projectGrid.classList.contains('is-open')) showAll();
}
window.addEventListener('popstate', routeFromHash);
routeFromHash();

// Hover sync: hovering one element highlights its match in the other list.
// A highlighted grid tile reveals its caption; a highlighted nav link turns blue.
function syncHover(sources, targets) {
  const targetsByHref = new Map(targets.map(element => [element.getAttribute('href'), element]));
  sources.forEach(source => {
    const target = targetsByHref.get(source.getAttribute('href'));
    if (!target) return;
    on(source, 'mouseenter', () => target.classList.add('highlighted'));
    on(source, 'mouseleave', () => target.classList.remove('highlighted'));
  });
}

syncHover(navLinks, gridItems);
syncHover(gridItems, navLinks);


// =====================================================
// ESCAPE closes the open case study, like its [ CLOSE ] (the lightbox, Knowledge and the Consume pages answer Escape themselves)
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented || document.body.classList.contains('my-mind-open')) return;
  if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]')) return;
  if (document.querySelector('.modal:not([aria-hidden="true"]), .consume-detail.is-open')) return;
  document.querySelector('.project.is-open .close-btn:not(.back-to-top)')?.click();
});
