import { $, esc, on } from '../dom.js';
import { thoughtCard } from '../blocks.js';
import { getSupabase } from '../supabase.js';
import { overview, readerContent } from './state.js';

// ---- Responses (visitors) ---------------------------------------
// A question opens in the reader like an essay: the question is the title, the form sits under it,
// and the approved responses are thought cards below the form. Only approved responses are shown.

// Responses are drawn as thought cards: the visitor's words in the Mido handwriting, with no date.
const responseHTML = r => thoughtCard({ blocks: [{ type: 'paragraph', text: r.body }] });

export const responsesSection = (q, board = '<p class="media-sub">Loading…</p>') => `
  <form class="response-form" data-question-id="${esc(q.id)}">
    <textarea maxlength="1000" placeholder="Waiting for your mind to marinate..." aria-label="Your response" required></textarea>
    <button type="submit">[ SHARE ]</button>
    <p class="media-sub" role="status"></p>
  </form>
  <h2 class="the-lab-column-title">Responses</h2>
  <div id="theLabResponses">${board}</div>`;

// The responses as HTML. A question page fetches them first and fades in complete, instead of the cards popping in after the fade.
export async function responsesBoard(questionId) {
  let data, error;
  try { ({ data, error } = await (await getSupabase()).from('responses').select('body').eq('question_id', questionId).order('created_at')); }
  catch (failure) { error = failure; }
  return error ? '<p>Responses could not be loaded.</p>'
    : data.length ? `<div class="response-board">${data.map(responseHTML).join('')}</div>`
    : '<p>I do not have a penny, but please feel free to leave a thought :-)</p>';
}

export async function loadResponses(questionId) {
  const html = await responsesBoard(questionId);
  const target = $('#theLabResponses');
  if (target) target.innerHTML = html;
}

[readerContent, overview].forEach(host => on(host, 'submit', async event => {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector('[role="status"]');
  const body = form.querySelector('textarea').value.trim();
  if (!body) return;

  let error;
  try { ({ error } = await (await getSupabase()).from('responses').insert({ question_id: form.dataset.questionId, body })); }
  catch (failure) { error = failure; }
  status.textContent = error ? 'Something went wrong.' : 'Thanks! Your response will appear once approved.';
  if (!error) form.reset();
}));
