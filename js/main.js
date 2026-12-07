import './navigation.js';
import './consume.js';
import './detail.js';
import './photography.js';
import './password-gate.js';
import './photobook.js';
import './knowledge.js';
import './lightbox.js';
import './cursor.js';
import './scroll-progress.js';
import './toggle-brackets.js';
import { initVideos, initCarousels } from './media.js';

initVideos();
initCarousels();
document.addEventListener('restricted-content:loaded', () => {
  const content = document.getElementById('restricted-content');
  if (content) { initVideos(content); initCarousels(content); }
});
