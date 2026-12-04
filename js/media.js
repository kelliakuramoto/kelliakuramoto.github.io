import { $$, esc } from './dom.js';

export function initVideos(root = document) {
  const videos = $$( 'video', root );
  if (!('IntersectionObserver' in window) || !videos.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) video.play()?.catch(() => {});
      else video.pause();
    });
  }, { threshold: 0.5 });
  videos.forEach(video => observer.observe(video));
}

export function initCarousels(root = document) {
  $$('.carousel', root).forEach(car => {
    if (car.dataset.carouselInitialized === 'true') return;
    const slides = $$('.carousel-slide', car);
    const count = car.querySelector('.photobook-count');
    const previous = car.querySelector('.carousel-prev');
    const next = car.querySelector('.carousel-next');

    if (!slides.length || !count || !previous || !next) return;
    car.dataset.carouselInitialized = 'true';
    
    let index = 0;
    const show = nextIndex => {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === index));
      count.textContent = `${index + 1} / ${slides.length}`;
      car.dataset.index = index;   // so a list that is rebuilt (the phone breakpoint) can reopen on the same slide

      // Lets whoever owns the carousel react to a slide change (bubbles up from .carousel)
      car.dispatchEvent(new CustomEvent('carousel:change', { bubbles: true, detail: { index } }));
    };

    car.show = show;   // lets other code jump to a slide: car.show(3)
    show(Number(car.dataset.start) || 0);
    previous.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    car.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') show(index + 1);
      else if (event.key === 'ArrowLeft') show(index - 1);
    });

    // Swipe left for the next slide, right for the previous: a finger on a phone, or the mouse dragged across the carousel
    const swipe = (dx, dy) => {
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    };
    let startX = 0, startY = 0;
    car.addEventListener('touchstart', event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, { passive: true });
    car.addEventListener('touchend', event => swipe(event.changedTouches[0].clientX - startX, event.changedTouches[0].clientY - startY), { passive: true });

    let dragging = false, dragged = false;
    car.addEventListener('mousedown', event => {
      if (event.button !== 0 || event.target.closest('button')) return;
      dragging = true; dragged = false; startX = event.clientX; startY = event.clientY;
    });
    window.addEventListener('mouseup', event => {
      if (!dragging) return;
      dragging = false;
      const dx = event.clientX - startX, dy = event.clientY - startY;
      dragged = Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy);
      swipe(dx, dy);
    });
    car.addEventListener('click', event => { if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; } }, true);   // a drag isn't a click on the card under it
    car.addEventListener('dragstart', event => event.preventDefault());   // no ghost image or link drag

    // A trackpad or mouse scrolling sideways moves one slide per swipe (the pause lets one swipe's momentum finish first)
    let wheelUntil = 0;
    car.addEventListener('wheel', event => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (Date.now() < wheelUntil || Math.abs(event.deltaX) < 8) return;
      wheelUntil = Date.now() + 500;
      show(index + (event.deltaX > 0 ? 1 : -1));
    }, { passive: false });
  });
}

// Carousel markup, the same structure as the hand-written ones in index.html.
// `slides` are HTML strings; `start` is the slide to open on.
export const carouselHTML = ({ slides, label, start = 0 }) => `
  <div class="carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${esc(label)}" data-start="${start}">
    <div class="carousel-stage">${slides.map(slide => `<div class="carousel-slide">${slide}</div>`).join('')}</div>
    <div class="photobook-bar">
      <button type="button" class="carousel-prev" aria-label="Previous">[ BACK ]</button>
      <span class="photobook-count" aria-live="polite"></span>
      <button type="button" class="carousel-next" aria-label="Next">[ NEXT ]</button>
    </div>
  </div>`;