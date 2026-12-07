import { getSupabase } from '../supabase.js';
import { register } from '../content/index.js';
import { cardFor } from '../content/kinds.js';
import { renderInto } from './collections.js';
import { drawBoard } from '../consume.js';

// Questions come from Supabase. Each one is a Consume quote card that opens the reader,
// the same way essays and experiments do.
let QUESTIONS = [];
export async function loadQuestions() {
  let data;
  try {
    const supabase = await getSupabase();
    let error;
    ({ data, error } = await supabase.from('questions').select('*').order('created_at'));
    if (error) throw error;
  } catch (error) { console.error('Questions failed to load:', error.code, error.message); return; }
  // date and subheader feed the same reader header that essays use
  QUESTIONS = data;
  // Questions join the content graph, so essays and definitions can [[link]] to them by id
  // (an optional `links` text[] column on the table lets a question point at others too).
  register('question', QUESTIONS, { texts: q => [q.text], idOf: q => q.text });
  renderInto('#theLabQuestions', QUESTIONS, cardFor);
  drawBoard();   // cards a question links to now have something attached
}
// Starts loading right away; routeFromHash awaits this promise so a pasted question link waits for its data (and so do the essays and Consume pages that link
// to a question, which need it to show those links). It is ready when the questions are in, they failed to load, or QUESTIONS_WAIT_MS have passed:
// a slow connection delays a pasted link by that long at most, and the questions still appear when they arrive.
const QUESTIONS_WAIT_MS = 4000;
export const questionsReady = Promise.race([loadQuestions(), new Promise(resolve => setTimeout(resolve, QUESTIONS_WAIT_MS))]);
