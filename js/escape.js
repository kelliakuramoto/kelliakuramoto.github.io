import { on } from './dom.js';

// Escape closes whatever is in front, and only that. Each layer registers where it sits (rank: higher is further in front):
//   4 the lightbox   3 a Consume page (js/detail.js)   2 Knowledge   1 a case study
// The first layer from the front that isActive() gets close(event); the ones behind it don't hear Escape.
// A new overlay adds one onEscape() call instead of a guard in every other layer.
const escapeLayers = [];
export function onEscape(rank, isActive, close) {
  escapeLayers.push({ rank, isActive, close });
  escapeLayers.sort((a, b) => b.rank - a.rank);
}
on(document, 'keydown', event => {
  if (event.key !== 'Escape') return;
  escapeLayers.find(layer => layer.isActive())?.close(event);
});
export const isTyping = event => event.target instanceof Element && !!event.target.closest('input, textarea, select, [contenteditable]');
