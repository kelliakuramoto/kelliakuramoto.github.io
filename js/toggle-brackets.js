import { $, $$ } from './dom.js';

// =====================================================
// The [ ] around the selected CREATE / CONSUME button slide to the other button when the mode changes.
// Going to CONSUME the right bracket leaves first and the left follows; going back to CREATE the left leads and the right follows.
// The brackets the buttons carry (.br) only hold the space; these two copies are what is drawn, and they glide to wherever the
// selected button's own brackets are. The same length, curve and stagger as the logo's turn (--motion-turn, --ease-spring, --stagger), so the toggle moves as one.
// =====================================================
const toggle = $('.bottom-bar-toggle');
const buttons = $$('.bottom-bar-btn', toggle);
if (toggle && buttons.length) {
  const left = Object.assign(document.createElement('span'), { className: 'toggle-br', textContent: '[ ' });
  const right = Object.assign(document.createElement('span'), { className: 'toggle-br', textContent: ' ]' });
  [left, right].forEach(el => el.setAttribute('aria-hidden', 'true'));
  toggle.append(left, right);
  toggle.classList.add('has-sliding-brackets');

  // Moves the two brackets onto the selected button's own bracket slots. `leader` is the one that goes first (null: no animation).
  function place(leader) {
    const selected = buttons.find(button => button.getAttribute('aria-pressed') === 'true');
    if (!selected) { toggle.classList.remove('has-brackets'); return; }
    const [leftSlot, rightSlot] = $$('.br', selected);
    const box = toggle.getBoundingClientRect();
    const lag = leader ? 'var(--stagger)' : '0s';
    [[left, leftSlot, 'left'], [right, rightSlot, 'right']].forEach(([el, slot, side]) => {
      const rect = slot.getBoundingClientRect();
      el.style.transitionDelay = leader && leader !== side ? lag : '0s';
      el.style.transform = `translate(${rect.left - box.left}px, ${rect.top - box.top}px)`;
      el.style.height = `${rect.height}px`;
    });
    toggle.classList.add('has-brackets');
  }

  // First placement and resizes: straight there, no glide
  const settle = () => {
    toggle.classList.add('no-glide');
    place(null);
    void toggle.offsetWidth;
    toggle.classList.remove('no-glide');
  };
  settle();
  document.fonts?.ready.then(settle);
  window.addEventListener('resize', settle);
  window.addEventListener('load', settle);

  let previous = document.body.dataset.mode;
  document.addEventListener('mode:changed', () => {
    const mode = document.body.dataset.mode;
    if (mode === previous) return;
    place(mode === 'consume' ? 'right' : 'left');   // heading right: the right bracket leads; heading left: the left one does
    previous = mode;
  });
}
