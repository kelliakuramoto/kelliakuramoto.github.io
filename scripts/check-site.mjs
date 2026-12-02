// Run after editing the case studies or the layout:   node scripts/check-site.mjs
// 1. Every project in js/project-data.js has a <section class="project" id="..."> in index.html with the same title, and the other way round.
// 2. No project id starts with a prefix another part of the site routes on (#consume, #mymind).
// 3. Every media-query width (CSS, index.html `sizes`, JS) is one of the --bp-* breakpoints declared in styles.css, so a number can't drift.
// Exits with an error code when something is wrong.
import { readFileSync, readdirSync } from 'node:fs';
import { PROJECTS } from '../js/project-data.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('styles.css');
const problems = [];

// ---- 1. project data vs the hand-written case studies ----
const sections = [...html.matchAll(/<section class="project" id="([^"]+)">([\s\S]*?)<\/section>/g)]
  .map(([, id, body]) => ({ id, heading: (body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] || '').replace(/<[^>]+>/g, '').trim() }));
for (const project of PROJECTS) {
  const section = sections.find(s => s.id === project.id);
  if (!section) problems.push(`"${project.id}" is in project-data.js but index.html has no <section class="project" id="${project.id}">`);
  else if (!section.heading.startsWith(project.title)) problems.push(`"${project.id}": the heading "${section.heading}" doesn't start with the project-data.js title "${project.title}"`);
}
for (const section of sections) {
  if (!PROJECTS.some(p => p.id === section.id)) problems.push(`index.html has <section class="project" id="${section.id}"> but project-data.js has no such project`);
}

// ---- 2. addresses: a project id is the whole hash, so it can't look like the Consume or Knowledge ones ----
for (const project of PROJECTS) {
  if (/^(consume|mymind)/.test(project.id)) problems.push(`"${project.id}": a project id can't start with "consume" or "mymind", those addresses belong to Consume and Knowledge (js/dom.js)`);
}

// ---- 3. breakpoints ----
const token = name => parseFloat(css.match(new RegExp(`${name}:\\s*(\\d+)px`))?.[1]);
const [mobile, phone, small, wide] = ['--bp-mobile', '--bp-phone', '--bp-small', '--bp-wide'].map(token);
if (![mobile, phone, small, wide].every(Boolean)) problems.push('styles.css must declare --bp-mobile, --bp-phone, --bp-small and --bp-wide in :root');
const allowed = new Map([[mobile, '--bp-mobile'], [mobile + 1, '--bp-mobile + 1 (the min-width side)'], [phone, '--bp-phone'], [small, '--bp-small'], [small + 1, '--bp-small + 1 (the min-width side)'], [wide + 1, '--bp-wide + 1 (the min-width side)'], [wide, '--bp-wide']]);
const files = [['styles.css', css], ['index.html', html],
  ...readdirSync(new URL('../js/', import.meta.url), { recursive: true }).filter(f => f.endsWith('.js') && !f.includes('image-manifest')).map(f => [`js/${f}`, read(`js/${f}`)])];
for (const [name, text] of files) {
  for (const [, width] of text.matchAll(/\((?:min|max)-width:\s*(\d+)px\)/g)) {
    if (!allowed.has(Number(width))) problems.push(`${name}: a ${width}px breakpoint that styles.css doesn't declare (declared: ${[...allowed.keys()].join(', ')})`);
  }
}

console.log(problems.length ? `\n${problems.length} problem(s):\n - ${problems.join('\n - ')}\n` : '\nCase studies match project-data.js, and every breakpoint is a declared one.\n');
process.exit(problems.length ? 1 : 0);
