import { $, $$ } from './dom.js';

// =====================================================
// The [ ] around the selected CREATE / CONSUME button slide to the other button when the mode changes.
// Going to CONSUME the right bracket leaves first and the left follows; going back to CREATE the left leads and the right follows.
// The brackets the buttons carry (.br) only hold the space; these two copies are what is drawn, and they glide to wherever the
// selected button's own brackets are. They show only while a button is selected (aria-pressed), so they fade away while Knowledge is open, as the buttons' own brackets did. The same length, curve and stagger as the logo's turn (--motion-turn, --ease-spring, --stagger), so the toggle moves as one.
// =====================================================
const toggle = $('.bottom-bar-toggle');
const buttons = $$('.bottom-bar-btn', toggle);
if (toggle && buttons.length) {
  const left = Object.assign(document.createElement('span'), { className: 'toggle-br', textContent: '[ ' });
  const right = Object.assign(document.createElement('span'), { className: 'toggle-br', textContent: ' ]' });
  [left, right].forEach(el => el.setAttribute('aria-hidden', 'true'));
  toggle.append(left, right);
  toggle.classList.add('has-sliding-brackets');

  const selectedButton = () => buttons.find(button => button.getAttribute('aria-pressed') === 'true');

  // Moves the two brackets onto a button's own bracket slots. `leader` is the one that goes first ('left' or 'right'; null: no stagger).
  function place(button, leader) {
    const [leftSlot, rightSlot] = $$('.br', button);
    const box = toggle.getBoundingClientRect();
    const lag = leader ? 'var(--stagger)' : '0s';
    [[left, leftSlot, 'left'], [right, rightSlot, 'right']].forEach(([el, slot, side]) => {
      const rect = slot.getBoundingClientRect();
      el.style.transitionDelay = leader && leader !== side ? lag : '0s';
      el.style.transform = `translate(${rect.left - box.left}px, ${rect.top - box.top}px)`;
      el.style.height = `${rect.height}px`;
    });
  }

  // Straight there, no glide (first paint, resize, or coming back after being hidden)
  function jump(button) {
    toggle.classList.add('no-glide');
    place(button, null);
    void toggle.offsetWidth;
    toggle.classList.remove('no-glide');
  }

  // Shows the brackets on whichever button is selected: hidden when none is (Knowledge open), a jump to it when they were hidden, a glide when they were on the other button.
  // Heading right (to a button further along) the right bracket leads; heading left, the left one does.
  let current = null;
  function sync() {
    const next = selectedButton();
    if (!next) { toggle.classList.remove('has-brackets'); current = null; return; }
    if (!current) { jump(next); toggle.classList.add('has-brackets'); }
    else if (next !== current) place(next, buttons.indexOf(next) > buttons.indexOf(current) ? 'right' : 'left');
    current = next;
  }

  const refit = () => { const button = selectedButton(); if (button) jump(button); };
  sync();
  document.fonts?.ready.then(refit);
  window.addEventListener('resize', refit);
  window.addEventListener('load', refit);

  // aria-pressed is the one source of truth: js/mode.js sets it on a mode change and js/knowledge/index.js clears it while Knowledge is open
  new MutationObserver(sync).observe(toggle, { attributes: true, attributeFilter: ['aria-pressed'], subtree: true });
}
